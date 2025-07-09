
export function fetchLogin(username) {
  return fetch("/api/v1/auth/login", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ username }),
  })
    .catch( () => Promise.reject({ error: "network-error" }))
    .then(handleJsonResponse);
}

function handleJsonResponse(res) {
  if (!res.ok) {
    return res.json().then( data => {
      return Promise.reject({ status: res.status, error: data.error });
    })
  }
  return res.json();
}
