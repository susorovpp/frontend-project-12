import { queryClient } from "../lib/queryClient.js";
import { useAuthStore } from "../stores/useAuthStore.js";
import { queryKeys } from "../lib/queryKeys.js";

// Synchronize data that may have changed while disconnected
const synchronize = () => {
  queryClient.invalidateQueries({
    queryKey: queryKeys.messages,
  });

  queryClient.invalidateQueries({
    queryKey: queryKeys.channels,
  });
};

export const setupSocketConnection = (socket) => {
  socket.on("connect", synchronize);

  const token = useAuthStore.getState().token;

  if (token) {
    socket.connect();
  }

  const unsubscribe = useAuthStore.subscribe((state, prevState) => {
    const isAuthenticated = Boolean(state.token);
    const wasAuthenticated = Boolean(prevState.token);

    if (!wasAuthenticated && isAuthenticated) {
      socket.connect();
    }

    if (wasAuthenticated && !isAuthenticated) {
      socket.disconnect();
    }
  });

  return () => {
    unsubscribe();
    socket.off("connect", synchronize);
    socket.disconnect();
  };
};
