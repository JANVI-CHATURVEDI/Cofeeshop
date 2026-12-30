import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Dialog } from '@/components/ui/Dialog';
import { brewMethods } from '@/data/content';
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
  const [methodIndex, setMethodIndex] = useState(0);
  const method = brewMethods[methodIndex];
  const ranked = products.filter(item => item.type === 'beans' && item.inStock).map(item => {
    const notes = item.notes?.join(' ').toLowerCase() ?? '';
    const matches = flavours[flavour].notes.filter(note => notes.includes(note)).length;
    const preference = [item.process?.startsWith('Fully washed'), item.roast === 'Medium', item.process?.startsWith('Natural')];
    const methodMatch = item.slug === method.recommendedSlug;
    return { item, score: matches * 2 + (matches && preference[style] ? 3 : 0) + (methodMatch ? 4 : 0) };
  }).sort((a, b) => b.score - a.score);
  const coffee = ranked[0]?.item;
  const guideSearch = coffee && new URLSearchParams({ method: method.id, bean: coffee.slug });
  const tastingNote = coffee?.notes?.find(note =>
    flavours[flavour].notes.some(flavourNote => note.toLowerCase().includes(flavourNote)),
  ) ?? coffee?.notes?.[0];

  return (
    <Dialog open={open} onClose={onClose} title="Which coffee should I buy?" className="max-w-[510px]">
      <div className="finder">
        {[
          { question: 'How do you drink it?', options: styles, value: style, update: setStyle },
          { question: 'What flavours do you like?', options: flavours.map(f => f.name), value: flavour, update: setFlavour },
          { question: 'How do you brew?', options: brewMethods.map(method => method.label), value: methodIndex, update: setMethodIndex },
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
              <p>{tastingNote
                ? `Choose this ${coffee.roast?.toLowerCase()} roast for ${method.label.toLowerCase()} if you like notes of ${tastingNote.toLowerCase()}.`
                : `We suggest this roast for ${method.label.toLowerCase()}.`}</p>
              <p className="mt-2 text-sm text-muted">Suggested grind · {method.grindLabel}</p>
              <Link to={`/shop/${coffee.slug}?grind=${method.grindId}`} onClick={onClose} className="btn btn-ink w-full">
                View coffee · {formatINR(coffee.price)} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link to={`/?${guideSearch}#brew-compass`} onClick={onClose}
                className="mt-3 flex min-h-11 items-center justify-center text-sm font-bold underline underline-offset-4">
                Open brew guide
              </Link>
            </div>
          ) : <p>We’re out of beans at the moment.</p>}
        </div>
      </div>
    </Dialog>
  );
}
