import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints } from '../lib/api.js';
import ProductGrid, { ProductSkeletons } from '../components/product/ProductGrid.jsx';
import Button from '../components/ui/Button.jsx';
import { EmptyState, ErrorState } from '../components/ui/Feedback.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

export default function Wishlist() {
  useDocumentTitle('Wishlist');
  const { data, loading, error, reload } = useFetch(() => endpoints.wishlist(), [], { emptyOn404: true });
  const items = data || [];
  return (
    <div className="container-page py-6">
      <PageHeader title="Wishlist" subtitle="Items you’ve saved for later." />
      {loading && <ProductSkeletons count={4} />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && items.length === 0 && <EmptyState title="Nothing saved yet" text="Tap the heart on any listing to keep it here." action={<Button to="/search">Browse listings</Button>} />}
      {items.length > 0 && <ProductGrid products={items} />}
    </div>
  );
}
