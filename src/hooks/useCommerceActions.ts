import { useCallback } from 'react';
import type { SelectedOptions } from '@/types/commerce';
import { productById } from '@/data/products';
import { getDefaultOptions, computeUnitPrice } from '@/lib/commerce';
import { formatINR } from '@/lib/utils';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { pushToast } from '@/store/toastStore';

export function useAddToBag() {
  const addItem = useCartStore((state) => state.addItem);
  const openCart = useCartStore((state) => state.openCart);

  return useCallback(
    (
      productId: string,
      options?: SelectedOptions,
      quantity = 1,
      settings?: { openDrawer?: boolean; silent?: boolean },
    ) => {
      const product = productById(productId);
      if (!product) return null;
      if (!product.inStock) {
        pushToast('This lot is sold out', {
          description: product.stockMessage ?? 'Try one of our other coffees.',
          variant: 'info',
        });
        return null;
      }
      const chosen = options ?? getDefaultOptions(product);
      const key = addItem(productId, chosen, quantity);
      if (!key) return null;
      if (!settings?.silent) {
        const unit = computeUnitPrice(product, chosen) * quantity;
        pushToast(`${product.name} added to your bag`, {
          description: `${formatINR(unit)} · ${product.tagline}`,
          variant: 'success',
        });
      }
      if (settings?.openDrawer !== false) openCart();
      return key;
    },
    [addItem, openCart],
  );
}

export function useToggleWishlist() {
  const toggle = useWishlistStore((state) => state.toggle);
  return useCallback(
    (productId: string) => {
      const product = productById(productId);
      if (!product) return false;
      const added = toggle(productId);
      pushToast(
        added ? 'Saved to your wishlist' : 'Removed from your wishlist',
        {
          description: added ? `${product.name} is waiting for you.` : product.name,
          variant: added ? 'success' : 'info',
        },
      );
      return added;
    },
    [toggle],
  );
}
