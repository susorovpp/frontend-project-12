import { queryClient } from "../lib/queryClient.js";
import { useAuthStore } from "../stores/useAuthStore.js";
import { queryKeys } from "../lib/queryKeys.js";

export const setupSocketConnection = (socket) => {
  // Synchronize data that may have changed while disconnected
  socket.on("connect", () => {
    queryClient.invalidateQueries({
      queryKey: queryKeys.messages,
    });

    queryClient.invalidateQueries({
      queryKey: queryKeys.channels,
    });
  });

  const token = useAuthStore.getState().token;

  if (token) {
    socket.connect();
  }

  useAuthStore.subscribe((state, prevState) => {
    const isAuthenticated = Boolean(state.token);
    const wasAuthenticated = Boolean(prevState.token);

    if (!wasAuthenticated && isAuthenticated) {
      socket.connect();
    }

    if (wasAuthenticated && !isAuthenticated) {
      socket.disconnect();
    }
  });
};
