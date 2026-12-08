import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { isNetworkError, showLoadDataError, showNetworkError } from "./notifications.js";

export const queryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => {
      if (isNetworkError(error)) {
        showNetworkError();
        return;
      }

      showLoadDataError();
    },
  }),
  mutationCache: new MutationCache({
    onError: (error) => {
      if (isNetworkError(error)) {
        showNetworkError();
      }
    },
  }),
});
