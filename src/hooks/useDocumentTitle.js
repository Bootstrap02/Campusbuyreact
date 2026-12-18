import { useEffect } from 'react';

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Campusify` : 'Campusify – Buy and sell on your campus';
  }, [title]);
}
