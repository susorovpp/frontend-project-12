import { useQuery } from "@tanstack/react-query";
import { getChannels } from "../api/channels.js";

export const useChannelsQuery = () => {
  return useQuery({
    queryKey: ["channels"],
    queryFn: getChannels,
  });
};
