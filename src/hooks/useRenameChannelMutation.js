import { renameChannel } from "../api/channels.js";
import { queryClient } from "../lib/queryClient.js";
import { useMutation } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.js";

export const useRenameChannelMutation = () => {
  return useMutation({
    mutationFn: renameChannel,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.channels,
      });
    },
  });
};
