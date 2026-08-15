"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type SearchState = {
  recent: string[];
  addRecent: (query: string) => void;
  clearRecent: () => void;
};

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      recent: [],
      addRecent: (query) => {
        const value = query.trim();
        if (!value) return;
        const recent = [value, ...get().recent.filter((item) => item !== value)].slice(0, 6);
        set({ recent });
      },
      clearRecent: () => set({ recent: [] }),
    }),
    { name: "zia-search" },
  ),
);
