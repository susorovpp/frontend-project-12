import { queryKeys } from "../lib/queryKeys.js";
import { queryClient } from "../lib/queryClient.js";

export const registerMessageEvents = (socket) => {
  socket.on("newMessage", (message) => {
    queryClient.setQueryData(queryKeys.messages, (oldMessages) => {
      if (!oldMessages) {
        return;
      }

      const hasDuplicate = oldMessages.some((m) => m.id === message.id);

      if (hasDuplicate) {
        return oldMessages;
      }

      return [...oldMessages, message];
    });
  });
};
