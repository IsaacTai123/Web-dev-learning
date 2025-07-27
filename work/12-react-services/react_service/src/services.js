const path = "/api/v1";

export function fetchLogin(username) {
  return fetch(`${path}/auth/session`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username }),
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchSession() {
  return fetch(`${path}/auth/session`)
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchLogout() {
  return fetch(`${path}/auth/session`, {
    method: "DELETE"
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchWord() {
  return fetch(`${path}/user/profile`)
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

export function fetchWordUpdate(storedWord) {
  return fetch(`${path}/user/profile`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ storedWord })
  })
    .catch(handleNetworkError)
    .then(handleJsonResponse);
}

function handleNetworkError() {
  return Promise.reject({ error: "network-error" })
}

function handleJsonResponse(res) {
  if (!res.ok) {
    return res.json().then( data => {
      return Promise.reject({ status: res.status, error: data.error });
    })
  }
  return res.json();
}
