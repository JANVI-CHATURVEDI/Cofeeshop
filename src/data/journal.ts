import type { JournalArticle } from '@/types/commerce';

export const journalArticles: JournalArticle[] = [
  {
    slug: 'the-quiet-science-of-a-four-minute-pour',
    title: 'The quiet science of a four-minute pour',
    category: 'Brewing',
    excerpt:
      'A good pour-over is less about fancy equipment and more about attention. Here is how we think about water, grind and time at the brew bar.',
    image: 'pour-over-ritual',
    imageAlt: 'A glass pour-over brewer being filled from a gooseneck kettle',
    date: '2026-12-18',
    readTime: '6 min read',
    author: 'The Roastery Desk',
    authorRole: 'Brewing notes from the Sāra bar',
    featured: true,
    sections: [
      {
        paragraphs: [
          'There is a moment, about forty seconds into a pour-over, when the bed of coffee rises and settles like a small dark tide. If you have ground evenly and poured gently, the whole thing looks almost still. That stillness is the point. Most home brews go wrong because we try to help too much.',
          'At the bar we use a simple recipe: 15 grams of coffee, 250 grams of water at 92°C, and a total brew time somewhere between two and a half and three minutes. The numbers are a starting line, not a rule. What matters is that you repeat them long enough to notice what changes when you change one thing.',
        ],
      },
      {
        heading: 'Start with the grind',
        paragraphs: [
          'If your coffee tastes sharp and thin, the water is running through too quickly. Grind finer. If it tastes bitter and hollow, the water is sitting too long. Grind coarser. Make one adjustment at a time, and make it small — a couple of clicks on a hand grinder is usually enough.',
          'A medium-fine grind for pour-over should feel a little softer than table salt, with some powder in the mix. Freshly ground coffee smells sweet and grassy; pre-ground coffee from a supermarket mostly smells like cardboard. That difference will show up in the cup.',
        ],
      },
      {
        heading: 'Pour less than you think',
        paragraphs: [
          'Begin with a bloom: just enough water to wet the grounds, roughly twice the weight of the coffee. Wait thirty to forty-five seconds while trapped carbon dioxide escapes. The bed will puff and settle. Then pour in slow, steady circles, keeping the water level half a centimetre above the coffee.',
          'Do not let the bed go dry between pours, and do not keep topping it up to the brim. A gentle rhythm — pour, pause, pour, pause — gives the water time to move through the coffee evenly. The whole pour should feel unhurried, which is a polite way of saying it should feel like four minutes of doing nothing else.',
        ],
        quote: 'A recipe is not there to make every cup identical. It is there to give you a place to stand while you pay attention.',
      },
      {
        heading: 'Taste, then adjust',
        paragraphs: [
          'Let the cup cool for a minute before you judge it. Hot coffee hides sweetness. As it cools, a washed lot like Baba Budangiri should show jaggery and green apple; a natural like Araku Valley should lean towards strawberry and cocoa.',
          'If you want a little more brightness, try a slightly coarser grind and a faster finish. If you want more sweetness and body, go finer and extend the brew by fifteen seconds. Write down what you changed. Two or three brews will teach you more than a dozen recipes read in a hurry.',
        ],
      },
    ],
    takeaways: [
      '15 g coffee to 250 g water is a dependable starting ratio.',
      'Bloom with twice the coffee weight in water for 30–45 seconds.',
      'Change one variable at a time: grind, temperature, then time.',
      'Let the cup cool before deciding whether it needs adjusting.',
    ],
  },
  {
    slug: 'why-we-wait-the-case-for-resting-coffee',
    title: 'Why we wait: the case for resting coffee',
    category: 'Roasting',
    excerpt:
      'Freshly roasted is not the same as at its best. Carbon dioxide, time and patience change a cup more than most of us expect.',
    image: 'roaster-cooling',
    imageAlt: 'Freshly roasted coffee beans turning in the cooling tray of a roaster',
    date: '2026-12-09',
    readTime: '5 min read',
    author: 'Ananya Rao',
    authorRole: 'Head roaster, Sāra (fictional profile)',
    sections: [
      {
        paragraphs: [
          'The first bag of a new roast is always exciting, and often a little disappointing. The coffee smells wonderful and tastes crowded — sharp at the front, flat at the finish, with a fizz that hangs around the edges. This is carbon dioxide leaving the bean, and it is doing much more to your cup than simply adding bubbles.',
          'Inside a roasted bean, CO₂ is trapped under pressure. For the first day or two after roasting, it escapes quickly. In a brew, that gas pushes water away from the grounds, so extraction becomes uneven: some parts over-extract while others barely get wet. A rest lets the bean settle.',
        ],
      },
      {
        heading: 'Different coffees need different rests',
        paragraphs: [
          'A light, dense washed coffee usually needs seven to ten days to open up properly. Naturals and anaerobics can be ready a little sooner, but they can also turn muted if left too long. Darker roasts are more porous and release gas quickly; they are often at their best between four and seven days.',
          'We print a "rest until" date on every bag rather than asking you to remember the roast date. It is a suggestion from the cupping table, not a deadline. If you open a bag early, leave it half-open overnight and brew a cup the next morning; you will often taste the difference already.',
        ],
      },
      {
        heading: 'How to store it without fuss',
        paragraphs: [
          'Keep coffee whole bean, in an airtight bag or jar, away from light and heat. A cupboard beside the stove is the worst place in the kitchen. The fridge is not much better, because condensation meets the beans every time you open the door.',
          'We like the freezer for long breaks, but only if the coffee goes in sealed and comes out once. Thaw it fully before opening, and do not put it back. For everyday bags, the simplest habit wins: close the bag, squeeze out the air, and keep it somewhere you will remember to enjoy it.',
        ],
        quote: 'Roasting is twenty minutes of decisions. Resting is the bean making a few decisions of its own.',
      },
      {
        heading: 'The impatient cup',
        paragraphs: [
          'If you cannot wait, bloom the coffee for a full minute rather than thirty seconds and use water ten degrees hotter than usual. You will lose some perfume and gain some evenness. It is a worthy trade on a Tuesday morning.',
          'But if you can wait a week, do. The difference between a coffee on day one and the same coffee on day eight is the difference between hearing a song through a wall and sitting in the room.',
        ],
      },
    ],
    takeaways: [
      'Rest light roasts 7–10 days and darker roasts 4–7 days after roasting.',
      'Store whole bean, airtight, away from heat and light.',
      'Freeze only what you will use once, sealed and thawed fully.',
    ],
  },
  {
    slug: 'a-week-in-araku-picking-cherries-before-sunrise',
    title: 'A week in Araku: picking cherries before sunrise',
    category: 'Origins',
    excerpt:
      'On the high plateaus of Andhra Pradesh, smallholder families are growing a coffee that tastes like nowhere else in India.',
    image: 'origin-cherries',
    imageAlt: 'A hand picking ripe red coffee cherries from a coffee plant',
    date: '2026-11-24',
    readTime: '7 min read',
    author: 'Kabir Menon',
    authorRole: 'Green coffee & sourcing (fictional profile)',
    sections: [
      {
        paragraphs: [
          'The road to Araku climbs through dry paddy fields and then, quite suddenly, turns green. By the time the jeep reaches the first coffee plot, the air has cooled and the light has that thin, early quality that makes everything look newly painted. It is not yet six in the morning, and baskets are already moving between the trees.',
          'Araku Valley is not one farm. It is a patchwork of smallholdings, most of them an acre or two, tended by families who also grow pepper, jackfruit and millet. Coffee is a cash crop, but it is also part of the forest here. Shade trees are not an afterthought; they are the architecture.',
        ],
      },
      {
        heading: 'Picking is a form of editing',
        paragraphs: [
          'The pickers move through the rows twice, sometimes three times, taking only cherries that are fully red. Under-ripe fruit would add vegetal notes to the cup; over-ripe fruit would push it towards vinegar. The difference between a good natural and a muddy one is often just this: how patiently the selection is made.',
          'At the collection point, cherries are weighed, floated in water and spread on raised beds under mosquito netting. For the next eighteen days the beds are turned by hand every few hours. The fruit shrinks from bright red to deep burgundy to something almost black, and the whole yard begins to smell of strawberries and rum.',
        ],
      },
      {
        heading: 'Why the hills matter',
        paragraphs: [
          'Altitude slows ripening. Cool nights and warm days let the cherry develop sugar without losing acidity. At around a thousand metres, Araku sits lower than Chikmagalur’s best lots, but the diurnal swing here is wide, and the forest shade keeps the ripening even.',
          'The result in the cup is a natural that behaves more like a washed coffee than you might expect: clear strawberry, a dry cocoa finish, and enough acidity to keep it from feeling syrupy. It is the lot we go back to whenever we want to show someone what Indian coffee can do.',
        ],
        quote: 'A natural is not made by the weather. It is made by someone turning the cherries at two in the afternoon when nobody is watching.',
      },
      {
        heading: 'What we pay for, and why',
        paragraphs: [
          'We buy this lot directly from a smallholder collective, paying a premium above the local market rate for cherry that meets our ripeness and moisture standards. It is not charity and it is not a marketing story. Better cherry costs more to produce, and it makes a better cup. Both things are true at once.',
          'The harder work is consistency: helping the collective taste its own coffee, calibrating drying beds, and agreeing on a moisture target before the bags leave the valley. The reward arrives months later, in a cup that tastes unmistakably of where it was grown.',
        ],
      },
    ],
    takeaways: [
      'Araku Valley naturals are dried whole on raised beds for around 18 days.',
      'Ripeness selection is the single biggest lever on natural-process clarity.',
      'The lot delivers strawberry and dark cocoa with a dry, clean finish.',
    ],
  },
  {
    slug: 'monsoon-mould-and-the-art-of-controlled-fading',
    title: 'Monsoon, mould and the art of controlled fading',
    category: 'Roasting',
    excerpt:
      'Monsooned Malabar was once an accident of sea travel. Today it is a deliberate, patient process — and a masterclass in how climate shapes flavour.',
    image: 'origin-sack',
    imageAlt: 'A burlap sack marked COFFEE with green coffee beans visible inside',
    date: '2026-11-05',
    readTime: '5 min read',
    author: 'The Roastery Desk',
    authorRole: 'Roasting notes from the Sāra team',
    sections: [
      {
        paragraphs: [
          'The story usually told about monsooned coffee is a shipping tale. In the days of sailing ships, raw coffee beans from India spent months in the hold on the way to Europe, swelling in the humid sea air. By the time they arrived, they had lost their acidity and gained a pale, straw-coloured look and a heavy, almost woody sweetness. The market liked it. When steamships cut the journey short, someone had to recreate the journey on land.',
          'Today, monsooned coffee is made in open-sided warehouses along India’s west coast. Bags of green beans are spread out in the path of the June rains, raked by hand, and exposed to humid monsoon winds for weeks. The beans swell, soften and fade from blue-green to pale gold.',
        ],
      },
      {
        heading: 'What the monsoon does to a bean',
        paragraphs: [
          'Moisture rises, density drops, and the bright malic and citric acids that define a washed highland coffee mellow into something rounder. In the cup, you lose the sparkle and gain body: tobacco, dark chocolate, damp earth, a faint sweetness like dried fruit. It is not a coffee for people who want fireworks. It is a coffee for people who like a fireplace.',
          'Because the beans are low in acidity and porous, they roast quickly and darken unevenly if you are not careful. We use a gentler charge temperature and a longer development phase, pulling the roast just as the first crack finishes so the cup stays sweet rather than ashy.',
        ],
      },
      {
        heading: 'The mould question',
        paragraphs: [
          'Letting coffee sit in warm, humid air sounds like a recipe for spoilage, and it can be. Good monsooning is tightly managed: beans are turned regularly, moisture is monitored, and damaged or mouldy beans are removed. The goal is controlled absorption of humidity, not fermentation.',
          'We taste every lot before it enters the roaster and again after resting. If there is any mustiness — a smell like a forgotten basement — the lot goes back. Earthy is good; mouldy is not. The line between the two is sharper than the romance of the process suggests.',
        ],
        quote: 'Monsooning does not add a flavour to coffee. It quietly takes some away and leaves something warmer in its place.',
      },
      {
        heading: 'How to brew it',
        paragraphs: [
          'Monsooned coffee is forgiving and generous. A South Indian filter, a moka pot or a French press all work beautifully; espresso needs a finer grind and a shorter ratio to stop the cup becoming muddy. Add milk if you like — it was practically built for it — but try it black first, with a piece of dark chocolate on the side.',
        ],
      },
    ],
    takeaways: [
      'Monsooning is a controlled humidity process, not fermentation.',
      'Expect low acidity, heavy body and notes of cocoa, tobacco and dried fruit.',
      'Brew with immersion methods or a South Indian filter for the roundest cup.',
    ],
  },
  {
    slug: 'filter-coffee-is-not-a-trend',
    title: 'Filter coffee is not a trend',
    category: 'Culture',
    excerpt:
      'Before cold foam and single-origin espresso, there was a steel tumbler, a brass filter and a household ritual that never needed rebranding.',
    image: 'cardamom-filter',
    imageAlt: 'A cup of South Indian filter coffee on a saucer with green leaves beside it',
    date: '2026-10-21',
    readTime: '6 min read',
    author: 'Shalini Raghavan',
    authorRole: 'Food writer & guest contributor (fictional profile)',
    sections: [
      {
        paragraphs: [
          'In the house where I grew up, the filter coffee routine began the night before. My mother would measure coffee powder into the upper drum of the brass filter, press it lightly with the disc, and pour hot water in a slow circle. By morning there was a thick, dark decoction waiting underneath, strong enough to wake the household with its smell alone.',
          'The morning performance was just as precise. Decoction into a steel tumbler, hot milk from a pan, sugar by eye, then the long pour from tumbler to davara and back until the coffee frothed. My grandfather insisted on at least five pours. Anything less, he said, was not coffee; it was an apology.',
        ],
      },
      {
        heading: 'A ritual built on constraints',
        paragraphs: [
          'Filter coffee as we know it took shape in the early twentieth century, when the Indian Coffee Cess Committee and later the Coffee Board popularised a household filter to make Indian-grown coffee more approachable. Chicory was often blended in — partly for body, partly for economy — and the resulting cup became the taste of middle-class South Indian mornings.',
          'What strikes me now is how sophisticated the method is for something treated as ordinary. It is a gravity-fed percolation tower with a paper-free metal filter, followed by a hand-held aeration technique that predates the word "foam" by decades. The tumbler and davara are not nostalgia; they are tools, designed to cool the coffee slightly and build a head on it.',
        ],
        quote: 'Specialty coffee did not invent the idea of paying attention to a cup. It just gave the rest of us a new vocabulary for it.',
      },
      {
        heading: 'What the third wave can learn',
        paragraphs: [
          'When cafés began putting filter coffee on menus alongside pour-overs, some of it felt like a costume: a brass filter as decoration, a shot of decoction added to milk and charged like a cocktail. The best versions I have had do something simpler. They treat the decoction as a coffee, with a roast and a grind chosen for it, and they treat the milk as an ingredient rather than a filler.',
          'That is what I look for now: coffee that is strong enough to stand up to milk, cardamom added with restraint, sweetness that does not coat the tongue. A tumbler that has been cooled in the fridge. And someone behind the counter who knows why the fifth pour matters, even if they only do three.',
        ],
      },
      {
        heading: 'Keep the ritual, lose the gatekeeping',
        paragraphs: [
          'There is no rule that filter coffee must be cheap or that it belongs only to a certain kind of household. It is a technique, and like any technique it rewards care. Make it with a coffee you love. Grind it fresh. Let the decoction take its time.',
          'And if you take it iced, in a tall glass, with oat milk on a hot afternoon — my grandfather would have opinions, but he would also have finished the glass.',
        ],
      },
    ],
    takeaways: [
      'A South Indian filter is a gravity percolator — the decoction is the espresso of the method.',
      'Use a coffee built for milk and let the decoction drip slowly for 4–5 hours.',
      'Cardamom and jaggery should lift the cup, not mask it.',
    ],
  },
  {
    slug: 'the-iced-coffee-that-earns-its-place',
    title: 'The iced coffee that earns its place',
    category: 'Brewing',
    excerpt:
      'Cold brew is forgiving, but great cold coffee still needs good beans, clean water and a little patience. A short guide to our favourite warm-weather pour.',
    image: 'cold-brew-tonic',
    imageAlt: 'A tall glass of layered iced coffee on a wooden table',
    date: '2026-10-06',
    readTime: '5 min read',
    author: 'The Roastery Desk',
    authorRole: 'Brewing notes from the Sāra bar',
    sections: [
      {
        paragraphs: [
          'Somewhere along the way, iced coffee became a way to hide average beans under milk, sugar and ice. We would like to make the case for the opposite: cold water is a gentle, patient solvent, and it can pull a remarkable amount of sweetness and fruit from a good coffee if you give it time.',
          'At the bar we use two approaches. For cold brew, coarsely ground coffee steeps in filtered water in the fridge for eighteen hours, then drains through a paper filter. For iced filter coffee, we brew hot and concentrate the recipe over ice, so the cup is bright and immediate rather than heavy.',
        ],
      },
      {
        heading: 'The cold brew starting point',
        paragraphs: [
          'Use 75 grams of coffee to one litre of filtered water, coarsely ground — about the texture of breadcrumbs. Stir gently so every ground is wet, cover, and leave it in the fridge for eighteen hours. Strain through a fine cloth or paper filter. Do not squeeze the grounds; let gravity do the work.',
          'The concentrate will keep for four to five days in the fridge. We like it over ice with a splash of tonic and a strip of orange peel, or with oat milk and a little jaggery syrup. If it tastes weak, use less water next time rather than steeping longer; long steeps pull out bitterness without adding much sweetness.',
        ],
      },
      {
        heading: 'When hot is better',
        paragraphs: [
          'For fruit-forward naturals like Araku Valley, an iced pour-over gives you more lift and clarity than cold brew. Brew 20 grams of coffee with 180 grams of hot water directly onto 200 grams of ice, using a slightly finer grind than usual. The ice chills the coffee immediately and locks in the floral top notes.',
          'This is also the method to reach for if you want to taste the difference between two lots side by side. Cold brew smooths everything out; iced filter keeps the edges.',
        ],
        quote: 'Ice is an ingredient. Treat it like one: use plenty of it, and make it clean-tasting.',
      },
      {
        heading: 'A note on sweetness',
        paragraphs: [
          'You should not need much. A little wildflower honey or jaggery syrup rounds the bitterness of tonic and lifts the fruit. Add it to the cold brew before pouring, not after, so it dissolves evenly. Then taste again before you add more.',
        ],
      },
    ],
    takeaways: [
      'Cold brew ratio: 75 g coffee to 1 litre water, 18 hours in the fridge.',
      'Brew iced filter coffee hot directly over ice to keep bright aromatics.',
      'Sweeten the cold brew before pouring, and taste as you go.',
    ],
  },
  {
    slug: 'a-table-for-one-a-seat-for-everyone',
    title: 'A table for one, a seat for everyone',
    category: 'Culture',
    excerpt:
      'What a neighbourhood coffee bar owes its regulars: not a lifestyle, just a good cup and a place to pause.',
    image: 'cafe-window',
    imageAlt: 'A small café table beside a window with a coffee pot and plants',
    date: '2026-09-17',
    readTime: '4 min read',
    author: 'The Roastery Desk',
    authorRole: 'Notes from the Sāra team',
    sections: [
      {
        paragraphs: [
          'The best thing about running a coffee bar is how quickly it stops being yours. The corner table by the window belongs to the woman who reads the newspaper there every Wednesday. The stool at the end of the counter belongs to the two retired teachers who argue about politics and split a cardamom bun. We just make the coffee.',
          'When we planned the space on Church Street, we had a long list of things we wanted it to say. Quiet, warm, considered. What we learned in the first six months is that a room says very little on its own. It is the people who keep coming back who decide what it means.',
        ],
      },
      {
        heading: 'Designing for lingering, not scrolling',
        paragraphs: [
          'We made a few decisions early that we have not regretted. The tables are small but not cramped, so one person can sit at one without feeling like they are taking up space meant for two. There are electrical sockets, but not at every seat. The music is quiet enough to read by. Nobody is asked to move on after an hour.',
          'The bar is low enough to watch the pour-over from a stool. We like that. Coffee is a craft, but it is not a secret. Seeing water bloom a bed of grounds or milk fold into an espresso takes some of the mystery out of it and puts something better in its place: familiarity.',
        ],
      },
      {
        quote: 'A café is not a third place because of its furniture. It is a third place because nobody asks you to justify being there.',
      },
      {
        heading: 'The regulars’ menu',
        paragraphs: [
          'Most of what we serve now began as a request. The Cardamom Filter Coffee was a regular asking whether we could make something like the coffee at her grandmother’s house. The Jaggery Cappuccino started because a customer wanted a cappuccino that did not taste like dessert. The Cold Brew Tonic was a barista’s experiment that refused to leave the menu.',
          'That is the part of the job I did not expect to love. A menu is not a manifesto. It is a record of conversations. If you come in often enough, you will see your own suggestions on the board eventually.',
        ],
      },
    ],
    takeaways: [
      'A neighbourhood café is shaped by its regulars more than its interiors.',
      'The best menu additions usually start as a request or a conversation.',
    ],
  },
];

export const journalBySlug = (slug: string) => journalArticles.find((article) => article.slug === slug);
export const JOURNAL_CATEGORIES = ['All', 'Brewing', 'Origins', 'Roasting', 'Culture'] as const;
