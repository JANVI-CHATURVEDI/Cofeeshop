import { getCheckoutStore, type OrderRow } from '../server/checkoutStore.js';
import { orderRequestSchema } from '../server/pricing.js';
import { createRazorpayOrder, paymentConfig } from '../server/razorpay.js';
import { CheckoutError, handleRequest, json } from '../server/response.js';

function publicOrder(order: OrderRow, key: string) {
  const summary = { status: order.status, receipt: order.receipt, amount: order.amount_paise, currency: order.currency };
  if (order.status === 'paid') {
    return { ...summary, items: order.lines.map(({ key, quantity }) => ({ key, quantity })) };
  }
  return { ...summary, key, orderId: order.razorpay_order_id };
}

export default {
  fetch(request: Request) {
    return handleRequest(async () => {
      if (request.method !== 'GET' && request.method !== 'POST') throw new CheckoutError(405, 'Use GET or POST.');
      const token = request.headers.get('authorization')?.match(/^Bearer ([a-f0-9]{64})$/)?.[1];
      if (!token) throw new CheckoutError(400, 'Checkout token required.');
      const config = paymentConfig();
      const store = getCheckoutStore();
      if (request.method === 'GET') {
        const order = await store.findOrder(token);
        if (!order) throw new CheckoutError(404, 'Checkout session not found.');
        return json(publicOrder(order, config.key));
      }

      const raw = await request.text();
      if (Buffer.byteLength(raw) > 32_000) throw new CheckoutError(413, 'The test order is too large.');
      let body: unknown;
      try {
        body = JSON.parse(raw);
      } catch {
        throw new CheckoutError(400, 'Invalid checkout request.');
      }
      const parsed = orderRequestSchema.safeParse(body);
      if (!parsed.success) throw new CheckoutError(400, 'Check your contact details and bag selections.');
      const order = await store.createOrder(token, parsed.data, (receipt, amount) => createRazorpayOrder(config, receipt, amount));
      return json(publicOrder(order, config.key), 201);
    });
  },
};
