import ProductCard from './ProductCard.jsx';

export function ProductSkeletons({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="card overflow-hidden">
          <div className="skeleton aspect-square !rounded-none" />
          <div className="space-y-2 p-3"><div className="skeleton h-4 w-4/5" /><div className="skeleton h-5 w-1/2" /><div className="skeleton h-3 w-2/3" /></div>
        </div>
      ))}
    </div>
  );
}

export default function ProductGrid({ products, renderActions }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p) => <ProductCard key={p._id} product={p} actions={renderActions?.(p)} />)}
    </div>
  );
}
