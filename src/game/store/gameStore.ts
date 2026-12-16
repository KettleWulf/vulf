import { create } from "zustand";

type GameStore = {
  inventory: string[];
  addItems: (items: string[]) => void;
};

export const useGameStore = create<GameStore>()((set) => ({
  inventory: [],

  addItems: (items) =>
    set((state) => ({
      inventory: [...state.inventory, ...items],
    })),
}));
