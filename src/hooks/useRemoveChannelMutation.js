import { queryClient } from "../lib/queryClient.js";
import { useMutation } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.js";
import { removeChannel } from "../api/channels.js";

export const useRemoveChannelMutation = () => {
  return useMutation({
    mutationFn: removeChannel,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.channels,
      });
    },
  });
};
