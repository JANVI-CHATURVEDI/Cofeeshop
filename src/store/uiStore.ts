import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'light' | 'dark';

interface UIState {
  theme: Theme;
  quickViewProductId: string | null;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  openQuickView: (productId: string) => void;
  closeQuickView: () => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      theme: 'light',
      quickViewProductId: null,
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set({ theme: get().theme === 'dark' ? 'light' : 'dark' }),
      openQuickView: (productId) => set({ quickViewProductId: productId }),
      closeQuickView: () => set({ quickViewProductId: null }),
    }),
    {
      name: 'sara-ui',
      partialize: (state) => ({ theme: state.theme }),
      merge: (persisted, current) => ({ ...current, ...(persisted as Partial<UIState>), quickViewProductId: null }),
    },
  ),
);
