import App from "./App.jsx";
import { setupSocketConnection } from "./socket/connection.js";
import { registerMessageEvents } from "./socket/messageEvents.js";
import { registerChannelEvents } from "./socket/channelEvents.js";
import i18next from "i18next";
import resources from "./locales/index.js";
import { initReactI18next } from "react-i18next";

const defaultLanguage = "ru";

const init = async (socket) => {
  registerChannelEvents(socket);
  registerMessageEvents(socket);
  setupSocketConnection(socket);

  const i18nextInstance = i18next.createInstance();

  await i18nextInstance.use(initReactI18next).init({
    lng: defaultLanguage,
    debug: import.meta.env.DEV,
    resources,
    fallbackLng: defaultLanguage,
    interpolation: {
      escapeValue: false,
    },
  });

  return <App />;
};

export default init;
