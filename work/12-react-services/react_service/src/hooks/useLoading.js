import { useState } from 'react';

export default function useLoading() {
  const [ loading, setLoading ] = useState({isLoading: false, loadingCtx: ""});

  const startLoading = (ctx) => setLoading({isLoading: true, loadingCtx: ctx});
  const stopLoading = () => setLoading({ isLoading: false, loadingCtx: "" });

  return { loading, startLoading, stopLoading };
}
