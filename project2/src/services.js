
export function fetchLogin(username) {
  return fetch("/api/v1/auth/login", {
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
  return fetch("/api/v1/auth/logout", {
    method: "DELETE"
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
