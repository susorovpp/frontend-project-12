import { createChannel } from "../api/channels.js";
import { useMutation } from "@tanstack/react-query";

export const useCreateChannelMutation = () => {
  return useMutation({
    mutationFn: createChannel,
  });
};
