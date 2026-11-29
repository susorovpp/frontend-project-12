import { request } from "./client.js";

export const getMessages = async () => request("/messages");

export const createMessage = async (message) =>
  request("/messages", {
    method: "POST",
    body: message,
  });
