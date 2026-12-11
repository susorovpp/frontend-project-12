import { queryClient } from "../lib/queryClient.js";
import { queryKeys } from "../lib/queryKeys.js";

const handleNewChannel = (channel) => {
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
};

const handleRenameChannel = (channel) => {
  queryClient.setQueryData(queryKeys.channels, (oldChannels) => {
    if (!oldChannels) {
      return;
    }

    return oldChannels.map((oldChannel) => (oldChannel.id === channel.id ? channel : oldChannel));
  });
};

const handleRemoveChannel = ({ id }) => {
  queryClient.setQueryData(queryKeys.channels, (oldChannels) => {
    if (!oldChannels) {
      return;
    }

    return oldChannels.filter((oldChannel) => oldChannel.id !== id);
  });
};

export const registerChannelEvents = (socket) => {
  socket.on("newChannel", handleNewChannel);
  socket.on("renameChannel", handleRenameChannel);
  socket.on("removeChannel", handleRemoveChannel);

  return () => {
    socket.off("newChannel", handleNewChannel);
    socket.off("renameChannel", handleRenameChannel);
    socket.off("removeChannel", handleRemoveChannel);
  };
};
