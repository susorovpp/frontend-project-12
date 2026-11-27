import {create} from "zustand";
import {persist} from "zustand/middleware";

export const useAuthStore = create(
	persist(
		(set) => ({
			token: null,
			login: (token) => set({ token }),
			logout: () => set({ token: null })
		}),
		{
			name: 'app-storage',
		}
	)
);