import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Moon, Search, Sun } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';
import { useUIStore } from '@/store/uiStore';
import { useAuthStore } from '@/store/authStore';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  onSearch: () => void;
}

export function MobileMenu({ open, onClose, onSearch }: MobileMenuProps) {
  const user = useAuthStore((state) => state.user);
  const theme = useUIStore((state) => state.theme);
  const toggleTheme = useUIStore((state) => state.toggleTheme);

  const links = [
    { to: '/shop', label: 'Shop', index: '01' },
    { to: '/story', label: 'Our Story', index: '02' },
    { to: '/journal', label: 'Journal', index: '03' },
    { to: '/account', label: user ? 'Account' : 'Sign in', index: '04' },
    { to: '/wishlist', label: 'Wishlist', index: '05' },
    { to: '/help', label: 'Help & shipping', index: '06' },
  ];

  return (
    <Dialog open={open} onClose={onClose} title="Menu" side="left" className="max-w-none sm:max-w-[440px]">
      <div id="mobile-menu" className="flex min-h-full flex-col px-6 py-7 sm:px-8">
        <nav aria-label="Mobile" className="flex flex-col">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={onClose}
              className="group flex items-center justify-between border-b border-line py-3.5"
            >
              <span className="flex items-baseline gap-4">
                <span className="text-[9px] font-bold tracking-[0.18em] text-muted">{link.index}</span>
                <span className="font-serif text-[2.2rem] leading-none transition-transform duration-300 group-hover:translate-x-1">
                  {link.label}
                </span>
              </span>
              <ArrowUpRight
                size={19}
                aria-hidden="true"
                className="opacity-45 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
            </NavLink>
          ))}
        </nav>

        <div className="mt-8">
          <p className="eyebrow mb-3 text-muted">Shop by category</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORY_ORDER.map((category) => (
              <Link
                key={category}
                to={`/shop?category=${category}`}
                onClick={onClose}
                className="chip"
              >
                {CATEGORY_META[category].label}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onSearch();
            }}
            className="btn btn-outline btn-sm"
          >
            <Search size={14} aria-hidden="true" />
            Search
          </button>
          <button type="button" onClick={toggleTheme} className="btn btn-outline btn-sm">
            {theme === 'dark' ? <Sun size={14} aria-hidden="true" /> : <Moon size={14} aria-hidden="true" />}
            {theme === 'dark' ? 'Light mode' : 'Dark mode'}
          </button>
        </div>

        <div className="mt-auto pt-10">
          <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-muted">Say hello</p>
          <a
            href="mailto:hello@saracoffee.example"
            className="mt-1 inline-flex min-h-11 items-center font-serif text-xl text-fg underline decoration-line underline-offset-4 hover:decoration-fg"
          >
            hello@saracoffee.example
          </a>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted">
            Sāra is a fictional coffee house and portfolio concept. Sign-in and checkout run only in this browser.
          </p>
        </div>
      </div>
    </Dialog>
  );
}
