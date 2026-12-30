import { z } from 'zod';
import { CheckoutError } from './response.js';

export function paymentConfig() {
  const { RAZORPAY_KEY_ID: key, RAZORPAY_KEY_SECRET: secret, RAZORPAY_WEBHOOK_SECRET: webhookSecret } = process.env;
  if (!key?.startsWith('rzp_test_') || !secret || !webhookSecret) {
    throw new CheckoutError(503, 'Razorpay test checkout is unavailable.');
  }
  return { key, secret, webhookSecret };
}

export async function createRazorpayOrder(
  config: ReturnType<typeof paymentConfig>,
  receipt: string,
  amount: number,
) {
  const response = await fetch('https://api.razorpay.com/v1/orders', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${Buffer.from(`${config.key}:${config.secret}`).toString('base64')}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ receipt, amount, currency: 'INR' }),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new CheckoutError(502, 'Razorpay could not start test checkout. Try again.');
  const result = z.object({ id: z.string().startsWith('order_'), amount: z.number(), currency: z.literal('INR') })
    .safeParse(await response.json());
  if (!result.success || result.data.amount !== amount) throw new CheckoutError(502, 'Razorpay returned an unexpected order total.');
  return result.data.id;
}
