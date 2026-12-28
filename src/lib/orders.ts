import type { CartItem, Order, OrderLine } from '@/types/commerce';
import { productById } from '@/data/products';
import { describeOptions } from '@/lib/commerce';

export const SAMPLE_EMAIL = 'aarav.mehta@example.com';

export function buildOrderLines(items: CartItem[]): OrderLine[] {
  return items.flatMap((item) => {
    const product = productById(item.productId);
    if (!product) return [];
    return [
      {
        key: item.key,
        productId: item.productId,
        name: product.name,
        image: product.images[0]?.name ?? '',
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        optionsLabel: describeOptions(product, item.options),
      },
    ];
  });
}

export function makeSampleOrder(): Order {
  const created = new Date('2026-12-08T09:30:00+05:30');
  return {
    id: 'SR-SAMPLE-01',
    createdAt: created.toISOString(),
    lines: [
      {
        key: 'sample-house-blend',
        productId: 'house-blend',
        name: 'House Blend No. 1',
        image: 'house-blend',
        quantity: 1,
        unitPrice: 520,
        optionsLabel: '250 g · Whole bean',
      },
      {
        key: 'sample-croissant',
        productId: 'butter-croissant',
        name: 'Butter Croissant',
        image: 'butter-croissant',
        quantity: 1,
        unitPrice: 170,
        optionsLabel: 'Single · Warmed with cultured butter',
      },
    ],
    customer: {
      firstName: 'Aarav',
      lastName: 'Mehta',
      email: SAMPLE_EMAIL,
      phone: '9876543210',
      address1: '12th Main Road, Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
    },
    deliveryMethod: 'standard',
    deliveryLabel: 'Standard delivery · 3–5 working days',
    subtotal: 690,
    discount: 0,
    delivery: 79,
    total: 769,
    eta: 'Delivered 12 December 2026',
    status: 'Demo order placed',
    isSample: true,
  };
}
