import { create } from "zustand";
import { persist } from "zustand/middleware";
import { queryClient } from "../lib/queryClient.js";

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      username: null,
      login: (token, username) => set({ token, username }),
      logout: () => {
        queryClient.clear();
        set({ token: null, username: null });
      },
    }),
    {
      name: "app-storage",
      merge: (savedSession, currentState) => ({
        ...currentState,
        token: savedSession?.token ?? null,
        username: savedSession?.username ?? null,
      }),
    },
  ),
);
