import type { ExchangeRateResult } from '../types';

/**
 * Exchange-rate service.
 *
 * Uses the free, no-API-key endpoint at open.er-api.com for live mid-market
 * rates. To switch to Xe's licensed API (or any paid provider) for production
 * accuracy, replace the body of `fetchRate` — the rest of the app only depends
 * on the returned `ExchangeRateResult` shape.
 */

const BASE_URL = 'https://open.er-api.com/v6/latest';

interface OpenErApiResponse {
  result: 'success' | 'error';
  base_code: string;
  time_last_update_utc: string;
  rates: Record<string, number>;
  'error-type'?: string;
}

// Small in-memory cache so switching the target currency doesn't refetch the
// whole table for the same base within a short window.
const cache = new Map<string, { data: OpenErApiResponse; ts: number }>();
const CACHE_TTL_MS = 60_000;

async function fetchBaseTable(base: string): Promise<OpenErApiResponse> {
  const cached = cache.get(base);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return cached.data;
  }

  const res = await fetch(`${BASE_URL}/${encodeURIComponent(base)}`);
  if (!res.ok) {
    throw new Error(`Rate provider responded ${res.status}`);
  }
  const data = (await res.json()) as OpenErApiResponse;
  if (data.result !== 'success') {
    throw new Error(data['error-type'] ?? 'Unknown rate provider error');
  }
  cache.set(base, { data, ts: Date.now() });
  return data;
}

export async function fetchRate(
  base: string,
  target: string,
): Promise<ExchangeRateResult> {
  const table = await fetchBaseTable(base);
  const rate = table.rates[target];
  if (typeof rate !== 'number') {
    throw new Error(`No rate available for ${base} → ${target}`);
  }
  return {
    base,
    target,
    rate,
    updatedAt: table.time_last_update_utc,
    source: 'open.er-api.com',
  };
}

/** Fetch the full rate table for a base currency (used by the multi-view). */
export async function fetchRateTable(
  base: string,
): Promise<Record<string, number>> {
  const table = await fetchBaseTable(base);
  return table.rates;
}
