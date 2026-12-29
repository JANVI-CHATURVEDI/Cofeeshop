import type {
  CartItem,
  CategoryId,
  Coupon,
  DeliveryMethod,
  DeliveryMethodId,
  OptionChoice,
  OptionGroup,
  Product,
  SelectedOptions,
  Totals,
} from '@/types/commerce';

export const CATEGORY_META: Record<
  CategoryId,
  { label: string; shortLabel: string; description: string; image: string; imageAlt: string }
> = {
  coffee: {
    label: 'Coffee Beans',
    shortLabel: 'Coffee',
    description: 'Single-estate lots and house blends, roasted to order in small batches.',
    image: 'beans-macro',
    imageAlt: 'Close-up of freshly roasted coffee beans',
  },
  'brew-bar': {
    label: 'Brew Bar',
    shortLabel: 'Brew bar',
    description: 'The drinks we make behind the counter, with every detail in your hands.',
    image: 'signature-latte',
    imageAlt: 'A freshly poured latte with leaf-pattern latte art',
  },
  bakery: {
    label: 'Bakery',
    shortLabel: 'Bakery',
    description: 'Butter-forward, not-too-sweet things baked to sit beside a cup.',
    image: 'butter-croissant',
    imageAlt: 'Golden butter croissants dusted with flour',
  },
  tools: {
    label: 'Brewing Tools',
    shortLabel: 'Tools',
    description: 'Quiet, durable objects for the morning ritual — nothing you have to replace.',
    image: 'copper-kettle',
    imageAlt: 'A warm copper gooseneck kettle for slow pour-over brewing',
  },
};

export const CATEGORY_ORDER: CategoryId[] = ['coffee', 'brew-bar', 'bakery', 'tools'];

export const FREE_DELIVERY_THRESHOLD = 999;
export const STANDARD_DELIVERY_FEE = 79;
export const EXPRESS_DELIVERY_FEE = 149;

export const DELIVERY_METHODS: DeliveryMethod[] = [
  {
    id: 'standard',
    name: 'Standard delivery',
    description: 'Roasted and packed on the next roast day, then on its way.',
    price: STANDARD_DELIVERY_FEE,
    eta: '3–5 working days',
  },
  {
    id: 'express',
    name: 'Express delivery',
    description: 'Priority dispatch by courier for when the tin is already empty.',
    price: EXPRESS_DELIVERY_FEE,
    eta: '1–2 working days',
  },
];

const COUPONS: Coupon[] = [
  {
    code: 'WELCOME15',
    label: 'Welcome to Sāra — 15% off your first bag',
    percent: 15,
    minSubtotal: 500,
  },
  {
    code: 'BREW10',
    label: 'Slow morning — 10% off',
    percent: 10,
    minSubtotal: 900,
  },
];

export function getDefaultOptions(product: Product): SelectedOptions {
  const selected: SelectedOptions = {};
  for (const group of product.optionGroups) {
    selected[group.id] =
      group.type === 'single' ? (group.choices[0]?.id ?? '') : [];
  }
  return selected;
}

export function normalizeOptions(product: Product, incoming: SelectedOptions): SelectedOptions {
  const next: SelectedOptions = {};
  for (const group of product.optionGroups) {
    const value = incoming[group.id];
    if (group.type === 'single') {
      const fallback = group.choices[0]?.id ?? '';
      next[group.id] =
        typeof value === 'string' && group.choices.some((c) => c.id === value) ? value : fallback;
    } else {
      const validIds = new Set(group.choices.map((c) => c.id));
      next[group.id] = Array.isArray(value) ? value.filter((id) => validIds.has(id)) : [];
    }
  }
  return next;
}

function selectedChoices(group: OptionGroup, value: string | string[] | undefined): OptionChoice[] {
  if (group.type === 'single') {
    const match = group.choices.find((c) => c.id === value);
    return match ? [match] : [];
  }
  const ids = Array.isArray(value) ? value : [];
  return group.choices.filter((c) => ids.includes(c.id));
}


export function computeUnitPrice(product: Product, selected: SelectedOptions): number {
  let total = product.price;
  for (const group of product.optionGroups) {
    for (const choice of selectedChoices(group, selected[group.id])) {
      total += choice.priceDelta ?? 0;
    }
  }
  return total;
}

export function createLineKey(product: Product, selected: SelectedOptions): string {
  const parts = product.optionGroups.map((group) => {
    const value = selected[group.id];
    if (group.type === 'single') return `${group.id}:${value ?? ''}`;
    return `${group.id}:${Array.isArray(value) ? [...value].sort().join('+') : ''}`;
  });
  return [product.id, ...parts].join('|');
}

export function describeOptions(product: Product, selected: SelectedOptions): string {
  const segments: string[] = [];
  for (const group of product.optionGroups) {
    const chosen = selectedChoices(group, selected[group.id]);
    if (!chosen.length) continue;
    if (group.type === 'single') {
      segments.push(chosen[0].label);
    } else {
      segments.push(chosen.map((c) => c.label).join(' + '));
    }
  }
  return segments.length ? segments.join(' · ') : 'Standard';
}

export function findCoupon(code: string): Coupon | undefined {
  const normalized = code.trim().toUpperCase();
  return COUPONS.find((coupon) => coupon.code === normalized);
}

export function validateCoupon(
  code: string,
  subtotal: number,
): { ok: true; coupon: Coupon } | { ok: false; message: string } {
  const normalized = code.trim().toUpperCase();
  if (!normalized) return { ok: false, message: 'Enter a code to apply.' };
  const coupon = findCoupon(normalized);
  if (!coupon) return { ok: false, message: 'That code is not in our book. Check the spelling?' };
  if (subtotal < coupon.minSubtotal) {
    return {
      ok: false,
      message: `Add a little more to use ${coupon.code} — it starts at ₹${coupon.minSubtotal}.`,
    };
  }
  return { ok: true, coupon };
}

export function calculateTotals(
  items: CartItem[],
  couponCode: string | null | undefined,
  deliveryMethod: DeliveryMethodId = 'standard',
): Totals {
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  let discount = 0;
  if (couponCode) {
    const coupon = findCoupon(couponCode);
    if (coupon && subtotal >= coupon.minSubtotal) {
      discount = Math.round((subtotal * coupon.percent) / 100);
    }
  }
  if (subtotal === 0) {
    return { subtotal: 0, discount: 0, delivery: 0, total: 0, itemCount: 0 };
  }
  const payableGoods = subtotal - discount;
  const delivery =
    deliveryMethod === 'express'
      ? EXPRESS_DELIVERY_FEE
      : payableGoods >= FREE_DELIVERY_THRESHOLD
        ? 0
        : STANDARD_DELIVERY_FEE;
  return {
    subtotal,
    discount,
    delivery,
    total: payableGoods + delivery,
    itemCount,
  };
}

export function deliveryPriceFor(method: DeliveryMethodId, payableGoods: number) {
  if (method === 'express') return EXPRESS_DELIVERY_FEE;
  return payableGoods >= FREE_DELIVERY_THRESHOLD ? 0 : STANDARD_DELIVERY_FEE;
}
