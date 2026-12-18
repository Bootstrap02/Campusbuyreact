import { Link } from 'react-router-dom';

export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Campusify home">
      <svg viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#121113" stroke={light ? '#FEBD69' : 'none'} strokeWidth="2" />
        <path d="M42 22a14 14 0 1 0 0 20" fill="none" stroke="#FEBD69" strokeWidth="7" strokeLinecap="round" />
      </svg>
      <span className={`text-lg font-extrabold tracking-tight ${light ? 'text-white' : 'text-ink-950'}`}>Campusify</span>
    </Link>
  );
}
