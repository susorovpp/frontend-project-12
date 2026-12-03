import { renameChannel } from "../api/channels.js";
import { useMutation } from "@tanstack/react-query";

export const useRenameChannelMutation = () => {
  return useMutation({
    mutationFn: renameChannel,
  });
};
