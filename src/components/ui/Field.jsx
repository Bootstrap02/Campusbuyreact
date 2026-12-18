import { useId } from 'react';

/** Label + control + error/hint, wired for accessibility. */
export default function Field({ label, error, hint, as = 'input', className = '', children, ...props }) {
  const id = useId();
  const describedBy = error ? `${id}-err` : hint ? `${id}-hint` : undefined;
  const common = { id, 'aria-invalid': !!error, 'aria-describedby': describedBy, className: `input ${error ? 'border-coral' : ''} ${className}`, ...props };
  let control;
  if (as === 'textarea') control = <textarea rows={4} {...common} />;
  else if (as === 'select') control = <select {...common}>{children}</select>;
  else control = <input {...common} />;
  return (
    <div>
      {label && <label htmlFor={id} className="label">{label}</label>}
      {control}
      {error ? <p id={`${id}-err`} className="mt-1 text-xs font-medium text-coral">{error}</p> : hint ? <p id={`${id}-hint`} className="mt-1 text-xs text-ink-500">{hint}</p> : null}
    </div>
  );
}
