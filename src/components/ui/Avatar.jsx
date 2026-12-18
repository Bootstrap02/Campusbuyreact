import { initials } from '../../lib/format.js';

export default function Avatar({ user, size = 'h-9 w-9', className = '' }) {
  const src = user?.image?.[0];
  return src ? (
    <img src={src} alt="" className={`${size} rounded-full object-cover ${className}`} />
  ) : (
    <span className={`${size} grid place-items-center rounded-full bg-brand text-xs font-bold text-ink-950 ${className}`}>{initials(user)}</span>
  );
}
