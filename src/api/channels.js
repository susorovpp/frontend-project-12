import { request } from "./client.js";

export const getChannels = async () => request("/channels");

export const createChannel = async (channelName) =>
  request("/channels", {
    method: "POST",
    body: { name: channelName },
  });

export const renameChannel = async (channel) =>
  request(`/channels/${channel.id}`, {
    method: "PATCH",
    body: { name: channel.name },
  });

export const removeChannel = async (channelId) =>
  request(`/channels/${channelId}`, {
    method: "DELETE",
  });
