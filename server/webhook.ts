import { createHmac, timingSafeEqual } from 'node:crypto';
import { z } from 'zod';
import type { PaymentEvent } from './checkoutStore.js';
import { CheckoutError, handleRequest, json } from './response.js';

const paymentPayload = z.object({
  payload: z.object({
    payment: z.object({ entity: z.object({
      id: z.string().startsWith('pay_'),
      order_id: z.string().startsWith('order_'),
      amount: z.number().int().positive(),
      currency: z.string(),
      status: z.enum(['captured', 'failed']),
    }) }),
  }),
});

export function receiveWebhook(
  request: Request,
  secret: string,
  recordPayment: (event: PaymentEvent) => Promise<void>,
) {
  return handleRequest(async () => {
    if (request.method !== 'POST') throw new CheckoutError(405, 'Use POST.');
    const signature = request.headers.get('x-razorpay-signature') ?? '';
    if (!/^[a-f0-9]{64}$/i.test(signature)) throw new CheckoutError(401, 'Invalid webhook signature.');
    const bytes = Buffer.from(await request.arrayBuffer());
    if (bytes.byteLength > 256_000) throw new CheckoutError(413, 'Webhook payload is too large.');
    const expected = createHmac('sha256', secret).update(bytes).digest();
    if (!timingSafeEqual(expected, Buffer.from(signature, 'hex'))) {
      throw new CheckoutError(401, 'Invalid webhook signature.');
    }

    const eventId = request.headers.get('x-razorpay-event-id');
    if (!eventId || eventId.length > 160) throw new CheckoutError(400, 'Webhook event ID required.');
    let body: unknown;
    try {
      body = JSON.parse(bytes.toString('utf8'));
    } catch {
      throw new CheckoutError(400, 'Invalid webhook payload.');
    }
    const envelope = z.object({ event: z.string() }).safeParse(body);
    if (!envelope.success) throw new CheckoutError(400, 'Webhook event required.');
    const event = envelope.data.event;
    if (event !== 'payment.captured' && event !== 'payment.failed') return json({ received: true });
    const payment = paymentPayload.safeParse(body);
    if (!payment.success) throw new CheckoutError(400, 'Invalid payment payload.');
    const entity = payment.data.payload.payment.entity;
    const captured = event === 'payment.captured';
    if (entity.status !== (captured ? 'captured' : 'failed')) {
      throw new CheckoutError(400, 'Unexpected payment status.');
    }
    await recordPayment({
      eventId, orderId: entity.order_id, paymentId: entity.id,
      amount: entity.amount, currency: entity.currency, status: captured ? 'paid' : 'failed',
    });
    return json({ received: true });
  });
}
