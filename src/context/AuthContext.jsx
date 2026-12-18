import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { endpoints, session, setSessionExpiredHandler } from '../lib/api.js';
import { useToast } from './ToastContext.jsx';

const AuthContext = createContext(null);

const toUser = (data) => ({
  _id: data.id || data._id,
  firstname: data.firstname,
  lastname: data.lastname,
  email: data.email,
  image: Array.isArray(data.image) ? data.image : [],
  roles: data.roles || [],
  mobile: data.mobile,
  university: data.university,
});

export function AuthProvider({ children }) {
  const toast = useToast();
  const [user, setUser] = useState(() => session.read()?.user || null);
  const [ready, setReady] = useState(!session.read()?.accessToken);

  const startSession = useCallback((data) => {
    const u = toUser(data);
    session.write({ accessToken: data.accessToken, user: u });
    setUser(u);
    return u;
  }, []);

  const signOut = useCallback(async () => {
    try { await endpoints.signOut(); } catch { /* cookie may already be gone */ }
    session.clear();
    setUser(null);
  }, []);

  // If a refresh fails mid-session the API layer clears storage and calls this.
  useEffect(() => {
    setSessionExpiredHandler(() => {
      setUser(null);
      toast.info('Your session expired. Please sign in again.');
    });
  }, [toast]);

  // On first load, confirm the stored session is still valid and refresh the profile.
  useEffect(() => {
    const stored = session.read();
    if (!stored?.accessToken) return;
    endpoints.getUser(stored.user._id)
      .then((fresh) => setUser((prev) => ({ ...prev, ...toUser(fresh) })))
      .catch((err) => { if (err.status === 401 || err.status === 403) { session.clear(); setUser(null); } })
      .finally(() => setReady(true));
  }, []);

  const value = useMemo(() => ({
    user,
    ready,
    isAdmin: !!user?.roles?.includes('2030'),
    signIn: async (data) => startSession(await endpoints.signIn(data)),
    signUp: async (data, ref) => startSession(await endpoints.signUp(data, ref)),
    signOut,
    updateLocalUser: (patch) => setUser((prev) => {
      const next = { ...prev, ...patch };
      const stored = session.read();
      if (stored) session.write({ ...stored, user: next });
      return next;
    }),
  }), [user, ready, startSession, signOut]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
