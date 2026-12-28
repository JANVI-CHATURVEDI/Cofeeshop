export interface BrewMethod {
  id: string;
  label: string;
  shortLabel: string;
  tagline: string;
  ratio: string;
  coffee: string;
  water: string;
  time: string;
  temp: string;
  grind: string;
  steps: string[];
  recommendedSlug: string;
  recommendedLabel: string;
}

export const brewMethods: BrewMethod[] = [
  {
    id: 'pour-over',
    label: 'Pour-over',
    shortLabel: 'Pour-over',
    tagline: 'Clean, bright and quietly demanding.',
    ratio: '1 : 16.7',
    coffee: '15 g',
    water: '250 g',
    time: '2:45',
    temp: '92°C',
    grind: 'Medium-fine',
    steps: [
      'Bloom with 30 g of water and wait 40 seconds.',
      'Pour in slow circles to 150 g, pause, then finish to 250 g.',
      'Swirl the server and let the cup cool for a minute.',
    ],
    recommendedSlug: 'baba-budangiri-washed',
    recommendedLabel: 'Baba Budangiri Washed',
  },
  {
    id: 'filter',
    label: 'South Indian filter',
    shortLabel: 'Filter',
    tagline: 'Strong decoction, hot milk, no hurry.',
    ratio: '1 : 10',
    coffee: '18 g',
    water: '180 ml',
    time: '4–5 hrs drip',
    temp: '95°C',
    grind: 'Fine-medium',
    steps: [
      'Press the coffee lightly into the filter drum and pour hot water in a slow circle.',
      'Let the decoction drip for four to five hours — overnight is easiest.',
      'Cut two tablespoons of decoction with hot milk and pour between tumbler and davara.',
    ],
    recommendedSlug: 'house-blend-no-1',
    recommendedLabel: 'House Blend No. 1',
  },
  {
    id: 'french-press',
    label: 'French press',
    shortLabel: 'French press',
    tagline: 'Full-bodied, forgiving, deeply fruity.',
    ratio: '1 : 16.7',
    coffee: '18 g',
    water: '300 g',
    time: '4:00',
    temp: '94°C',
    grind: 'Coarse',
    steps: [
      'Add coffee, pour all the water, and stir once gently.',
      'Place the lid on with the plunger raised and wait four minutes.',
      'Press slowly. Pour immediately so the coffee stops extracting.',
    ],
    recommendedSlug: 'araku-valley-natural',
    recommendedLabel: 'Araku Valley Natural',
  },
  {
    id: 'cold-brew',
    label: 'Cold brew',
    shortLabel: 'Cold brew',
    tagline: 'A slow steep for warm afternoons.',
    ratio: '1 : 13.3',
    coffee: '75 g',
    water: '1 litre',
    time: '18 hrs',
    temp: 'Fridge cold',
    grind: 'Coarse',
    steps: [
      'Stir coffee into cold filtered water until every ground is wet.',
      'Cover and steep in the fridge for eighteen hours.',
      'Strain through a paper filter without squeezing. Keeps for five days.',
    ],
    recommendedSlug: 'araku-valley-natural',
    recommendedLabel: 'Araku Valley Natural',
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
    name: 'lifestyle-flare',
    alt: 'A person holding a coffee cup in warm afternoon sunlight',
    caption: 'Golden hour, Church Street',
    size: 'feature',
  },
  {
    name: 'community-cheers',
    alt: 'Three friends bringing their coffee cups together over a table',
    caption: 'Three cups, one table',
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
    caption: 'Steam before the first sip',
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
    body: 'A second-hand 15 kg drum roaster found a home in a converted garage off Church Street. We started stamping the roast date on every bag, because freshness is a fact, not a slogan.',
  },
  {
    year: '2022',
    title: 'Direct from the hills',
    body: 'Our first forward contract with a smallholder collective in Araku Valley. We have bought the same lot every harvest since, and we taste it together with the growers before it ships.',
  },
  {
    year: '2024',
    title: 'The brew bar opens',
    body: 'Six seats, a brass filter, a pastry kitchen and one house rule: nobody gets rushed. The bar became the place where our coffee gets explained, questioned and occasionally improved by regulars.',
  },
  {
    year: '2026',
    title: 'Winter Bloom',
    body: 'Our first anaerobic natural lot: 240 numbered bags, fermented with wild rose petals for 72 hours. It is the most ambitious thing we have put our name on — and the quickest to sell out.',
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
    body: 'Smallholder plots on forested plateau land. Cherries dry whole for eighteen days, turned by hand, until the fruit settles into something vivid and dry.',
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
    body: 'We pay a premium above the local market rate for cherry that meets our ripeness and moisture standards — and we agree on it before harvest, not after.',
  },
  {
    icon: 'package',
    title: 'Plastic-free by default',
    body: 'Bags are kraft with a compostable liner. Orders leave in paper tape and moulded pulp, with no plastic fill or branded tape.',
  },
  {
    icon: 'sprout',
    title: 'Waste becomes soil',
    body: 'Spent grounds from the brew bar go to a community garden in Ashok Nagar every Friday. Chaff from roasting goes to a nearby mushroom farm.',
  },
  {
    icon: 'leaf',
    title: 'Less, better',
    body: 'We buy fewer lots and know each one by name. Roasting to order means less inventory, less waste and a fresher cup in your kitchen.',
  },
];

export const brandStats = [
  { value: 12, suffix: '', label: 'Partner growers across four southern states' },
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
      'No. Sāra Coffee Roasters is a fictional brand designed and built as a portfolio project. Products, prices, reviews, journal articles, team profiles and business claims on this site are sample content. No real orders are fulfilled and no payments are taken.',
  },
  {
    question: 'Where do you deliver, and how long does it take?',
    answer:
      'In this demonstration, delivery is calculated across India. Standard delivery takes 3–5 working days and costs ₹79, or is complimentary on orders of ₹999 and above after discounts. Express delivery takes 1–2 working days and costs ₹149. All delivery promises are sample content.',
  },
  {
    question: 'When is coffee roasted and dispatched?',
    answer:
      'Our sample roast schedule is every Tuesday and Friday. Coffee is packed within 24 hours of roasting and handed to the courier by the next working day. Every bag carries a roast date and a suggested rest-until date.',
  },
  {
    question: 'Can I return coffee or bakery items?',
    answer:
      'Because coffee and food are perishable, opened bags and bakery items cannot be returned. If something arrives damaged or incorrect, contact hello@saracoffee.example within 48 hours and we will make it right. This is a demonstration policy and no real returns can be processed.',
  },
  {
    question: 'How should I store my beans?',
    answer:
      'Keep them whole bean, sealed, away from light and heat. For bags you will not finish within three weeks, freeze them sealed and thaw fully before opening. Avoid the fridge, where condensation meets the beans every time the door opens.',
  },
  {
    question: 'How do coupons work?',
    answer:
      'Join the newsletter to reveal WELCOME15 for 15% off orders over ₹500, or use BREW10 for 10% off orders over ₹900. Enter a code in the bag or at checkout. Coupons apply to the merchandise subtotal and are stored only in your browser.',
  },
  {
    question: 'Can I order brew-bar drinks for delivery?',
    answer:
      'The Brew Bar menu is a sample menu for our Church Street bar. In this demo, drinks can be added to the same bag as beans, bakery and tools so you can experience product customisation and checkout end to end.',
  },
  {
    question: 'How does the account and checkout demo work?',
    answer:
      'Everything runs in your browser using local storage. Signing in creates a local demo session without contacting a server; use any email and a password you do not reuse anywhere else. Placing an order records it only on this device and clears the bag. Nothing is sent, charged or shipped.',
  },
];
