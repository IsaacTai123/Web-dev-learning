export function fetchLogin(username) {
  return fetch('/api/session/', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify( { username } ),
  })
  .catch( err => Promise.reject({ error: 'network-error', detail: err }) )
  .then(handleJsonResponse);
}

export function fetchSession() {
  return fetch("/api/session", { method: "GET" })
    .catch( err => 
      Promise.reject({ error: "network-error", detail: err })
    )
    .then(handleJsonResponse);
}

export function fetchLogout() {
  return fetch("/api/session", {
    method: "DELETE",
  })
    .catch( () => Promise.reject({ error: "network-error" }) )
    .then(res => res.json());
}

export function fetchWordUpdate(word) {
  return fetch("/api/word", {
    method: "PUT",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify({ word }),
  })
    .catch( () => Promise.reject({ error: "network-error" }) )
    .then(handleJsonResponse);
}

export function fetchWord() {
  return fetch("/api/word")
    .catch( () => Promise.reject({ error: "network-error" }) )
    .then(handleJsonResponse);
}


function handleJsonResponse(res) {
  if (!res.ok) {
    return res.json().then(err => {
      return Promise.reject({
        status: res.status,
        error: err.error,
      });
    });
  }
  return res.json();
}
