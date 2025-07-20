import { handleJsonResponse, handleNetworkError } from "./utils";

export function fetchLogin(username) {
  return fetch("/api/v1/auth/session", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username }),
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchSession() {
  return fetch("/api/v1/auth/session")
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchLogout() {
  return fetch("/api/v1/auth/session", {
    method: "DELETE"
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}
