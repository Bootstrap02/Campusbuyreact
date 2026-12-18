import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs an async loader when `deps` change and tracks loading / error state.
 * 404s on list endpoints mean "nothing found", so pass { emptyOn404: true } to get [] instead of an error.
 */
export function useFetch(loader, deps = [], { emptyOn404 = false, enabled = true } = {}) {
  const [state, setState] = useState({ data: null, error: null, loading: enabled });
  const runId = useRef(0);

  const run = useCallback(async () => {
    const id = ++runId.current;
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await loader();
      if (id === runId.current) setState({ data, error: null, loading: false });
    } catch (err) {
      if (id !== runId.current) return;
      if (emptyOn404 && err.status === 404) setState({ data: [], error: null, loading: false });
      else setState({ data: null, error: err, loading: false });
    }
  }, deps); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (enabled) run();
    return () => { runId.current++; };
  }, [run, enabled]);

  return { ...state, reload: run, setData: (data) => setState((s) => ({ ...s, data })) };
}
