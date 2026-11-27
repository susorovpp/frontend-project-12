import { useQuery } from "@tanstack/react-query";
import { getMessages } from "../api/messages.js";

export const useMessagesQuery = () => {
  return useQuery({
    queryKey: ["messages"],
    queryFn: getMessages,
  });
};
