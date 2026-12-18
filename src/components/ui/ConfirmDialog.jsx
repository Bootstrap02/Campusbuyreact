import { useEffect } from 'react';
import Button from './Button.jsx';

export default function ConfirmDialog({ open, title, text, confirmLabel = 'Confirm', danger = false, loading = false, onConfirm, onCancel, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onCancel();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onCancel]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-ink-950/60 p-4" onClick={onCancel} role="presentation">
      <div className="card w-full max-w-sm p-6" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <h2 className="text-lg font-bold">{title}</h2>
        {text && <p className="mt-2 text-sm text-ink-500">{text}</p>}
        {children}
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="ghost" onClick={onCancel}>Cancel</Button>
          <Button variant={danger ? 'danger' : 'primary'} loading={loading} onClick={onConfirm}>{confirmLabel}</Button>
        </div>
      </div>
    </div>
  );
}
