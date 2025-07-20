export function handleNetworkError() {
  return Promise.reject({ error: "network-error" })
}

export function handleJsonResponse(res) {
  if (!res.ok) {
    return res.json().then( data => {
      return Promise.reject({ status: res.status, error: data.error });
    })
  }
  return res.json();
}
