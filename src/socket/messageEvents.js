import { queryKeys } from "../lib/queryKeys.js";
import { queryClient } from "../lib/queryClient.js";

const handleNewMessage = (message) => {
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
};

export const registerMessageEvents = (socket) => {
  socket.on("newMessage", handleNewMessage);
  return () => socket.off("newMessage", handleNewMessage);
};
