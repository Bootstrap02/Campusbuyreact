import { Link } from 'react-router-dom';
import { formatPrice, productImages, productTitle, timeAgo } from '../../lib/format.js';
import Icon from '../ui/Icon.jsx';
import WishlistButton from './WishlistButton.jsx';

export default function ProductCard({ product, actions }) {
  const [image] = productImages(product);
  const price = product.price ?? product.price1;
  return (
    <article className="card group relative overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
      <Link to={`/product/${product._id}`} className="block">
        <div className="relative aspect-square overflow-hidden bg-ink-100/60">
          {image ? (
            <img src={image} alt={productTitle(product)} loading="lazy" className="h-full w-full object-cover transition duration-300 group-hover:scale-105" />
          ) : (
            <div className="grid h-full place-items-center text-ink-300"><Icon name="image" className="h-10 w-10" /></div>
          )}
          {product.condition && <span className="absolute left-2 top-2 rounded-full bg-ink-950/80 px-2 py-0.5 text-[11px] font-semibold text-white">{product.condition}</span>}
        </div>
        <div className="space-y-1 p-3">
          <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold leading-snug">{productTitle(product)}</h3>
          <p className="text-base font-extrabold">{formatPrice(price)}</p>
          <p className="flex items-center gap-1 truncate text-xs text-ink-500">
            <Icon name="pin" className="h-3 w-3 shrink-0" />
            <span className="truncate">{product.location || product.university || 'On campus'}</span>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{timeAgo(product.createdAt)}</span>
          </p>
        </div>
      </Link>
      {!actions && <WishlistButton productId={product._id} className="absolute right-2 top-2" />}
      {actions && <div className="flex gap-2 border-t border-ink-100 p-2">{actions}</div>}
    </article>
  );
}
