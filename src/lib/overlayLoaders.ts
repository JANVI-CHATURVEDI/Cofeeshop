export const loadCartDrawer = () => import('@/components/cart/CartDrawer');
export const loadQuickViewModal = () => import('@/components/products/QuickViewModal');
export const loadSearchOverlay = () => import('@/components/layout/SearchOverlay');
export const loadMobileMenu = () => import('@/components/layout/MobileMenu');

let overlaysRequested = false;

export function prefetchOverlays() {
  if (overlaysRequested) return;
  overlaysRequested = true;
  void Promise.allSettled([loadCartDrawer(), loadQuickViewModal(), loadSearchOverlay(), loadMobileMenu()]);
}
