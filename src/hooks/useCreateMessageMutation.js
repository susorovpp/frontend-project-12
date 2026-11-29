import { queryClient } from "../lib/queryClient.js";
import { useMutation } from "@tanstack/react-query";
import { queryKeys } from "../lib/queryKeys.js";
import { createMessage } from "../api/messages.js";

export const useCreateMessageMutation = () => {
  return useMutation({
    mutationFn: createMessage,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: queryKeys.messages,
      });
    },
  });
};
