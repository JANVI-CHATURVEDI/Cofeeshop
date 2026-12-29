import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ResponsiveImage } from '@/components/ui/ResponsiveImage';
import { Reveal } from '@/components/ui/Reveal';

export function Manifesto() {
  return (
    <section aria-labelledby="manifesto-heading" className="grid bg-espresso text-ivory md:grid-cols-2">
      <div className="relative min-h-72">
        <ResponsiveImage className="absolute inset-0" name="roaster-cooling" alt="A fresh batch cooling in the roasting drum" sizes="(min-width:768px) 50vw,100vw" />
      </div>
      <Reveal className="self-center px-6 py-14 sm:p-14 lg:p-[7vw]">
        <p className="eyebrow text-clay">Ashok Nagar, Bengaluru</p>
        <h2 id="manifesto-heading" className="display mt-6 text-[clamp(2.6rem,4.7vw,5rem)]">
          Inside the roastery
        </h2>
        <p className="my-7 max-w-md leading-relaxed text-ivory/80">
          Our drum holds 15 kg. We roast one lot at a time, then write the roast date on each bag. If you’re picking up coffee at the bar, ask what came out of the drum this week.
        </p>
        <Link to="/story" className="link-line">Our story <ArrowRight size={16} /></Link>
      </Reveal>
    </section>
  );
}
