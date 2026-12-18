import { createContext, useContext, useMemo, useState } from 'react';
import { ALL_UNIVERSITIES } from '../data/universities.js';

const KEY = 'campusify.university';
const CampusContext = createContext(null);

export function CampusProvider({ children }) {
  const [university, setUniversityState] = useState(() => {
    try { return localStorage.getItem(KEY) || ALL_UNIVERSITIES; } catch { return ALL_UNIVERSITIES; }
  });
  const value = useMemo(() => ({
    university,
    setUniversity: (u) => {
      setUniversityState(u);
      try { localStorage.setItem(KEY, u); } catch { /* ignore */ }
    },
  }), [university]);
  return <CampusContext.Provider value={value}>{children}</CampusContext.Provider>;
}

export const useCampus = () => useContext(CampusContext);
