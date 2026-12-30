import { Link } from 'react-router-dom';
import { ArrowRight, Mail } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { CATEGORY_META, CATEGORY_ORDER } from '@/lib/commerce';
import { CoffeeMascot } from './CoffeeMascot';

const shopLinks = CATEGORY_ORDER.map(category => ({
  to: `/shop?category=${category}`,
  label: CATEGORY_META[category].label,
}));

const exploreLinks = [
  { to: '/shop', label: 'Shop all' },
  { to: '/story', label: 'Our story' },
  { to: '/journal', label: 'Journal' },
  { to: '/wishlist', label: 'Wishlist' },
  { to: '/account', label: 'Account' },
  { to: '/help', label: 'Help & shipping' },
];

function FooterLinks({ title, links }: { title: string; links: typeof exploreLinks }) {
  return (
    <nav aria-label={title}>
      <p className="handwritten text-3xl text-[#fcc896]">{title}</p>
      <ul className="mt-3">
        {links.map(link => (
          <li key={link.to}>
            <Link to={link.to} className="inline-flex min-h-10 items-center text-sm text-ivory/80 transition-colors hover:text-ivory">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="cafe-footer relative isolate overflow-hidden text-ivory">
      <div className="wrap relative z-10">
        <div className="footer-invite">
          <div className="footer-postcard">
            <h2>One more <em className="handwritten">kaapi?</em></h2>
            <p>We roast on Tuesdays and Fridays. Pick a bag for home.</p>
            <Link to="/shop?category=coffee" className="btn">
              Shop coffee <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <CoffeeMascot />
        </div>

        <div className="footer-directory grid grid-cols-2 gap-x-5 gap-y-9 pb-9 md:grid-cols-[1.3fr_.8fr_1fr_1.2fr] md:gap-x-7">
          <div className="col-span-2 md:col-span-1">
            <Logo />
            <a href="mailto:hello@saracoffee.example" className="mt-2 flex min-h-11 items-center gap-2 text-sm text-ivory/80">
              <Mail size={15} aria-hidden="true" /> hello@saracoffee.example
            </a>
          </div>
          <FooterLinks title="Shop" links={shopLinks} />
          <FooterLinks title="Explore" links={exploreLinks} />
          <div className="col-span-2 md:col-span-1">
            <p className="handwritten text-3xl text-[#fcc896]">Our café</p>
            <address className="mt-4 not-italic">
              <p className="font-serif text-2xl leading-tight">Ashok Nagar, Bengaluru</p>
              <p className="mt-3 text-sm leading-relaxed text-ivory/80">Tuesday to Sunday<br />7:30 am – 9:00 pm</p>
            </address>
          </div>
        </div>

        <div className="flex flex-col gap-2 border-t border-ivory/20 py-6 pr-14 text-xs leading-relaxed text-ivory/75 sm:flex-row sm:justify-between lg:pr-16">
          <p>© 2026 Sāra Coffee Roasters</p>
          <p>Test store. Use made-up details. No orders are shipped.</p>
        </div>
      </div>
    </footer>
  );
}
