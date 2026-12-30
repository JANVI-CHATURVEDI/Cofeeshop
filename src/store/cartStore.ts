import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, SelectedOptions } from '@/types/commerce';
import { productById } from '@/data/products';
import {
  computeUnitPrice,
  createLineKey,
  normalizeOptions,
  validateCoupon,
} from '@/lib/commerce';

const MAX_QTY_PER_LINE = 20;

interface CartState {
  items: CartItem[];
  couponCode: string | null;
  isOpen: boolean;
  lastAddedKey: string | null;
  addItem: (productId: string, options: SelectedOptions, quantity?: number) => string | null;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateOptions: (key: string, productId: string, options: SelectedOptions, quantity: number) => string | null;
  paidReceipts: string[];
  settlePaidItems: (receipt: string, lines: { key: string; quantity: number }[]) => void;
  applyCoupon: (code: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      couponCode: null,
      isOpen: false,
      lastAddedKey: null,

      addItem: (productId, rawOptions, quantity = 1) => {
        const product = productById(productId);
        if (!product || !product.inStock) return null;
        const options = normalizeOptions(product, rawOptions);
        const key = createLineKey(product, options);
        const unitPrice = computeUnitPrice(product, options);
        const qty = Math.max(1, Math.min(MAX_QTY_PER_LINE, Math.floor(quantity)));
        const existing = get().items.find((item) => item.key === key);
        set({
          items: existing
            ? get().items.map((item) =>
                item.key === key
                  ? { ...item, quantity: Math.min(MAX_QTY_PER_LINE, item.quantity + qty) }
                  : item,
              )
            : [...get().items, { key, productId, quantity: qty, options, unitPrice }],
          lastAddedKey: key,
        });
        return key;
      },

      removeItem: (key) => set({ items: get().items.filter((item) => item.key !== key) }),

      updateQuantity: (key, quantity) => {
        if (quantity <= 0) {
          set({ items: get().items.filter((item) => item.key !== key) });
          return;
        }
        const next = Math.min(MAX_QTY_PER_LINE, Math.floor(quantity));
        set({
          items: get().items.map((item) =>
            item.key === key ? { ...item, quantity: next } : item,
          ),
        });
      },

      updateOptions: (key, productId, rawOptions, quantity) => {
        const product = productById(productId);
        if (!product) return null;
        const options = normalizeOptions(product, rawOptions);
        const nextKey = createLineKey(product, options);
        const unitPrice = computeUnitPrice(product, options);
        const qty = Math.max(1, Math.min(MAX_QTY_PER_LINE, Math.floor(quantity)));
        const items = get().items;
        const withoutOld = items.filter((item) => item.key !== key);
        const mergeTarget = withoutOld.find((item) => item.key === nextKey);
        const nextItems = mergeTarget
          ? withoutOld.map((item) =>
              item.key === nextKey
                ? { ...item, quantity: Math.min(MAX_QTY_PER_LINE, item.quantity + qty) }
                : item,
            )
          : [...withoutOld, { key: nextKey, productId, quantity: qty, options, unitPrice }];
        set({ items: nextItems, lastAddedKey: nextKey });
        return nextKey;
      },

      paidReceipts: [],
      settlePaidItems: (receipt, lines) => set((state) => {
        if (state.paidReceipts.includes(receipt)) return state;
        const paid = new Map(lines.map(line => [line.key, line.quantity]));
        const items = state.items.flatMap(item => {
          const quantity = item.quantity - (paid.get(item.key) ?? 0);
          return quantity > 0 ? [{ ...item, quantity }] : [];
        });
        return {
          items,
          couponCode: items.length ? state.couponCode : null,
          lastAddedKey: null,
          paidReceipts: [...state.paidReceipts.slice(-29), receipt],
        };
      }),

      applyCoupon: (code) => {
        const subtotal = get().items.reduce(
          (sum, item) => sum + item.unitPrice * item.quantity,
          0,
        );
        const result = validateCoupon(code, subtotal);
        if (!result.ok) return { ok: false, message: result.message };
        set({ couponCode: result.coupon.code });
        return { ok: true, message: `${result.coupon.code} applied — ${result.coupon.label}.` };
      },

      removeCoupon: () => set({ couponCode: null }),

      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
    }),
    {
      name: 'sara-cart',
      partialize: (state) => ({ items: state.items, couponCode: state.couponCode, paidReceipts: state.paidReceipts }),
    },
  ),
);
