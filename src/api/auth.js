import { request } from "./client.js";

export const loginUser = (credentials) =>
  request("/login", {
    method: "POST",
    body: credentials,
  });
