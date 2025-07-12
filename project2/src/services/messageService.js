import { handleJsonResponse, handleNetworkError } from "./utils";

export function fetchSendMessage(channel, text) {
  const targetChannel = channel || "general";

  return fetch(`/api/v1/channels/${targetChannel}/messages`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ text })
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchChannelMessages(channel) {
  const targetChannel = channel || "general";

  return fetch(`/api/v1/channels/${targetChannel}/messages`)
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}
