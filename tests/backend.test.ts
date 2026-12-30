import assert from 'node:assert/strict';
import { createHmac } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { PGlite } from '@electric-sql/pglite';
import { checkoutStore } from '../server/checkoutStore';
import { orderRequestSchema, priceOrder } from '../server/pricing';
import { receiveWebhook } from '../server/webhook';

const request = orderRequestSchema.parse({
  items: [{ productId: 'house-blend', options: { size: '250g', grind: 'french-press' }, quantity: 2 }],
  deliveryMethod: 'standard',
  coupon: 'WELCOME15',
  customer: {
    email: 'BUYER@example.com', phone: '90000 00000', firstName: 'Demo', lastName: 'Buyer',
    address1: '10 Example Lane', city: 'Bengaluru', state: 'Karnataka', pincode: '560001', terms: true,
  },
});

test('the server prices catalogue choices, discounts and delivery', () => {
  const priced = priceOrder(request);
  assert.equal(priced.subtotal, 1040);
  assert.equal(priced.discount, 156);
  assert.equal(priced.delivery, 79);
  assert.equal(priced.total, 963);
  assert.equal(priceOrder({ ...request, deliveryMethod: 'express' }).total, 1033);

  const [line] = request.items;
  for (const quantity of [0, 21, 1.5]) {
    assert.equal(orderRequestSchema.safeParse({ ...request, items: [{ ...line, quantity }] }).success, false);
  }
  assert.equal(orderRequestSchema.safeParse({ ...request, items: [{ ...line, unitPrice: 1 }] }).success, false);
  assert.throws(() => priceOrder({ ...request, items: [{ ...line, options: { grind: 'unknown' } }] }), /option is invalid/);
  assert.throws(() => priceOrder({ ...request, items: [{ ...line, options: { unknown: 'value' } }] }), /option is invalid/);
  assert.throws(() => priceOrder({ ...request, items: [{ ...line, productId: 'wayanad-peaberry' }] }), /unavailable/);
  assert.throws(() => priceOrder({ ...request, items: [{ ...line, quantity: 12 }, { ...line, quantity: 9 }] }), /between 1 and 20/);
});

test('Postgres tracks signed payments once and reserves WELCOME15 by email or phone', async () => {
  const db = await PGlite.create();
  try {
    await db.exec(await readFile(new URL('../server/schema.sql', import.meta.url), 'utf8'));
    const store = checkoutStore({
      connect: async () => ({
        query: (statement, params) => db.query(statement, params),
        release() {},
      }),
    });
    const token = 'a'.repeat(64);
    const createGatewayOrder = async () => 'order_example';
    const order = await store.createOrder(token, request, createGatewayOrder);
    assert.equal(order.status, 'pending');
    assert.equal(order.amount_paise, 96300);
    assert.equal(await store.findOrder('b'.repeat(64)), undefined);

    await assert.rejects(store.createOrder('b'.repeat(64), { ...request, coupon: null }, createGatewayOrder), /existing test checkout/);
    assert.equal((await store.createOrder(token, request, async () => { throw Error('duplicate gateway order'); })).receipt, order.receipt);

    const secret = 'fixture-webhook-secret';
    function send({
      eventId,
      status = 'captured',
      amount = order.amount_paise,
      currency = 'INR',
      tamper = false,
    }: { eventId: string; status?: 'captured' | 'failed'; amount?: number; currency?: string; tamper?: boolean }) {
      const raw = JSON.stringify({
        event: `payment.${status}`,
        payload: { payment: { entity: { id: `pay_${eventId}`, order_id: order.razorpay_order_id, amount, currency, status } } },
      }, null, 2);
      const signature = createHmac('sha256', secret).update(raw).digest('hex');
      return receiveWebhook(new Request('http://example.test/api/razorpay-webhook', {
        method: 'POST', body: tamper ? raw + ' ' : raw,
        headers: { 'x-razorpay-signature': signature, 'x-razorpay-event-id': eventId },
      }), secret, store.recordPayment);
    }

    assert.equal((await send({ eventId: 'tampered', tamper: true })).status, 401);
    assert.equal((await send({ eventId: 'wrong-amount', amount: order.amount_paise - 1 })).status, 409);
    assert.equal((await send({ eventId: 'wrong-currency', currency: 'USD' })).status, 409);
    assert.equal((await store.findOrder(token))?.status, 'pending');
    assert.equal((await send({ eventId: 'failure', status: 'failed' })).status, 200);
    assert.equal((await store.findOrder(token))?.status, 'failed');
    assert.equal((await send({ eventId: 'captured' })).status, 200);
    assert.equal((await send({ eventId: 'captured' })).status, 200);
    assert.equal((await send({ eventId: 'late-failure', status: 'failed' })).status, 200);
    assert.equal((await store.findOrder(token))?.status, 'paid');
    assert.deepEqual((await db.query('SELECT event_id FROM checkout_webhook_events ORDER BY event_id')).rows,
      [{ event_id: 'captured' }, { event_id: 'failure' }, { event_id: 'late-failure' }]);

    await assert.rejects(store.createOrder('b'.repeat(64), {
      ...request, customer: { ...request.customer, email: 'different@example.com' },
    }, createGatewayOrder), /first paid order/);
    await assert.rejects(store.createOrder('c'.repeat(64), {
      ...request, customer: { ...request.customer, phone: '9000000001' },
    }, createGatewayOrder), /first paid order/);
  } finally {
    await db.close();
  }
});
