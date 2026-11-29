import { createChannel } from "../api/channels.js";
import { queryClient } from "../lib/queryClient.js";
import { useMutation } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.js";

export const useCreateChannelMutation = () => {
  return useMutation({
    mutationFn: createChannel,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.channels,
      });
    },
  });
};
