import type { CheckoutValues } from './checkoutDetails';
import type { DeliveryMethodId, SelectedOptions } from '../types/commerce';

export interface CheckoutRequest {
  items: { productId: string; options: SelectedOptions; quantity: number }[];
  coupon: string | null;
  deliveryMethod: DeliveryMethodId;
  customer: CheckoutValues;
}

type OrderSummary = { receipt: string; amount: number; currency: 'INR' };
type OpenOrder = OrderSummary & { status: 'pending' | 'failed'; key: string; orderId: string };
export type CheckoutOrder = OpenOrder | (OrderSummary & { status: 'paid'; items: { key: string; quantity: number }[] });

const checkoutStorageKey = 'sara-test-checkout';

export function savedCheckout() {
  return localStorage.getItem(checkoutStorageKey);
}

export function checkoutLink(token: string) {
  return `/order-confirmation#payment=${token}`;
}

export function removeSavedCheckout(token: string) {
  if (savedCheckout() === token) localStorage.removeItem(checkoutStorageKey);
}

async function sendCheckoutRequest(token: string, body?: CheckoutRequest, signal?: AbortSignal): Promise<CheckoutOrder> {
  const response = await fetch('/api/checkout', {
    method: body ? 'POST' : 'GET',
    headers: { Authorization: `Bearer ${token}`, ...(body && { 'Content-Type': 'application/json' }) },
    body: body ? JSON.stringify(body) : undefined,
    cache: 'no-store',
    signal,
  });
  const payload = response.headers.get('content-type')?.includes('application/json') ? await response.json() : null;
  if (!response.ok || !payload) {
    if (body && response.status === 400) removeSavedCheckout(token);
    if (!body && response.status === 404) removeSavedCheckout(token);
    throw new Error(payload?.error ?? 'Test checkout is unavailable. Check your connection or try again.');
  }
  return payload as CheckoutOrder;
}

export async function startCheckout(body: CheckoutRequest) {
  const token = savedCheckout() ?? Array.from(crypto.getRandomValues(new Uint8Array(32)), byte =>
    byte.toString(16).padStart(2, '0'),
  ).join('');
  localStorage.setItem(checkoutStorageKey, token);
  await sendCheckoutRequest(token, body);
  return token;
}

export function checkOrder(token: string, signal?: AbortSignal) {
  return sendCheckoutRequest(token, undefined, signal);
}

interface RazorpayOptions {
  key: string;
  order_id: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  handler: () => void;
  modal: { ondismiss: () => void };
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => { open(): void; on(event: 'payment.failed', listener: () => void): void };
  }
}

let razorpayLoading: Promise<void> | undefined;

function loadRazorpay() {
  if (window.Razorpay) return Promise.resolve();
  razorpayLoading ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve();
    script.onerror = () => {
      razorpayLoading = undefined;
      script.remove();
      reject(new Error('Razorpay could not load. Try again.'));
    };
    document.head.append(script);
  });
  return razorpayLoading;
}

export async function openRazorpay(order: OpenOrder, update: (state: 'pending' | 'cancelled' | 'failed') => void) {
  if (!order.key.startsWith('rzp_test_')) throw new Error('Only Razorpay test checkout is supported.');
  await loadRazorpay();
  if (!window.Razorpay) throw new Error('Razorpay could not load.');
  let handled = false;
  const checkout = new window.Razorpay({
    key: order.key,
    order_id: order.orderId,
    amount: order.amount,
    currency: order.currency,
    name: 'Sāra Coffee Roasters',
    description: 'Test order',
    handler: () => {
      handled = true;
      update('pending');
    },
    modal: { ondismiss: () => { if (!handled) update('cancelled'); } },
  });
  checkout.on('payment.failed', () => {
    handled = true;
    update('failed');
  });
  checkout.open();
}
