import { queryClient } from "../lib/queryClient.js";
import { queryKeys } from "../lib/queryKeys.js";

export const registerChannelEvents = (socket) => {
  socket.on("newChannel", (channel) => {
    queryClient.setQueryData(queryKeys.channels, (oldChannels) => {
      if (!oldChannels) {
        return;
      }

      const hasDuplicate = oldChannels.some((c) => c.id === channel.id);

      if (hasDuplicate) {
        return oldChannels;
      }

      return [...oldChannels, channel];
    });
  });

  socket.on("renameChannel", (channel) => {
    queryClient.setQueryData(queryKeys.channels, (oldChannels) => {
      if (!oldChannels) {
        return;
      }

      return oldChannels.map((oldChannel) => (oldChannel.id === channel.id ? channel : oldChannel));
    });
  });

  socket.on("removeChannel", ({ id }) => {
    queryClient.setQueryData(queryKeys.channels, (oldChannels) => {
      if (!oldChannels) {
        return;
      }

      return oldChannels.filter((oldChannel) => oldChannel.id !== id);
    });
  });
};
