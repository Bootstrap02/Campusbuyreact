import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { endpoints } from '../lib/api.js';
import { useAuth } from './AuthContext.jsx';
import { useToast } from './ToastContext.jsx';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const { user } = useAuth();
  const toast = useToast();
  const [ids, setIds] = useState(() => new Set());

  useEffect(() => {
    if (!user) { setIds(new Set()); return; }
    endpoints.wishlist()
      .then((list) => setIds(new Set((list || []).map((p) => p._id))))
      .catch(() => {});
  }, [user]);

  const toggle = useCallback(async (productId) => {
    if (!user) { toast.info('Sign in to save items to your wishlist.'); return false; }
    const had = ids.has(productId);
    setIds((prev) => { const next = new Set(prev); had ? next.delete(productId) : next.add(productId); return next; }); // optimistic
    try {
      await endpoints.toggleWishlist(productId);
      toast.success(had ? 'Removed from wishlist' : 'Saved to wishlist');
      return true;
    } catch (err) {
      setIds((prev) => { const next = new Set(prev); had ? next.add(productId) : next.delete(productId); return next; }); // roll back
      toast.error(err.message);
      return false;
    }
  }, [user, ids, toast]);

  const value = useMemo(() => ({ ids, has: (id) => ids.has(id), toggle }), [ids, toggle]);
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export const useWishlist = () => useContext(WishlistContext);
