import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { DemoUser, Order } from '@/types/commerce';

interface Profile {
  name: string;
  email: string;
  joinedAt: string;
}

type NewOrder = Omit<Order, 'id' | 'createdAt' | 'status'>;

interface AuthState {
  user: DemoUser | null;
  knownProfiles: Profile[];
  orders: Order[];
  lastOrderId: string | null;
  signIn: (email: string) => void;
  register: (name: string, email: string) => void;
  signOut: () => void;
  updateName: (name: string) => void;
  placeOrder: (input: NewOrder) => Order;
}

function normalizeEmail(email: string) {
  return email.trim().toLowerCase();
}

function nameFromEmail(email: string) {
  const local = email.split('@')[0] ?? 'Guest';
  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function makeOrderId() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const suffix = Math.floor(Math.random() * 36 ** 2)
    .toString(36)
    .toUpperCase()
    .padStart(2, '0');
  return `SR-${stamp}-${suffix}`;
}

/**
 * Demo-only account store. No password is ever stored or sent anywhere and
 * no server-side authentication is implied.
 */
export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      knownProfiles: [],
      orders: [],
      lastOrderId: null,

      signIn: (rawEmail) => {
        const email = normalizeEmail(rawEmail);
        const existing = get().knownProfiles.find((profile) => profile.email === email);
        const profile: Profile =
          existing ?? {
            name: nameFromEmail(email),
            email,
            joinedAt: new Date().toISOString(),
          };
        set({
          user: { name: profile.name, email: profile.email, joinedAt: profile.joinedAt },
          knownProfiles: existing ? get().knownProfiles : [...get().knownProfiles, profile],
        });
      },

      register: (name, rawEmail) => {
        const email = normalizeEmail(rawEmail);
        const cleanName = name.trim();
        const existing = get().knownProfiles.find((profile) => profile.email === email);
        const profile: Profile = existing
          ? { ...existing, name: cleanName }
          : { name: cleanName, email, joinedAt: new Date().toISOString() };
        set({
          user: { name: profile.name, email: profile.email, joinedAt: profile.joinedAt },
          knownProfiles: existing
            ? get().knownProfiles.map((p) => (p.email === email ? profile : p))
            : [...get().knownProfiles, profile],
        });
      },

      signOut: () => set({ user: null }),

      updateName: (name) => {
        const user = get().user;
        if (!user) return;
        const cleanName = name.trim();
        const nextUser = { ...user, name: cleanName };
        set({
          user: nextUser,
          knownProfiles: get().knownProfiles.map((profile) =>
            profile.email === user.email ? { ...profile, name: cleanName } : profile,
          ),
        });
      },

      placeOrder: (input) => {
        const order: Order = {
          ...input,
          id: makeOrderId(),
          createdAt: new Date().toISOString(),
          status: 'Demo order placed',
        };
        set({
          orders: [order, ...get().orders],
          lastOrderId: order.id,
        });
        return order;
      },
    }),
    {
      name: 'sara-account',
      partialize: (state) => ({
        user: state.user,
        knownProfiles: state.knownProfiles,
        orders: state.orders,
        lastOrderId: state.lastOrderId,
      }),
    },
  ),
);
