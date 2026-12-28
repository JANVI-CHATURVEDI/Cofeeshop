import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';

const exploreLinks = [
  { to: '/shop', label: 'Shop all' },
  { to: '/story', label: 'Our story' },
  { to: '/journal', label: 'The Journal' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/account', label: 'Account' },
  { to: '/help', label: 'Help & shipping' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-ivory">
      <div className="wrap relative z-10 border-b border-ivory/12 pt-16 pb-14 sm:pt-20 lg:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] lg:gap-10 xl:gap-16">
          <div>
            <Logo className="text-ivory" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ivory/70">
              Small-batch Indian coffee, roasted slowly in Bengaluru. We buy fewer lots, know each one by name, and
              roast to order so the cup reaches you at its best.
            </p>
            <p className="mt-5 max-w-sm text-xs leading-relaxed text-ivory/45">
              Sāra Coffee Roasters is a fictional brand and portfolio concept. Products, prices, reviews, customer
              stories, journal articles and locations are sample content; checkout, account and newsletter forms are
              frontend-only demos.
            </p>
          </div>

          <nav aria-label="Shop">
            <p className="eyebrow text-ivory/45">Shop</p>
            <ul className="mt-4 flex flex-col">
              {CATEGORY_ORDER.map((category) => (
                <li key={category}>
                  <Link
                    to={`/shop?category=${category}`}
                    className="inline-flex min-h-11 items-center text-sm text-ivory/72 transition-colors hover:text-ivory"
                  >
                    {CATEGORY_META[category].label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <p className="eyebrow text-ivory/45">Explore</p>
            <ul className="mt-4 flex flex-col">
              {exploreLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex min-h-11 items-center text-sm text-ivory/72 transition-colors hover:text-ivory"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="eyebrow text-ivory/45">Visit the roastery</p>
            <address className="mt-4 not-italic">
              <p className="font-serif text-[1.7rem] leading-[1.15] text-ivory">
                Church Street, Ashok Nagar
                <br />
                Bengaluru
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/65">
                Tuesday – Sunday
                <br />
                7:30 am – 9:00 pm
              </p>
            </address>
            <a
              href="mailto:hello@saracoffee.example"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-ivory/78 underline decoration-ivory/25 underline-offset-4 transition-colors hover:text-ivory hover:decoration-ivory"
            >
              <Mail size={15} aria-hidden="true" />
              hello@saracoffee.example
            </a>
            <Link to="/help" className="link-line mt-3 w-fit whitespace-nowrap text-ivory/70 hover:text-ivory">
              Questions? Start here
              <ArrowUpRight size={13} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none overflow-hidden">
        <p className="mt-2 text-center font-serif text-[25vw] leading-[0.68] tracking-[-0.02em] text-ivory/[0.075]">
          SĀRA
        </p>
      </div>

      <div className="wrap relative z-10 flex flex-col gap-3 border-t border-ivory/12 py-6 text-[11px] leading-relaxed text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Sāra Coffee Roasters. Fictional brand — portfolio concept.</p>
        <p className="max-w-xl sm:text-right">
          Photography via Unsplash, Pexels &amp; StockSnap, plus original project artwork. No real orders, payments or
          deliveries.
        </p>
      </div>
    </footer>
  );
}
