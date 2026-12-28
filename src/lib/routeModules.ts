import type { ComponentType } from 'react';

type PageModule = { default: ComponentType };

export const pageLoaders = {
  shop: () => import('@/pages/ShopPage') as Promise<PageModule>,
  product: () => import('@/pages/ProductPage') as Promise<PageModule>,
  story: () => import('@/pages/StoryPage') as Promise<PageModule>,
  journal: () => import('@/pages/JournalPage') as Promise<PageModule>,
  article: () => import('@/pages/ArticlePage') as Promise<PageModule>,
  cart: () => import('@/pages/CartPage') as Promise<PageModule>,
  checkout: () => import('@/pages/CheckoutPage') as Promise<PageModule>,
  confirmation: () => import('@/pages/ConfirmationPage') as Promise<PageModule>,
  account: () => import('@/pages/AccountPage') as Promise<PageModule>,
  wishlist: () => import('@/pages/WishlistPage') as Promise<PageModule>,
  help: () => import('@/pages/HelpPage') as Promise<PageModule>,
  notFound: () => import('@/pages/NotFoundPage') as Promise<PageModule>,
} as const;

export type PageKey = keyof typeof pageLoaders;

const prefetched = new Set<PageKey>();

/** Warm a route's JS chunk (and its dependencies) without navigating. */
export function prefetchPage(key: PageKey) {
  if (prefetched.has(key)) return;
  prefetched.add(key);
  pageLoaders[key]().catch(() => {
    // A failed prefetch is harmless; the router will retry on navigation.
    prefetched.delete(key);
  });
}

export function pageKeyForPath(pathname: string): PageKey | null {
  if (pathname === '/' || pathname === '') return null;
  if (pathname === '/shop') return 'shop';
  if (pathname.startsWith('/shop/')) return 'product';
  if (pathname === '/story') return 'story';
  if (pathname === '/journal') return 'journal';
  if (pathname.startsWith('/journal/')) return 'article';
  if (pathname === '/cart') return 'cart';
  if (pathname === '/checkout') return 'checkout';
  if (pathname === '/order-confirmation') return 'confirmation';
  if (pathname === '/account') return 'account';
  if (pathname === '/wishlist') return 'wishlist';
  if (pathname === '/help') return 'help';
  return 'notFound';
}

export function prefetchPath(pathname: string) {
  const key = pageKeyForPath(pathname);
  if (key) prefetchPage(key);
}
