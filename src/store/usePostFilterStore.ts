import {create} from "zustand";

interface PostFilterState {
  search: string;
  setSearch: (search: string) => void;
  resetSearch: () => void;
}

export const usePostFilterStore = create<PostFilterState>()(
  (set) => ({
    search: "",
    setSearch: (search) => set({ search }),
    resetSearch: () => set({ search: "" }),
  }),
);