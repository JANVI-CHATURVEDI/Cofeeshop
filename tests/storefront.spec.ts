import { expect, test, type Page } from '@playwright/test';

const methods = [
  ['Pour-over', 'A pour-over for one', 'Pour-over / filter', '2:45'],
  ['South Indian filter', 'Our morning kaapi', 'South Indian filter', null],
  ['French press', 'A small pot of coffee', 'French press', '4:00'],
  ['Cold brew', 'Cold brew by the litre', 'French press', null],
] as const;

async function openBag(page: Page) {
  await page.goto('/shop/house-blend-no-1');
  await page.getByRole('button', { name: 'French press', exact: true }).click();
  await page.getByRole('button', { name: /Add to bag ·/ }).click();
  await expect(page.getByRole('dialog', { name: 'Your bag' })).toContainText('French press');
  await page.goto('/cart');
}

test('finder opens the matching recipe and preselects its grind', async ({ page }) => {
  await page.goto('/');
  for (const [method, title, grind, duration] of methods) {
    await page.getByRole('button', { name: 'Help me choose' }).click();
    const finder = page.getByRole('dialog');
    await finder.getByRole('button', { name: method, exact: true }).click();
    const bean = await finder.getByRole('heading', { level: 3 }).innerText();
    await finder.getByRole('link', { name: 'Open brew guide' }).click();
    const guide = page.locator('#brew-compass');
    await expect(guide.getByRole('heading', { name: title })).toBeVisible();
    await expect(guide.getByRole('tab', { name: method })).toHaveAttribute('aria-selected', 'true');
    if (duration) {
      await expect(guide.getByRole('timer')).toHaveText(duration);
      await guide.getByRole('button', { name: /Start timer/ }).click();
      await expect(guide.getByRole('button', { name: /Pause/ })).toBeVisible();
    } else {
      await expect(guide.getByRole('timer')).toHaveCount(0);
    }
    await guide.getByRole('link', { name: bean, exact: true }).click();
    await expect(page.getByRole('button', { name: grind, exact: true })).toHaveAttribute('aria-pressed', 'true');
    await page.goBack();
  }
});

test('editing a grind and applying a discount survive a refresh', async ({ page }) => {
  await openBag(page);
  await page.getByRole('button', { name: 'Edit', exact: true }).click();
  const editor = page.getByRole('dialog');
  await editor.getByRole('button', { name: 'South Indian filter', exact: true }).click();
  await editor.getByRole('button', { name: 'Save changes' }).click();
  await page.locator('#coupon-code').fill('WELCOME15');
  await page.getByRole('button', { name: 'Apply', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Remove promo code WELCOME15' })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('region', { name: 'Bag contents' })).toContainText('South Indian filter');
  await expect(page.getByRole('button', { name: 'Remove promo code WELCOME15' })).toBeVisible();
});

async function fillCheckout(page: Page) {
  const fields = {
    email: 'tester@example.com',
    phone: '9000000000',
    'first-name': 'Demo',
    'last-name': 'Buyer',
    address1: '10 Example Lane',
    city: 'Bengaluru',
    pincode: '560001',
  };
  for (const [name, value] of Object.entries(fields)) {
    await page.locator(`#checkout-${name}`).fill(value);
  }
  await page.locator('#checkout-state').selectOption('Karnataka');
  await page.locator('#checkout-terms').check();
}

test('test checkout leaves the bag intact until payment is confirmed', async ({ page }) => {
  await openBag(page);
  const lineKey = 'house-blend|size:250g|grind:french-press';
  let status: 'pending' | 'failed' | 'paid' = 'pending';
  await page.route('**/api/checkout', async route => {
    expect(route.request().headers()['authorization']).toMatch(/^Bearer [a-f0-9]{64}$/);
    if (route.request().method() === 'POST') {
      const payload = route.request().postDataJSON();
      expect(payload.items).toEqual([{ productId: 'house-blend', options: { size: '250g', grind: 'french-press' }, quantity: 1 }]);
      expect(payload.customer.email).toBe('tester@example.com');
    }
    await route.fulfill({ json: {
      receipt: 'sara_test', amount: 59900, currency: 'INR', status,
      ...(status === 'paid' ? { items: [{ key: lineKey, quantity: 1 }] } : { key: 'rzp_test_fixture', orderId: 'order_fixture' }),
    } });
  });
  await page.route('https://checkout.razorpay.com/v1/checkout.js', route => route.fulfill({
    contentType: 'application/javascript',
    body: `window.Razorpay = class {
      constructor(options) { this.options = options; }
      on(name, callback) { this.failed = callback; }
      open() {
        window.razorpayAttempt = (window.razorpayAttempt || 0) + 1;
        if (window.razorpayAttempt === 1) this.options.modal.ondismiss();
        else if (window.razorpayAttempt === 2) this.failed();
        else this.options.handler();
      }
    };`,
  }));
  await page.goto('/checkout');
  await fillCheckout(page);
  await page.getByRole('button', { name: /Continue to test payment/ }).click();
  await expect(page).toHaveURL(/\/order-confirmation#payment=[a-f0-9]{64}$/);
  const paymentUrl = page.url();
  const pay = page.getByRole('button', { name: 'Open Razorpay Test Checkout' });
  await pay.click();
  await expect(page.getByRole('status').filter({ hasText: 'closed Razorpay' })).toBeVisible();
  await pay.click();
  status = 'failed';
  await expect(page.getByRole('status').filter({ hasText: 'test payment failed' })).toBeVisible();
  status = 'pending';
  await pay.click();
  await expect(page.getByRole('status').filter({ hasText: 'waiting for the payment webhook' })).toBeVisible();
  await page.goto('/cart');
  await expect(page.getByRole('region', { name: 'Bag contents' })).toContainText('French press');
  await page.goto(paymentUrl);
  await expect(pay).toBeVisible();
  status = 'paid';
  await expect(page.getByRole('heading', { name: 'Test payment confirmed' })).toBeVisible({ timeout: 10000 });
  await page.goto('/cart');
  await expect(page.getByText(/your bag is empty/i).first()).toBeVisible();
});
