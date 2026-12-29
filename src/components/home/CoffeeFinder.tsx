import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { products } from '@/data/products';
import { formatINR } from '@/lib/utils';

const flavours = [
  { name: 'Chocolate & nuts', notes: ['chocolate', 'almond', 'pecan', 'cocoa'] },
  { name: 'Bright fruit', notes: ['apple', 'strawberry', 'cherry', 'apricot'] },
  { name: 'Honey & flowers', notes: ['honey', 'rose', 'peach', 'jaggery'] },
];
const styles = ['Black', 'With milk', 'Over ice'];

export default function CoffeeFinder({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [style, setStyle] = useState(0);
  const [flavour, setFlavour] = useState(0);
  const ranked = products.filter(item => item.category === 'coffee' && item.inStock).map(item => {
    const notes = item.notes?.join(' ').toLowerCase() ?? '';
    const matches = flavours[flavour].notes.filter(note => notes.includes(note)).length;
    const preference = [item.process?.startsWith('Fully washed'), item.roast === 'Medium', item.process?.startsWith('Natural')];
    return { item, score: matches ? matches * 2 + (preference[style] ? 3 : 0) : 0 };
  }).sort((a, b) => b.score - a.score);
  const coffee = ranked[0]?.item;

  return (
    <Dialog open={open} onClose={onClose} title="Which coffee should I buy?" className="max-w-[510px]">
      <div className="finder">
        {[
          { question: 'How do you drink it?', options: styles, value: style, update: setStyle },
          { question: 'What flavours do you like?', options: flavours.map(f => f.name), value: flavour, update: setFlavour },
        ].map(({ question, options, value, update }) => (
          <fieldset key={question}>
            <legend>{question}</legend>
            {options.map((option, i) => (
              <button key={option} type="button" aria-pressed={i === value} onClick={() => update(i)}>{option}</button>
            ))}
          </fieldset>
        ))}
        <div aria-live="polite" aria-atomic="true">
          {coffee ? (
            <div key={coffee.id} className="finder-result">
              <img src={`/images/${coffee.images[0].name}-640.webp`} alt={coffee.images[0].alt} />
              <p className="eyebrow">{coffee.roast} roast · 250 g</p>
              <h3>{coffee.name}</h3>
              <p>{coffee.notes?.join(' · ')}</p>
              <Link to={`/shop/${coffee.slug}`} onClick={onClose} className="btn btn-ink w-full">
                Choose grind · {formatINR(coffee.price)} <ArrowRight size={16} />
              </Link>
            </div>
          ) : <p>We’re out of beans at the moment.</p>}
        </div>
      </div>
    </Dialog>
  );
}
