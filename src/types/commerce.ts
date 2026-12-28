export type CategoryId = 'coffee' | 'brew-bar' | 'bakery' | 'tools';

export type ProductType = 'beans' | 'drink' | 'food' | 'tool';

export type BadgeId = 'bestseller' | 'new' | 'limited';

export interface OptionChoice {
  id: string;
  label: string;
  note?: string;
  priceDelta?: number;
}

export interface OptionGroup {
  id: string;
  label: string;
  type: 'single' | 'multi';
  helper?: string;
  choices: OptionChoice[];
}

export type SelectedOptions = Record<string, string | string[]>;

export interface Review {
  id: string;
  author: string;
  initials: string;
  rating: number;
  date: string;
  title: string;
  body: string;
}

export interface ProductImage {
  name: string;
  alt: string;
}

export interface BrewStep {
  method: string;
  dose: string;
  water: string;
  time: string;
  temp: string;
}

export interface ProductDetailRow {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: CategoryId;
  type: ProductType;
  price: number;
  images: ProductImage[];
  description: string;
  story: string;
  notes?: string[];
  ingredients?: string[];
  allergens?: string[];
  roast?: string;
  origin?: string;
  altitude?: string;
  process?: string;
  badges: BadgeId[];
  inStock: boolean;
  stockMessage?: string;
  rating: number;
  reviews: Review[];
  optionGroups: OptionGroup[];
  details: ProductDetailRow[];
  brewGuide?: BrewStep[];
  pairsWith?: string[];
  featured?: boolean;
  addedAt: string;
}

export interface CartItem {
  key: string;
  productId: string;
  quantity: number;
  options: SelectedOptions;
  unitPrice: number;
}

export interface Coupon {
  code: string;
  label: string;
  percent: number;
  minSubtotal: number;
}

export interface Totals {
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  itemCount: number;
}

export type DeliveryMethodId = 'standard' | 'express';

export interface DeliveryMethod {
  id: DeliveryMethodId;
  name: string;
  description: string;
  price: number;
  eta: string;
}

export interface OrderLine {
  key: string;
  productId: string;
  name: string;
  image: string;
  quantity: number;
  unitPrice: number;
  optionsLabel: string;
}

export interface CustomerDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address1: string;
  address2?: string;
  city: string;
  state: string;
  pincode: string;
  notes?: string;
}

export interface Order {
  id: string;
  createdAt: string;
  lines: OrderLine[];
  customer: CustomerDetails;
  deliveryMethod: DeliveryMethodId;
  deliveryLabel: string;
  couponCode?: string;
  subtotal: number;
  discount: number;
  delivery: number;
  total: number;
  eta: string;
  status: 'Demo order placed';
  isSample?: boolean;
}

export interface JournalSection {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
  quote?: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  category: 'Brewing' | 'Origins' | 'Roasting' | 'Culture';
  excerpt: string;
  image: string;
  imageAlt: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  sections: JournalSection[];
  takeaways?: string[];
}

export interface DemoUser {
  name: string;
  email: string;
  joinedAt: string;
}
