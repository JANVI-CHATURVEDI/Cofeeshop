import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Doodle } from '@/components/ui/Doodle';
import { PageIntro } from '@/components/layout/PageIntro';
import { useSeo } from '@/hooks/useSeo';
import { checkOrder, openRazorpay, removeSavedCheckout, savedCheckout, type CheckoutOrder } from '@/lib/testCheckout';
import { formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';

const attemptMessages = {
  pending: 'Razorpay has returned control to the shop. We’re waiting for the payment webhook to confirm the result.',
  cancelled: 'You closed Razorpay Checkout. Your bag is still available and you can retry this test order.',
  failed: 'The test payment failed. You can retry this order.',
};

export default function ConfirmationPage() {
  const { hash } = useLocation();
  const token = hash.match(/^#payment=([a-f0-9]{64})$/)?.[1];
  return <PaymentStatus key={token} token={token} />;
}

function PaymentStatus({ token }: { token?: string }) {
  useSeo({ title: 'Test payment status', description: 'Check your Sāra test order.' });
  const [order, setOrder] = useState<CheckoutOrder | null>(null);
  const [message, setMessage] = useState('');
  const [attempt, setAttempt] = useState<keyof typeof attemptMessages>();
  const [opening, setOpening] = useState(false);
  const [pollVersion, setPollVersion] = useState(0);

  useEffect(() => {
    if (!token) return;
    const controller = new AbortController();
    let timer: ReturnType<typeof setTimeout>;
    async function refresh() {
      if (!token || controller.signal.aborted) return;
      try {
        const next = await checkOrder(token, controller.signal);
        if (controller.signal.aborted) return;
        setOrder(next);
        setMessage('');
        if (next.status === 'paid') {
          if (savedCheckout() === token) {
            useCartStore.getState().settlePaidItems(next.receipt, next.items);
            removeSavedCheckout(token);
          }
          return;
        }
        timer = setTimeout(refresh, 2500);
      } catch (error) {
        if (!controller.signal.aborted) setMessage(error instanceof Error ? error.message : 'Could not check payment status.');
      }
    }
    void refresh();
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, [token, pollVersion]);

  async function pay() {
    if (!order || order.status === 'paid') return;
    setOpening(true);
    setMessage('');
    try {
      await openRazorpay(order, state => {
        setOpening(false);
        setAttempt(state);
        setPollVersion(version => version + 1);
      });
    } catch (error) {
      setOpening(false);
      setMessage(error instanceof Error ? error.message : 'Could not open Razorpay.');
    }
  }

  return (
    <>
      <PageIntro
        crumbs={[{ label: 'Home', to: '/' }, { label: 'Test payment' }]}
        title={order?.status === 'paid' ? 'Test payment confirmed' : token ? 'Test payment' : 'No checkout session'}
        description="Use made-up details and Razorpay test payment methods. Nothing will be shipped."
      />
      <section className="wrap py-12 sm:py-20">
        <div className="receipt-note mx-auto max-w-lg border border-line bg-surface px-6 py-9 text-center sm:px-10">
          <Doodle kind="receipt" className="empty-sketch mx-auto" />
          {order && <p className="mt-4 text-xl font-bold">{formatINR(order.amount / 100)}</p>}
          <div className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted" role="status">
            {order?.status === 'paid' ? `Razorpay confirmed your test payment. Receipt ${order.receipt}.`
              : message || (attempt ? attemptMessages[attempt]
                : order?.status === 'failed' ? attemptMessages.failed
                  : order ? 'Review the total and open Razorpay Test Checkout.'
                    : token ? 'Checking your order…' : 'Start a checkout from your bag to get a payment link.')}
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {order && order.status !== 'paid' && attempt !== 'pending' && (
              <button type="button" className="btn btn-ink" disabled={opening} onClick={pay}>
                {opening ? 'Opening Razorpay…' : 'Open Razorpay Test Checkout'}
              </button>
            )}
            {token && message && order?.status !== 'paid' && (
              <button type="button" className="btn btn-outline" onClick={() => setPollVersion(version => version + 1)}>
                Check payment status
              </button>
            )}
            <Link className="btn btn-outline" to={order?.status === 'paid' ? '/shop' : '/cart'}>
              {order?.status === 'paid' ? 'Back to the shop' : 'Back to your bag'}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
