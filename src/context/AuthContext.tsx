import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { AuthUser } from '../types';
import { loadState, saveState, STORAGE_KEYS } from '../utils/storage';

interface AuthContextValue {
  user: AuthUser | null;
  signIn: (name: string, email: string) => void;
  signOut: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/**
 * Lightweight client-side auth. There's no backend in this project, so we just
 * record the signed-in user (and the exact sign-in time, which the dashboard
 * shows) in localStorage. Swap for a real auth provider when you add a backend.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(() =>
    loadState<AuthUser | null>(STORAGE_KEYS.user, null),
  );

  const signIn = useCallback((name: string, email: string) => {
    const next: AuthUser = {
      name: name.trim(),
      email: email.trim(),
      signedInAt: new Date().toISOString(),
    };
    setUser(next);
    saveState(STORAGE_KEYS.user, next);
  }, []);

  const signOut = useCallback(() => {
    setUser(null);
    saveState(STORAGE_KEYS.user, null);
  }, []);

  const value = useMemo(
    () => ({ user, signIn, signOut }),
    [user, signIn, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
