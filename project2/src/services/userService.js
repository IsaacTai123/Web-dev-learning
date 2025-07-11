import { handleJsonResponse, handleNetworkError } from "./utils";

export function fetchOnlineUsers() {
  return fetch("/api/v1/users/online")
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

