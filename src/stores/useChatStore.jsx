import { create } from "zustand";

// oxlint-disable-next-line no-unused-vars
export const useChatStore = create((set) => ({
  currentChannelId: null,
}));
