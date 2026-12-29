import { Doodle } from '@/components/ui/Doodle';
import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronDown,
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  UserRound,
} from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';
import { loadMobileMenu, loadSearchOverlay } from '@/lib/overlayLoaders';
import { products } from '@/data/products';
import { cn, formatINR } from '@/lib/utils';
import { useScrolled } from '@/hooks/useScrolled';
import { useCartStore } from '@/store/cartStore';
import { useWishlistStore } from '@/store/wishlistStore';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';

const PRIMARY_LINKS = [
  { to: '/shop', label: 'Shop' },
  { to: '/shop?category=coffee', label: 'Coffee Beans' },
  { to: '/shop?category=brew-bar', label: 'Drinks' },
  { to: '/shop?category=bakery', label: 'Bakery' },
  { to: '/shop?category=tools', label: 'Cups & Kits' },
  { to: '/#visit', label: 'Opening Hours' },
  { to: '/story', label: 'Our Story' },
  { to: '/journal', label: 'Journal' },
];

const MobileMenu = lazy(() => loadMobileMenu().then((module) => ({ default: module.MobileMenu })));
const SearchOverlay = lazy(() => loadSearchOverlay().then((module) => ({ default: module.SearchOverlay })));

export function Header() {
  const location = useLocation();
  const scrolled = useScrolled(36);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchMounted, setSearchMounted] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);

  const openMenu = () => {
    void loadMobileMenu();
    setMenuMounted(true);
    setMenuOpen(true);
  };
  const openSearch = () => {
    void loadSearchOverlay();
    setSearchMounted(true);
    setSearchOpen(true);
  };

  const cartCount = useCartStore((state) =>
    state.items.reduce((count, item) => count + item.quantity, 0),
  );
  const subtotal = useCartStore(state => state.items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0));
  const openCart = useCartStore((state) => state.openCart);
  const wishlistCount = useWishlistStore((state) => state.ids.length);
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    setMenuOpen(false);
    setShopMenuOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <>
      <header data-scrolled={scrolled} className="cafe-header fixed inset-x-0 top-0 z-50 bg-forest text-[#fff4e8]">
        <div className="border-b border-white/10">
          <div className="wrap cafe-head flex h-16 items-center justify-between lg:h-20">
            <div className="masthead flex items-center gap-2"><Logo /><Doodle kind="flower" className="logo-flower" /></div>
            <nav aria-label="Primary" className="cafe-links hidden items-center lg:flex">
              {PRIMARY_LINKS.map((link) =>
                link.label === 'Shop' ? (
                  <div
                    key={link.to}
                    className="group relative"
                    onKeyDown={(event) => {
                      if (event.key === 'Escape') {
                        event.currentTarget.querySelector('a')?.focus();
                        setShopMenuOpen(false);
                      }
                    }}
                    onMouseEnter={() => setShopMenuOpen(true)}
                    onMouseLeave={() => setShopMenuOpen(false)}
                    onFocusCapture={() => setShopMenuOpen(true)}
                    onBlurCapture={(event) => {
                      const next = event.relatedTarget as Node | null;
                      if (!event.currentTarget.contains(next)) setShopMenuOpen(false);
                    }}
                  >
                    <NavLink
                      to={link.to}
                      className="nav-link gap-1.5"
                      aria-haspopup="true"
                      aria-expanded={shopMenuOpen}
                    >
                      Shop
                      <ChevronDown
                        size={12}
                        strokeWidth={2}
                        aria-hidden="true"
                        className={cn('transition-transform duration-300', shopMenuOpen && 'rotate-180')}
                      />
                    </NavLink>
                    <div
                      className={cn(
                        'absolute -left-5 top-full z-50 w-[580px] pt-5 transition-[opacity,visibility] duration-300',
                        shopMenuOpen ? 'visible opacity-100' : 'invisible opacity-0',
                      )}
                    >
                      <div className="grid max-h-[calc(100dvh-90px)] overflow-y-auto grid-cols-[1fr_210px] gap-7 border border-line bg-bg p-6 text-fg shadow-[0_28px_70px_rgba(20,12,8,0.22)]">
                        <div>
                          <p className="eyebrow mb-4 text-muted">Shop by category</p>
                          <ul className="divide-y divide-line">
                            {CATEGORY_ORDER.map((category) => {
                              const meta = CATEGORY_META[category];
                              const count = products.filter((p) => p.category === category).length;
                              return (
                                <li key={category}>
                                  <Link
                                    to={`/shop?category=${category}`}
                                    className="group/item flex items-baseline justify-between gap-4 py-3"
                                  >
                                    <span>
                                      <span className="flex items-center gap-2 font-serif text-[1.45rem] leading-none transition-colors group-hover/item:text-accent">
                                        {meta.label}
                                        <ArrowUpRight
                                          size={14}
                                          aria-hidden="true"
                                          className="-translate-x-1 opacity-0 transition-all duration-300 group-hover/item:translate-x-0 group-hover/item:opacity-100"
                                        />
                                      </span>
                                      <span className="mt-1 block text-xs leading-relaxed text-muted">
                                        {meta.description}
                                      </span>
                                    </span>
                                    <span className="shrink-0 text-[10px] font-bold tracking-[0.16em] text-muted">
                                      {String(count).padStart(2, '0')}
                                    </span>
                                  </Link>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                        <Link
                          to="/shop/winter-bloom"
                          className="group/feature block self-start rounded-lg bg-butter p-3 text-espresso"
                        >
                          <div className="relative aspect-[4/3] overflow-hidden">
                            <ResponsiveImage
                              name="winter-bloom"
                              alt="Light-roasted Winter Bloom coffee beans"
                              sizes="210px"
                              className="media-zoom"
                            />
                            <span className="absolute left-2.5 top-2.5 bg-espresso px-2 py-1 text-[8.5px] font-bold uppercase tracking-[0.16em] text-ivory">
                              Limited lot
                            </span>
                          </div>
                          <p className="mt-3 font-display text-[1.5rem] leading-none">Winter Bloom</p>
                          <span className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                            Shop this coffee
                            <ArrowUpRight size={12} aria-hidden="true" />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link key={link.to} to={link.to} className="nav-link">
                    {link.label}
                  </Link>
                ),
              )}
              <Link to="/#brew-compass" className="nav-link">Brew Guide</Link>
            </nav>

            <div className="utilities flex items-center gap-0.5">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
                className="icon-btn hidden lg:inline-flex"
              >
                <span key={theme} className="theme-icon-in inline-flex">
                  {theme === 'dark' ? <Sun size={19} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
                </span>
              </button>
              <button
                type="button"
                onClick={openSearch}
                onPointerEnter={() => void loadSearchOverlay()}
                aria-label="Search the shop"
                title="Search"
                className="icon-btn search-trigger"
              >
                <Search size={19} aria-hidden="true" />
              </button>
              <Link
                to="/account"
                aria-label={user ? `Account — signed in as ${user.name}` : 'Account — sign in'}
                title="Account"
                className="account-link hidden lg:inline-flex items-center rounded-full border border-current gap-2 px-5 h-11 relative ml-3"
              >
                <UserRound size={19} aria-hidden="true" /> Account
                {user && (
                  <span className="absolute right-2.5 top-2.5 h-1.5 w-1.5 rounded-full bg-caramel" aria-hidden="true" />
                )}
              </Link>
              <Link
                to="/wishlist"
                aria-label={`Wishlist, ${wishlistCount} ${wishlistCount === 1 ? 'item' : 'items'}`}
                title="Wishlist"
                className="icon-btn relative hidden lg:inline-flex lg:order-first"
              >
                <Heart size={19} aria-hidden="true" />
                {wishlistCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-caramel px-1 text-[9px] font-bold leading-none text-espresso">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                type="button"
                onClick={openCart}
                aria-label={`Open bag, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}`}
                title="Your bag"
                className="icon-btn relative lg:ml-3 lg:w-auto lg:rounded-full lg:bg-[#fff4e8] lg:px-5 lg:text-forest"
              >
                <ShoppingBag size={20} aria-hidden="true" />
                <span className="ml-2 hidden text-sm font-semibold lg:inline"><span className="bag-price">{formatINR(subtotal)} </span>({cartCount})</span>
                {cartCount > 0 && <span className="absolute right-0 top-0 bg-fg px-1 text-xs text-bg lg:hidden">{cartCount}</span>}
              </button>
              <button
                type="button"
                onClick={openMenu}
                onPointerEnter={() => void loadMobileMenu()}
                onTouchStart={() => void loadMobileMenu()}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                aria-controls="mobile-menu"
                className="icon-btn menu-trigger lg:hidden"
              >
                <Menu size={21} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuMounted && (
        <Suspense fallback={null}>
          <MobileMenu
            open={menuOpen}
            onClose={() => setMenuOpen(false)}
            onSearch={() => {
              setMenuOpen(false);
              openSearch();
            }}
          />
        </Suspense>
      )}
      {searchMounted && (
        <Suspense fallback={null}>
          <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
        </Suspense>
      )}
    </>
  );
}
