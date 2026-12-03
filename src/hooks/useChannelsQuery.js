import { useQuery } from "@tanstack/react-query";
import { getChannels } from "../api/channels.js";
import { queryKeys } from "../lib/queryKeys.js";

export const useChannelsQuery = () => {
  return useQuery({
    queryKey: queryKeys.channels,
    queryFn: getChannels,
    staleTime: Infinity,
  });
};
