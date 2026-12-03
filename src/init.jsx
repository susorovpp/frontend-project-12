import App from "./App.jsx";
import { setupSocketConnection } from "./socket/connection.js";
import { registerMessageEvents } from "./socket/messageEvents.js";
import { registerChannelEvents } from "./socket/channelEvents.js";

const init = async (socket) => {
  registerChannelEvents(socket);
  registerMessageEvents(socket);
  setupSocketConnection(socket);
  // здесь появятся экземпляр i18n, клиент запросов и хранилища
  return <App />;
};

export default init;
