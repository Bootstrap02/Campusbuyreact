import Button from './Button.jsx';

export function Spinner({ className = 'h-8 w-8' }) {
  return <div className={`animate-spin rounded-full border-4 border-brand/30 border-t-brand-deep ${className}`} role="status" aria-label="Loading" />;
}

export function PageLoader() {
  return <div className="flex min-h-[50vh] items-center justify-center"><Spinner /></div>;
}

export function EmptyState({ title, text, action }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-3 py-16 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-brand-soft text-2xl">🛍️</div>
      <h3 className="text-lg font-bold">{title}</h3>
      {text && <p className="text-sm text-ink-500">{text}</p>}
      {action}
    </div>
  );
}

export function ErrorState({ error, onRetry }) {
  return (
    <div className="mx-auto flex max-w-sm flex-col items-center gap-3 py-16 text-center">
      <div className="grid h-14 w-14 place-items-center rounded-full bg-coral/10 text-2xl">⚠️</div>
      <h3 className="text-lg font-bold">Something went wrong</h3>
      <p className="text-sm text-ink-500">{error?.message || 'Please try again.'}</p>
      {onRetry && <Button variant="outline" onClick={onRetry}>Try again</Button>}
    </div>
  );
}
