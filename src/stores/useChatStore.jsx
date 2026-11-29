import { create } from "zustand";

export const useChatStore = create(() => ({
  currentChannelId: "general",
}));
