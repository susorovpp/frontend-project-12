import "./lib/sentry.js";
import ReactDOM from "react-dom/client";
import { io } from "socket.io-client";
import init from "./init.jsx";
import * as Sentry from "@sentry/react";

const app = async () => {
  const root = ReactDOM.createRoot(document.getElementById("root"), {
    onUncaughtError: Sentry.reactErrorHandler(),
    onCaughtError: Sentry.reactErrorHandler(),
    onRecoverableError: Sentry.reactErrorHandler(),
  });

  const socket = io({
    autoConnect: false,
  });

  root.render(await init(socket));
};

app();
