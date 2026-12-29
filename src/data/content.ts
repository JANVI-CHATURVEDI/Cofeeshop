export interface BrewMethod {
  id: string;
  label: string;
  title: string;
  image: string;
  alt: string;
  timer?: string;
  steps: string[];
  recommendedSlug: string;
}

export const brewMethods: BrewMethod[] = [
  {
    id: 'pour-over',
    label: 'Pour-over',
    title: 'A pour-over for one',
    image: 'pour-over-ritual',
    alt: 'A kettle pouring hot water into a paper coffee filter',
    timer: '2:45',
    steps: [
      'Rinse the paper filter and tip out the rinse water. Add 15 g of medium-fine coffee.',
      'Heat 250 g of water to 92°C. Pour just 30 g over the grounds, then wait 40 seconds. You’ll see the coffee puff up.',
      'Pour in little circles until the scale reads 150 g. Pause, then pour up to 250 g. Once the last drops fall, give the coffee a swirl.',
    ],
    recommendedSlug: 'baba-budangiri-washed',
  },
  {
    id: 'filter',
    label: 'South Indian filter',
    title: 'Our morning kaapi',
    image: 'cardamom-filter',
    alt: 'Black coffee in a cup beside green leaves',
    steps: [
      'Spoon 18 g of medium-fine coffee into the top of the filter. Level it gently with the pressing disc.',
      'Pour in 180 ml of water at 95°C and put the lid on. Our decoction takes four to five hours to drip through.',
      'Start with two tablespoons of decoction in a tumbler. Add hot milk to taste, then pour back and forth between the tumbler and davara for a frothy top.',
    ],
    recommendedSlug: 'house-blend-no-1',
  },
  {
    id: 'french-press',
    label: 'French press',
    title: 'A small pot of coffee',
    image: 'cafe-window',
    alt: 'A French press on a café table by the window',
    timer: '4:00',
    steps: [
      'Put 18 g of coarsely ground coffee in the press. Heat 300 g of water to 94°C.',
      'Pour in all the water and stir once. Pop the lid on and leave the plunger up for four minutes.',
      'Press down slowly and pour straight away. If you’re saving the second cup for later, pour it into a jug so it doesn’t sit on the grounds.',
    ],
    recommendedSlug: 'araku-valley-natural',
  },
  {
    id: 'cold-brew',
    label: 'Cold brew',
    title: 'Cold brew by the litre',
    image: 'iced-pour',
    alt: 'Iced coffee in a tall glass',
    steps: [
      'Put 75 g of coarsely ground coffee in a large jar. Add a litre of cold filtered water and stir until all the grounds are wet.',
      'Cover the jar and refrigerate for 18 hours. Start at 4 pm and it’ll be ready at 10 the next morning.',
      'Strain through a paper filter and pour over ice. At the café we add tonic water and a strip of orange peel.',
    ],
    recommendedSlug: 'araku-valley-natural',
  },
];

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  initials: string;
  product: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'I have finally stopped buying coffee on autopilot. The subscription-free bag arrives with a roast date, a rest-until date and a recipe that actually works in my kitchen.',
    name: 'Meera K.',
    role: 'Home brewer · Bengaluru',
    initials: 'MK',
    product: 'House Blend No. 1',
  },
  {
    quote:
      'Sunday mornings have a new centre. The filter coffee goes on, the cardamom buns come out of the oven, and nobody looks at their phone for half an hour.',
    name: 'Rohan & Dev',
    role: 'Weekend regulars · Pune',
    initials: 'RD',
    product: 'Cardamom Bun',
  },
  {
    quote:
      'Winter Bloom arrived in the most beautiful packaging I have received all year. I brewed it for friends who “don’t like black coffee” and had to make a second pot.',
    name: 'Riya M.',
    role: 'Graphic designer · Mumbai',
    initials: 'RM',
    product: 'Winter Bloom',
  },
  {
    quote:
      'The brew kit is the first piece of coffee gear I have owned that does not feel like homework. One card, four steps, and a noticeably better cup by the weekend.',
    name: 'Aditi G.',
    role: 'New pour-over convert · Hyderabad',
    initials: 'AG',
    product: 'Slow Morning Brew Kit',
  },
];

export interface GalleryItem {
  name: string;
  alt: string;
  caption: string;
  
  size: 'feature' | 'wide' | 'standard';
}

export const galleryItems: GalleryItem[] = [
  {
    name: 'cafe-tiles',
    alt: 'A barista behind the tiled café counter',
    caption: 'At the counter',
    size: 'wide',
  },
  {
    name: 'lifestyle-flatlay',
    alt: 'Flat lay of a latte, cookie and coffee beans on a wooden board',
    caption: 'The 11 a.m. table',
    size: 'standard',
  },
  {
    name: 'cafe-window',
    alt: 'A window-side café table with a French press and plants',
    caption: 'The window seat',
    size: 'standard',
  },
  {
    name: 'lifestyle-cups',
    alt: 'An overhead view of many coffee cups arranged on a dark table',
    caption: 'Cupping table, Friday morning',
    size: 'wide',
  },
  {
    name: 'lifestyle-steam',
    alt: 'A hand holding a steaming cup of coffee beside a window',
    caption: 'By the window',
    size: 'standard',
  },
  {
    name: 'lifestyle-cafe-crowd',
    alt: 'People gathered at a busy coffee bar counter',
    caption: 'Saturday, all seats taken',
    size: 'feature',
  },
];

export interface TimelineEntry {
  year: string;
  title: string;
  body: string;
}

export const storyTimeline: TimelineEntry[] = [
  {
    year: '2019',
    title: 'A folding table and a borrowed grinder',
    body: 'Sāra began at a Sunday farmers’ market in Bengaluru with two burners, a hand grinder and twelve kilos of coffee from Chikmagalur. We sold out by eleven and spent the afternoon writing down names of everyone who wanted to know where the beans came from.',
  },
  {
    year: '2021',
    title: 'The first roastery',
    body: 'We moved a second-hand 15 kg drum roaster into a converted garage in Ashok Nagar. That’s when we started stamping the roast date on each bag.',
  },
  {
    year: '2022',
    title: 'Our first Araku harvest',
    body: 'Our first forward contract with a smallholder collective in Araku Valley. We have bought the same lot every harvest since, and we taste it together with the growers before it ships.',
  },
  {
    year: '2024',
    title: 'The brew bar opens',
    body: 'We opened the pastry kitchen and put six stools at the counter. You can watch the barista make filter coffee from any of them.',
  },
  {
    year: '2026',
    title: 'Winter Bloom',
    body: 'Three growers in Baba Budangiri fermented coffee cherries with wild rose petals for 72 hours. We packed 240 bags of that first harvest.',
  },
];

export interface SourcingRegion {
  name: string;
  state: string;
  altitude: string;
  process: string;
  notes: string;
  body: string;
}

export const sourcingRegions: SourcingRegion[] = [
  {
    name: 'Baba Budangiri',
    state: 'Karnataka',
    altitude: '1,250–1,450 m',
    process: 'Fully washed',
    notes: 'Jaggery · green apple · cashew',
    body: 'Shade-grown arabica from smallholdings in the Baba Budan hills, where silver oak and pepper vines keep the ripening slow and even.',
  },
  {
    name: 'Kodagu',
    state: 'Karnataka',
    altitude: '1,000–1,200 m',
    process: 'Honey, shade-dried',
    notes: 'Wildflower honey · pecan · apricot',
    body: 'A family farm on the edge of the Kodagu forest. The sweet mucilage stays on the bean through a slow shade-drying, layering honey over a clean cup.',
  },
  {
    name: 'Araku Valley',
    state: 'Andhra Pradesh',
    altitude: '900–1,100 m',
    process: 'Natural, raised beds',
    notes: 'Strawberry · dark cocoa · black cherry',
    body: 'Smallholder plots on forested plateau land. Cherries dry whole for eighteen days, turned by hand, on raised beds.',
  },
  {
    name: 'Wayanad',
    state: 'Kerala',
    altitude: '1,100–1,300 m',
    process: 'Washed peaberry',
    notes: 'Dark plum · bitter chocolate · clove',
    body: 'The uncommon single bean inside the cherry, hand-sorted after milling. Dense, syrupy and built for a strong cup of milk coffee.',
  },
];

export interface ValuePillar {
  icon: 'coins' | 'package' | 'sprout' | 'leaf';
  title: string;
  body: string;
}

export const valuePillars: ValuePillar[] = [
  {
    icon: 'coins',
    title: 'Pay for quality',
    body: 'We pay a premium above the local market rate for cherry that meets our ripeness and moisture standards. We agree on the price before harvest.',
  },
  {
    icon: 'package',
    title: 'How we pack the beans',
    body: 'Bags are kraft with a compostable liner. Orders leave in paper tape and moulded pulp, with no plastic fill or branded tape.',
  },
  {
    icon: 'sprout',
    title: 'Coffee grounds for compost',
    body: 'Spent grounds from the brew bar go to a community garden in Ashok Nagar every Friday. Chaff from roasting goes to a nearby mushroom farm.',
  },
  {
    icon: 'leaf',
    title: 'Roast to order',
    body: 'We plan each roast around the orders we have, so fewer bags sit on the shelf.',
  },
];

export const brandStats = [
  { value: 12, suffix: '', label: 'Partner growers across three southern states' },
  { value: 15, suffix: ' kg', label: 'Maximum batch size on our drum roaster' },
  { value: 48, suffix: ' hrs', label: 'From roast day to courier hand-off' },
  { value: 100, suffix: '%', label: 'Plastic-free packaging on every order' },
];

export const marqueePrinciples = [
  'Single-estate',
  'Small-batch',
  'Roasted to order',
  'Traceable to the lot',
  'Packed plastic-free',
  'Poured without hurry',
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Is Sāra a real coffee shop?',
    answer:
      'Sāra is a fictional café. The products, stories and reviews are examples. You can try checkout without paying or placing a real order.',
  },
  {
    question: 'Where do you deliver, and how long does it take?',
    answer:
      'Our demo covers India. Standard delivery takes 3–5 working days and costs ₹79, or it’s free if you spend ₹999 or more after discounts. Express costs ₹149 and takes 1–2 working days.',
  },
  {
    question: 'When is coffee roasted and dispatched?',
    answer:
      'We roast on Tuesdays and Fridays and pack the beans within 24 hours. Look for the roast date and the suggested opening date on your bag.',
  },
  {
    question: 'Can I return coffee or bakery items?',
    answer:
      'We can’t take back opened bags or baked goods. If we packed the wrong item or it arrived damaged, we’d ask you to let us know within 48 hours.',
  },
  {
    question: 'How should I store my beans?',
    answer:
      'Seal the bag after each brew and keep it in a cool, dark cupboard. For more than three weeks, freeze the beans in small sealed batches. Let each batch thaw before opening.',
  },
  {
    question: 'How do coupons work?',
    answer:
      'Enter one code in your bag. WELCOME15 takes 15% off when you spend ₹500 or more. BREW10 takes 10% off from ₹900.',
  },
  {
    question: 'Can I order brew-bar drinks for delivery?',
    answer:
      'You can add a drink to your demo bag to try the milk and size choices. We don’t deliver drinks.',
  },
  {
    question: 'How does the account and checkout demo work?',
    answer:
      'Use made-up details and a password you don’t use elsewhere. Your profile and order history stay in this browser. Clear the site data to remove them.',
  },
];
