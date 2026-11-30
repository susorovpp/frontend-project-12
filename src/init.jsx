import App from "./App.jsx";
import { queryClient } from "./lib/queryClient.js";
import { queryKeys } from "./lib/queryKeys.js";
import { useAuthStore } from "./stores/useAuthStore.js";

const init = async (socket) => {
  // Synchronize data that may have changed while disconnected
  socket.on("connect", () => {
    queryClient.invalidateQueries({
      queryKey: queryKeys.messages,
    });

    queryClient.invalidateQueries({
      queryKey: queryKeys.channels,
    });
  });

  socket.on("newMessage", (message) => {
    queryClient.setQueryData(queryKeys.messages, (oldMessages) => {
      if (!oldMessages) {
        return;
      }

      const hasDuplicate = oldMessages.some((m) => m.id === message.id);

      if (hasDuplicate) {
        return oldMessages;
      }

      return [...oldMessages, message];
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

  // здесь появятся экземпляр i18n, клиент запросов и хранилища
  return <App />;
};

export default init;
