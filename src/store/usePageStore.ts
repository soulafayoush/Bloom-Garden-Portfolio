import { create } from "zustand";
import type { PageName } from "@/types";

interface PageState {
  currentPage: PageName;
  previousPage: PageName | null;
  selectedItemId: string | null;
  setCurrentPage: (page: PageName) => void;
  setSelectedItemId: (id: string | null) => void;
}

export const usePageStore = create<PageState>((set) => ({
  currentPage: "home",
  previousPage: null,
  selectedItemId: null,

  setCurrentPage: (page: PageName) => {
    set((state) => ({
      previousPage: state.currentPage,
      currentPage: page,
    }));
  },

  setSelectedItemId: (id: string | null) => {
    set({ selectedItemId: id });
  },
}));
