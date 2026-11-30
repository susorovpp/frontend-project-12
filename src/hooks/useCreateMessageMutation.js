import { useMutation } from "@tanstack/react-query";
import { createMessage } from "../api/messages.js";

export const useCreateMessageMutation = () => {
  return useMutation({
    mutationFn: createMessage,
  });
};
