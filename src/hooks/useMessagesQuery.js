import { useQuery } from "@tanstack/react-query";
import { getMessages } from "../api/messages.js";
import { queryKeys } from "../lib/queryKeys.js";

export const useMessagesQuery = () => {
  return useQuery({
    queryKey: queryKeys.messages,
    queryFn: getMessages,
    staleTime: Infinity,
  });
};
