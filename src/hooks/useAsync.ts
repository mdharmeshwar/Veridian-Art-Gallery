import { useState, useEffect, useCallback, useRef, DependencyList } from 'react';

interface AsyncState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Generic hook for async data fetching with loading, error, and retry state.
 * Used by useArtworks and useArtists to avoid duplicated fetch boilerplate.
 *
 * @param asyncFn - The async function to call. Wrapped in a ref so stale
 *                  closures never cause double-fetches.
 * @param deps    - Re-run when these values change (mirrors useCallback deps).
 */
export function useAsync<T>(asyncFn: () => Promise<T>, deps: DependencyList = []) {
  const [state, setState] = useState<AsyncState<T>>({
    data: null,
    loading: true,
    error: null,
  });

  // Keep the latest asyncFn in a ref so `run` never becomes stale.
  const fnRef = useRef(asyncFn);
  useEffect(() => { fnRef.current = asyncFn; });

  const run = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await fnRef.current();
      setState({ data, loading: false, error: null });
    } catch (err: any) {
      setState({ data: null, loading: false, error: err?.message ?? 'An unexpected error occurred.' });
    }
  // deps controls when `run` identity changes (triggers re-fetch via useEffect below).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => { run(); }, [run]);

  return { ...state, retry: run };
}
