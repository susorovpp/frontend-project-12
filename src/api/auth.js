import { request } from "./client.js";

export const loginUser = (credentials) =>
  request("/login", {
    method: "POST",
    body: credentials,
  });

export const signupUser = (credentials) =>
  request("/signup", {
    method: "POST",
    body: credentials,
  });
