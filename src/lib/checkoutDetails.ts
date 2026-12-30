import { z } from 'zod';

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Delhi NCR',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Other',
] as const;

export const checkoutSchema = z.strictObject({
  email: z.string().trim().max(254).toLowerCase().pipe(z.email('Enter a valid email address, like name@example.com.')),
  phone: z
    .string()
    .max(24).transform(value => value.replace(/[\s-]/g, ''))
    .refine((value) => /^[6-9]\d{9}$/.test(value), 'Enter a valid 10-digit Indian mobile number.'),
  firstName: z.string().trim().min(2, 'Enter your first name (two letters or more).').max(50, 'That name is too long.'),
  lastName: z.string().trim().min(1, 'Enter your last name.').max(50, 'That name is too long.'),
  address1: z.string().trim().min(6, 'Enter your street, building and area.').max(160, 'That address is too long.'),
  address2: z.string().max(160, 'That address is too long.').optional(),
  city: z.string().trim().min(2, 'Enter your city or town.').max(60, 'That city name is too long.'),
  state: z.string().refine(value => INDIAN_STATES.some(state => state === value), 'Choose your state.'),
  pincode: z.string().regex(/^[1-9][0-9]{5}$/, 'Enter a valid 6-digit PIN code.'),
  notes: z.string().max(300, 'Please keep delivery notes under 300 characters.').optional(),
  terms: z.boolean().refine((value) => value === true, 'Please confirm you understand this is a demo order.'),
});

export type CheckoutValues = z.infer<typeof checkoutSchema>;
