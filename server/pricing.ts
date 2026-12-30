import { z } from 'zod';
import { productById } from '../src/data/products.js';
import { calculateTotals, computeUnitPrice, createLineKey, normalizeOptions, validateCoupon } from '../src/lib/commerce.js';
import type { CartItem } from '../src/types/commerce.js';
import { checkoutSchema } from '../src/lib/checkoutDetails.js';
import { CheckoutError } from './response.js';

export const orderRequestSchema = z.strictObject({
  items: z.array(z.strictObject({
    productId: z.string().min(1).max(100),
    options: z.record(z.string().max(100), z.union([z.string().max(100), z.array(z.string().max(100)).max(20)])),
    quantity: z.number().int().min(1).max(20),
  })).min(1).max(50),
  coupon: z.string().trim().toUpperCase().min(1).max(20).nullable(),
  deliveryMethod: z.enum(['standard', 'express']),
  customer: checkoutSchema,
});

export type OrderRequest = z.infer<typeof orderRequestSchema>;

export function priceOrder(request: OrderRequest) {
  const items = new Map<string, CartItem>();
  for (const { productId, options, quantity } of request.items) {
    const product = productById(productId);
    if (!product?.inStock) throw new CheckoutError(400, 'A product in the bag is unavailable.');
    for (const [id, value] of Object.entries(options)) {
      const group = product.optionGroups.find(group => group.id === id);
      const values = Array.isArray(value) ? value : [value];
      if (!group || Array.isArray(value) !== (group.type === 'multi') ||
          new Set(values).size !== values.length ||
          values.some(value => !group.choices.some(choice => choice.id === value))) {
        throw new CheckoutError(400, 'A product option is invalid. Review the options in your bag.');
      }
    }

    const selected = normalizeOptions(product, options);
    const key = createLineKey(product, selected);
    const combinedQuantity = (items.get(key)?.quantity ?? 0) + quantity;
    if (!Number.isInteger(quantity) || quantity < 1 || combinedQuantity > 20) {
      throw new CheckoutError(400, 'Choose between 1 and 20 of each bag selection.');
    }
    items.set(key, { key, productId, options: selected, quantity: combinedQuantity, unitPrice: computeUnitPrice(product, selected) });
  }

  const lines = [...items.values()];
  const subtotal = lines.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  if (request.coupon) {
    const result = validateCoupon(request.coupon, subtotal);
    if (!result.ok) throw new CheckoutError(400, result.message);
  }
  return { lines, ...calculateTotals(lines, request.coupon, request.deliveryMethod) };
}
