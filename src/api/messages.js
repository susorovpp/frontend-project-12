import { request } from "./client.js";

export const getMessages = async () => request("/messages");
