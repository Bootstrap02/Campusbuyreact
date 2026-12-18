import { useWishlist } from '../../context/WishlistContext.jsx';
import Icon from '../ui/Icon.jsx';

export default function WishlistButton({ productId, className = '' }) {
  const wishlist = useWishlist();
  const saved = wishlist.has(productId);
  return (
    <button
      onClick={(e) => { e.preventDefault(); e.stopPropagation(); wishlist.toggle(productId); }}
      className={`grid h-9 w-9 place-items-center rounded-full bg-white/95 shadow transition hover:scale-105 ${saved ? 'text-coral' : 'text-ink-500'} ${className}`}
      aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
      aria-pressed={saved}
    >
      <Icon name="heart" className="h-[18px] w-[18px]" filled={saved} />
    </button>
  );
}
