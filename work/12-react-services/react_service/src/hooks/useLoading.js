import { useCallback, useState } from 'react';

export default function useLoading() {
  const [ loading, setLoading ] = useState({isLoading: false, loadingMsg: ""});

  const startLoading = useCallback((ctx) => setLoading({isLoading: true, loadingMsg: ctx}), []);
  const stopLoading = useCallback(() => setLoading({ isLoading: false, loadingMsg: "" }), []);

  return { loading, startLoading, stopLoading };
}
