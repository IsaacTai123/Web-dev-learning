import { handleJsonResponse, handleNetworkError } from "./utils";

export function fetchRegisterOnlineUser(username) {
  return fetch("/api/v1/users/online", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username }),
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchOnlineUsers() {
  return fetch("/api/v1/users/online")
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

