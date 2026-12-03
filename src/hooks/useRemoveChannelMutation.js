import { useMutation } from "@tanstack/react-query";
import { removeChannel } from "../api/channels.js";

export const useRemoveChannelMutation = () => {
  return useMutation({
    mutationFn: removeChannel,
  });
};
