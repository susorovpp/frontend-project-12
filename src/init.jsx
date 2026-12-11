import App from "./App.jsx";
import { queryClient } from "./lib/queryClient.js";
import { useAuthStore } from "./stores/useAuthStore.js";
import { useChatStore } from "./stores/useChatStore.jsx";
import { setupSocketConnection } from "./socket/connection.js";
import { registerMessageEvents } from "./socket/messageEvents.js";
import { registerChannelEvents } from "./socket/channelEvents.js";
import { i18nextInstance } from "./lib/i18n.js";
import resources from "./locales/index.js";
import { initReactI18next } from "react-i18next";
import filter from "leo-profanity";

const defaultLanguage = "ru";
let cleanupSocket;

const init = async (socket) => {
  // Remove the previous auth subscription before hydrating the session.
  cleanupSocket?.();
  cleanupSocket = undefined;

  queryClient.clear();
  useChatStore.setState(useChatStore.getInitialState());
  await useAuthStore.persist?.rehydrate();

  filter.add(filter.getDictionary("ru"));

  await i18nextInstance.use(initReactI18next).init({
    lng: defaultLanguage,
    debug: import.meta.env.DEV,
    resources,
    fallbackLng: defaultLanguage,
    interpolation: {
      escapeValue: false,
    },
  });

  const unregisterChannelEvents = registerChannelEvents(socket);
  const unregisterMessageEvents = registerMessageEvents(socket);
  const disconnectSocket = setupSocketConnection(socket);

  cleanupSocket = () => {
    disconnectSocket();
    unregisterMessageEvents();
    unregisterChannelEvents();
  };

  return <App />;
};

export default init;
