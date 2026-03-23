import { create } from "zustand";

type PageScrollState = {
  scrolled: boolean;
  setScrolled: (scrolled: boolean) => void;
};

export const usePageScrollStore = create<PageScrollState>((set) => ({
  scrolled: false,
  setScrolled: (scrolled: boolean) => {
    set({ scrolled });
  },
}));
