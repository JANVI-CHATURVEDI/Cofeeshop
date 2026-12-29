import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';

const exploreLinks = [
  { to: '/shop', label: 'Shop all' },
  { to: '/story', label: 'Our story' },
  { to: '/journal', label: 'Journal' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/account', label: 'Account' },
  { to: '/help', label: 'Help & shipping' },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-ivory cafe-footer">
      <div className="wrap relative z-10 border-b border-ivory/12 pt-14 pb-12 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_0.8fr_1fr] lg:gap-10 xl:gap-16">
          <div className="col-span-2 md:col-span-1 md:col-start-1 md:row-start-1">
            <Logo className="text-ivory" />
            <p className="mt-5 text-sm text-ivory/75">We roast on Tuesdays and Fridays.</p>
          </div>

          <nav aria-label="Shop" className="md:col-start-1 md:row-start-2 lg:col-start-auto lg:row-start-auto">
            <p className="handwritten text-3xl text-[#fcc896]">Shop</p>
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

          <nav aria-label="Explore" className="md:col-start-2 md:row-start-2 lg:col-start-auto lg:row-start-auto">
            <p className="handwritten text-3xl text-[#fcc896]">Explore</p>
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

          <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1 lg:col-start-auto lg:row-start-auto">
            <p className="handwritten text-3xl text-[#fcc896]">Our café</p>
            <address className="mt-4 not-italic">
              <p className="font-serif text-[1.7rem] leading-[1.15] text-ivory">
                Ashok Nagar
                <br />
                Bengaluru
              </p>
              <p className="mt-4 text-sm leading-relaxed text-ivory/65">
                Tuesday to Sunday
                <br />
                7:30 am – 9:00 pm
              </p>
            </address>
            <div className="mt-5 flex flex-col items-start gap-3">
              <a
                href="mailto:hello@saracoffee.example"
                className="inline-flex min-h-11 items-center gap-2 text-sm text-ivory/78 underline decoration-ivory/25 underline-offset-4 transition-colors hover:text-ivory hover:decoration-ivory"
              >
                <Mail size={15} aria-hidden="true" />
                hello@saracoffee.example
              </a>
              <Link to="/help" className="link-line w-fit whitespace-nowrap text-ivory/70 hover:text-ivory">
                Help & shipping
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap relative z-10 flex flex-col gap-3 border-t border-ivory/12 py-6 pr-16 text-[11px] leading-relaxed text-ivory/70 sm:flex-row sm:items-center sm:justify-between sm:pr-20">
        <p>© 2026 Sāra Coffee Roasters</p>
        <p className="max-w-xl sm:text-right">
          Fictional shop. Orders stay in your browser. No payments or deliveries.
        </p>
      </div>
    </footer>
  );
}
