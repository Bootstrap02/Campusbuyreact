import { Link } from 'react-router-dom';

const variants = { primary: 'btn-primary', dark: 'btn-dark', outline: 'btn-outline', danger: 'btn-danger', ghost: 'btn-ghost' };

export default function Button({ variant = 'primary', to, loading = false, className = '', children, disabled, ...props }) {
  const cls = `${variants[variant]} ${className}`;
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>;
  return (
    <button className={cls} disabled={disabled || loading} {...props}>
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />}
      {children}
    </button>
  );
}
