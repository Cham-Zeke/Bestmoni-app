/** Thin, typed wrapper over localStorage that never throws. */
export function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveState<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable — ignore */
  }
}

export const STORAGE_KEYS = {
  user: 'bestmoni.user',
  favorites: 'bestmoni.favorites',
  alerts: 'bestmoni.alerts',
  theme: 'bestmoni.theme',
  lang: 'bestmoni.lang',
} as const;
