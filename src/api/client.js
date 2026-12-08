import { useAuthStore } from "../stores/useAuthStore.js";

const BASE_URL = "/api/v1";

export const request = async (path, { method = "GET", body } = {}) => {
  const token = useAuthStore.getState().token;

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  }).catch((cause) => {
    const error = new Error("Network request failed", { cause });
    error.code = "NETWORK_ERROR";

    throw error;
  });

  if (!response.ok) {
    const error = new Error(`HTTP error! status: ${response.status}`);
    error.status = response.status;

    throw error;
  }

  return response.json();
};
