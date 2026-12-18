import { useEffect, useState } from 'react';
import { endpoints } from '../lib/api.js';
import { fallbackCategories } from '../data/categories.js';

let cache = null;

/** Category titles from the API (cached for the session), with a static fallback. */
export function useCategories() {
  const [categories, setCategories] = useState(cache || fallbackCategories);
  useEffect(() => {
    if (cache) return;
    endpoints.categories()
      .then((list) => {
        const titles = (list || []).map((c) => c.title).filter(Boolean);
        if (titles.length) { cache = titles; setCategories(titles); }
      })
      .catch(() => {});
  }, []);
  return categories;
}
