import { useCallback, useEffect, useState } from 'react';

export const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

/** Loads data when the screen opens and whenever `load` changes; an outdated answer is ignored. */
export function useLoad<T>(load: () => Promise<T>) {
  const [state, setState] = useState<{ data?: T; error?: string; loading: boolean }>({ loading: true });
  const [round, setRound] = useState(0);

  useEffect(() => {
    let current = true;
    setState(previous => ({ data: previous.data, loading: true }));
    load().then(
      data => { if (current) setState({ data, loading: false }); },
      error => { if (current) setState({ error: messageOf(error), loading: false }); },
    );
    return () => { current = false; };
  }, [load, round]);

  return { ...state, reload: useCallback(() => setRound(r => r + 1), []) };
}
