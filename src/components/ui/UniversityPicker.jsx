import { useMemo, useState } from 'react';
import { universities } from '../../data/universities.js';
import Icon from './Icon.jsx';

/** Searchable campus picker rendered as a modal. */
export default function UniversityPicker({ open, onClose, onSelect, current }) {
  const [q, setQ] = useState('');
  const list = useMemo(() => universities.filter((u) => u.toLowerCase().includes(q.trim().toLowerCase())).slice(0, 80), [q]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-end bg-ink-950/60 sm:place-items-center sm:p-4" onClick={onClose} role="presentation">
      <div className="card flex max-h-[85vh] w-full max-w-lg flex-col rounded-b-none p-4 sm:rounded-b-2xl" role="dialog" aria-modal="true" aria-label="Choose your campus" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-bold">Choose your campus</h2>
          <button onClick={onClose} className="btn-ghost !p-2" aria-label="Close"><Icon name="x" /></button>
        </div>
        <input autoFocus className="input mb-3" placeholder="Search your school…" value={q} onChange={(e) => setQ(e.target.value)} />
        <ul className="-mx-1 overflow-y-auto">
          {list.map((u) => (
            <li key={u}>
              <button
                onClick={() => { onSelect(u); setQ(''); onClose(); }}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm hover:bg-brand-soft ${u === current ? 'bg-brand-soft font-semibold' : ''}`}
              >
                {u}{u === current && <Icon name="check" className="h-4 w-4" />}
              </button>
            </li>
          ))}
          {!list.length && <li className="px-3 py-6 text-center text-sm text-ink-500">No school matches “{q}”.</li>}
        </ul>
      </div>
    </div>
  );
}
