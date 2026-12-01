import { create } from "zustand";

export const useChatStore = create((set) => ({
  currentChannelId: "1",
  setChannelId: (id) => set({ currentChannelId: id }),
  modal: null,
  openModal: ({ type, channelId }) => set({ modal: { type, channelId } }),
  closeModal: () => set({ modal: null }),
}));
