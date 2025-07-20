import { handleJsonResponse, handleNetworkError } from "./utils";

export function fetchSendMessage(channel = "general", text) {
  return fetch(`/api/v1/channels/${channel}/messages`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text })
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchChannelMessages(channel = "general") {
  return fetch(`/api/v1/channels/${channel}/messages`)
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}
