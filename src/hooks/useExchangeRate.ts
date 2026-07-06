import { useCallback, useEffect, useState } from 'react';
import { fetchRate } from '../services/exchangeRates';
import type { ExchangeRateResult } from '../types';

interface State {
  data: ExchangeRateResult | null;
  loading: boolean;
  error: string | null;
}

/**
 * Fetches the live mid-market rate for a corridor and auto-refreshes it every
 * `refreshMs`. Also exposes a manual `refresh()`.
 */
export function useExchangeRate(
  base: string,
  target: string,
  refreshMs = 60_000,
) {
  const [state, setState] = useState<State>({
    data: null,
    loading: true,
    error: null,
  });

  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: null }));
    try {
      const data = await fetchRate(base, target);
      setState({ data, loading: false, error: null });
    } catch (err) {
      setState({
        data: null,
        loading: false,
        error: err instanceof Error ? err.message : 'Failed to load rate',
      });
    }
  }, [base, target]);

  useEffect(() => {
    void load();
    if (refreshMs <= 0) return;
    const id = setInterval(() => void load(), refreshMs);
    return () => clearInterval(id);
  }, [load, refreshMs]);

  return { ...state, refresh: load };
}
