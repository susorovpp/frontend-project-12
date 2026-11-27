import { request } from "./client.js";

export const getChannels = async () => request("/channels");
