import { handleJsonResponse, handleNetworkError } from "./utils";

export function fetchChannels() {
  return fetch("/api/v1/channels")
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}
