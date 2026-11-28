import { create } from "zustand";
import { persist } from "zustand/middleware";
import { queryClient } from "../lib/queryClient.js";

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      login: (token) => set({ token }),
      logout: () => {
        queryClient.clear();
        set({ token: null });
      },
    }),
    {
      name: "app-storage",
    },
  ),
);
