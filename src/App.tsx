import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ScrollToTop } from '@/components/layout/ScrollToTop';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BackToTop } from '@/components/layout/BackToTop';
import { Toaster } from '@/components/layout/Toaster';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import HomePage from '@/pages/HomePage';
import { pageLoaders, prefetchPage, prefetchPath, type PageKey } from '@/lib/routeModules';
import { loadCartDrawer, loadQuickViewModal, prefetchOverlays } from '@/lib/overlayLoaders';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';

const ShopPage = lazy(pageLoaders.shop);
const ProductPage = lazy(pageLoaders.product);
const StoryPage = lazy(pageLoaders.story);
const JournalPage = lazy(pageLoaders.journal);
const ArticlePage = lazy(pageLoaders.article);
const CartPage = lazy(pageLoaders.cart);
const CheckoutPage = lazy(pageLoaders.checkout);
const ConfirmationPage = lazy(pageLoaders.confirmation);
const AccountPage = lazy(pageLoaders.account);
const WishlistPage = lazy(pageLoaders.wishlist);
const HelpPage = lazy(pageLoaders.help);
const NotFoundPage = lazy(pageLoaders.notFound);

const QuickViewModal = lazy(() => loadQuickViewModal().then((module) => ({ default: module.QuickViewModal })));
const CartDrawer = lazy(() => loadCartDrawer().then((module) => ({ default: module.CartDrawer })));

/** Matches the inline boot screen in index.html so the hand-off is invisible. */
function PageLoader() {
  return (
    <div role="status" aria-live="polite" aria-label="Loading page" className="sara-boot">
      <div className="sara-boot-lockup" aria-hidden="true">
        <span className="sara-boot-mark">SĀRA</span>
        <span className="sara-boot-sub">
          Coffee
          <br />
          Roasters
        </span>
      </div>
      <span className="sara-boot-bar" aria-hidden="true">
        <span />
      </span>
    </div>
  );
}

const NAV_PREFETCH: PageKey[] = ['shop', 'product', 'story', 'journal', 'article', 'help'];
const SECONDARY_PREFETCH: PageKey[] = ['cart', 'wishlist', 'account', 'checkout', 'confirmation'];

/** Warm page chunks on intent (hover, focus, touch) and during idle time. */
function RoutePrefetch() {
  useEffect(() => {
    const onIntent = (event: Event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest('a[href]');
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target === '_blank' || anchor.hasAttribute('download')) return;
      let url: URL;
      try {
        url = new URL(anchor.href, window.location.href);
      } catch {
        return;
      }
      if (url.origin !== window.location.origin) return;
      prefetchPath(url.pathname);
    };

    document.addEventListener('pointerover', onIntent, { passive: true });
    document.addEventListener('focusin', onIntent);
    document.addEventListener('touchstart', onIntent, { passive: true });

    const cleanups: Array<() => void> = [];
    const idle = (task: () => void, timeout: number) => {
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(task, { timeout });
        cleanups.push(() => window.cancelIdleCallback(id));
      } else {
        const id = globalThis.setTimeout(task, Math.min(timeout, 1600));
        cleanups.push(() => globalThis.clearTimeout(id));
      }
    };

    // Background prefetching is a fast-connection luxury. On slow or
    // data-saving connections it competes with fonts and the hero image,
    // which are what visitors are actually waiting for.
    const connection = (navigator as Navigator & {
      connection?: { effectiveType?: string; saveData?: boolean; downlink?: number };
    }).connection;
    const constrained =
      connection?.saveData === true ||
      /(^|-)2g$/.test(connection?.effectiveType ?? '') ||
      (typeof connection?.downlink === 'number' && connection.downlink > 0 && connection.downlink < 2.5);

    let secondaryTimer: number | undefined;
    let navTimer: number | undefined;

    const startBackgroundPrefetch = () => {
      if (constrained) return;
      idle(() => {
        prefetchOverlays();
        NAV_PREFETCH.forEach(prefetchPage);
        secondaryTimer = globalThis.setTimeout(() => {
          idle(() => SECONDARY_PREFETCH.forEach(prefetchPage), 5000);
        }, 3500);
      }, 3500);
    };

    if (document.readyState === 'complete') {
      navTimer = globalThis.setTimeout(startBackgroundPrefetch, 1200);
    } else {
      window.addEventListener('load', startBackgroundPrefetch, { once: true });
    }

    return () => {
      document.removeEventListener('pointerover', onIntent);
      document.removeEventListener('focusin', onIntent);
      document.removeEventListener('touchstart', onIntent);
      window.removeEventListener('load', startBackgroundPrefetch);
      if (secondaryTimer) globalThis.clearTimeout(secondaryTimer);
      if (navTimer) globalThis.clearTimeout(navTimer);
      cleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}

function AnimatedRoutes() {
  const location = useLocation();
  const lastPathname = useRef(location.pathname);
  // Only animate when the path itself changes: hash-only jumps (e.g. "Find your
  // brew") reuse the same page and must not re-run the 14px slide-in, which
  // would throw off the scroll landing position on full-viewport sections.
  const entering = lastPathname.current !== location.pathname;

  useEffect(() => {
    lastPathname.current = location.pathname;
  }, [location.pathname]);

  return (
    <main
      key={location.pathname}
      id="main-content"
      tabIndex={-1}
      className={`min-h-[60svh] outline-none${entering ? ' page-enter' : ''}`}
    >
      <Suspense fallback={<PageLoader />}>
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/shop/:slug" element={<ProductPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/order-confirmation" element={<ConfirmationPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/help" element={<HelpPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </main>
  );
}

export default function App() {
  const cartOpen = useCartStore((state) => state.isOpen);
  const quickViewProductId = useUIStore((state) => state.quickViewProductId);
  const [overlaysMounted, setOverlaysMounted] = useState(false);

  useEffect(() => {
    if (cartOpen || quickViewProductId) setOverlaysMounted(true);
  }, [cartOpen, quickViewProductId]);

  return (
    <div className="relative flex min-h-svh flex-col overflow-x-clip bg-bg text-fg">
      <a
        href="#main-content"
        className="sr-only z-[200] focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:inline-flex focus:min-h-11 focus:items-center focus:bg-espresso focus:px-5 focus:text-sm focus:font-semibold focus:text-ivory focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-accent"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <ScrollToTop />
      <RoutePrefetch />
      <Header />

      <div className="flex-1">
        <AnimatedRoutes />
      </div>

      <Footer />
      <BackToTop />
      {overlaysMounted && (
        <>
          <Suspense fallback={null}>
            <QuickViewModal />
          </Suspense>
          <Suspense fallback={null}>
            <CartDrawer />
          </Suspense>
        </>
      )}
      <Toaster />
    </div>
  );
}
