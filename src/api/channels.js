import { request } from "./client.js";

export const getChannels = async () => request("/channels");

export const createChannel = async (channelName) =>
  request("/channels", {
    method: "POST",
    body: { name: channelName },
  });
