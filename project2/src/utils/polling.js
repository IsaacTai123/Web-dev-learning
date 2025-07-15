let pollingId = null;

export function startPolling(taskFn, { onSuccess, onError } = {}, interval = 5000) {
  stopPolling();

  pollingId = setInterval(() => {
    taskFn()
      .then(() => {
        onSuccess?.();
      })
      .catch( (error) => {
        onError?.(error);
      });
  }, interval);
}

export function stopPolling() {
  if (pollingId !== null) {
    clearInterval(pollingId);
    pollingId = null;
  }
}

