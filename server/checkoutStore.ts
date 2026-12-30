import { createHash, randomUUID } from 'node:crypto';
import { Pool, type QueryResultRow } from 'pg';
import type { CartItem } from '../src/types/commerce.js';
import { priceOrder, type OrderRequest } from './pricing.js';
import { CheckoutError } from './response.js';

export interface OrderRow {
  receipt: string;
  intent_hash: string;
  razorpay_order_id: string;
  amount_paise: number;
  currency: 'INR';
  status: 'pending' | 'failed' | 'paid';
  lines: CartItem[];
}

interface OrderClient {
  query<T extends QueryResultRow = QueryResultRow>(sql: string, params?: unknown[]): Promise<{ rows: T[] }>;
  release(): void;
}

interface OrderPool {
  connect(): Promise<OrderClient>;
}

export interface PaymentEvent {
  eventId: string;
  orderId: string;
  paymentId: string;
  amount: number;
  currency: string;
  status: 'paid' | 'failed';
}

function digest(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

const orderFields = 'receipt, intent_hash, razorpay_order_id, amount_paise, currency, status, lines';

export function checkoutStore(pool: OrderPool) {
  async function transaction<T>(run: (db: OrderClient) => Promise<T>) {
    const db = await pool.connect();
    try {
      await db.query('BEGIN');
      const result = await run(db);
      await db.query('COMMIT');
      return result;
    } catch (error) {
      await db.query('ROLLBACK');
      throw error;
    } finally {
      db.release();
    }
  }

  async function find(db: OrderClient, tokenHash: string) {
    const result = await db.query<OrderRow>(
      `SELECT ${orderFields} FROM checkout_orders WHERE token_hash = $1`, [tokenHash],
    );
    return result.rows[0];
  }

  return {
    async findOrder(token: string) {
      const db = await pool.connect();
      try {
        return await find(db, digest(token));
      } finally {
        db.release();
      }
    },

    async createOrder(token: string, request: OrderRequest, createGatewayOrder: (receipt: string, amount: number) => Promise<string>) {
      const priced = priceOrder(request);
      const { customer, deliveryMethod, coupon } = request;
      const tokenHash = digest(token);
      const intentHash = digest(JSON.stringify({ customer, deliveryMethod, coupon, lines: priced.lines }));
      const wantsWelcome = coupon === 'WELCOME15';

      return transaction(async db => {
        const locks = [`email:${customer.email}`, `phone:${customer.phone}`, `token:${tokenHash}`].sort();
        for (const lock of locks) await db.query('SELECT pg_advisory_xact_lock(hashtextextended($1, 0))', [lock]);
        const existing = await find(db, tokenHash);
        if (existing) {
          if (existing.intent_hash !== intentHash) throw new CheckoutError(409, 'There is already a checkout for this bag. Check its payment status before trying again.');
          return existing;
        }

        const { rows } = await db.query<{ status: OrderRow['status']; coupon: string | null }>(
          'SELECT status, coupon FROM checkout_orders WHERE email = $1 OR phone = $2',
          [customer.email, customer.phone],
        );
        if (wantsWelcome && rows.some(row => row.status === 'paid')) {
          throw new CheckoutError(409, 'WELCOME15 is for your first paid order. Remove the code to continue.');
        }
        if (rows.some(row => row.status !== 'paid' && (wantsWelcome || row.coupon === 'WELCOME15'))) {
          throw new CheckoutError(409, 'Finish the existing test checkout before starting another order with these details.');
        }

        const receipt = `sara_${randomUUID().replaceAll('-', '')}`;
        const amount = priced.total * 100;
        const orderId = await createGatewayOrder(receipt, amount);
        const inserted = await db.query<OrderRow>(`
          INSERT INTO checkout_orders (
            receipt, token_hash, intent_hash, razorpay_order_id, amount_paise, currency,
            coupon, email, phone, customer, lines, delivery_method
          ) VALUES ($1, $2, $3, $4, $5, 'INR', $6, $7, $8, $9, $10, $11)
          RETURNING ${orderFields}
        `, [receipt, tokenHash, intentHash, orderId, amount, coupon, customer.email, customer.phone,
          JSON.stringify(customer), JSON.stringify(priced.lines), deliveryMethod]);
        return inserted.rows[0];
      });
    },

    async recordPayment(event: PaymentEvent) {
      return transaction(async db => {
        const inserted = await db.query(
          'INSERT INTO checkout_webhook_events (event_id) VALUES ($1) ON CONFLICT DO NOTHING RETURNING event_id',
          [event.eventId],
        );
        if (inserted.rows.length === 0) return;

        const { rows: [order] } = await db.query<OrderRow>(
          `SELECT ${orderFields} FROM checkout_orders WHERE razorpay_order_id = $1 FOR UPDATE`,
          [event.orderId],
        );
        if (!order) return;
        if (order.amount_paise !== event.amount || order.currency !== event.currency) {
          throw new CheckoutError(409, 'Payment amount or currency does not match.');
        }
        if (order.status === 'paid') return;
        if (event.status === 'paid') {
          await db.query(
            "UPDATE checkout_orders SET status = 'paid', payment_id = $1, paid_at = now() WHERE receipt = $2",
            [event.paymentId, order.receipt],
          );
        } else {
          await db.query("UPDATE checkout_orders SET status = 'failed' WHERE receipt = $1", [order.receipt]);
        }
      });
    },
  };
}

let pool: Pool | undefined;

export function getCheckoutStore() {
  if (!process.env.DATABASE_URL) throw new CheckoutError(503, 'Test order storage is unavailable.');
  pool ??= new Pool({ connectionString: process.env.DATABASE_URL, max: 4, connectionTimeoutMillis: 4000, statement_timeout: 7000 });
  return checkoutStore(pool);
}
