import { useParams } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints } from '../lib/api.js';
import ProductGrid from '../components/product/ProductGrid.jsx';
import Avatar from '../components/ui/Avatar.jsx';
import { EmptyState, ErrorState, PageLoader } from '../components/ui/Feedback.jsx';

export default function Store() {
  const { id } = useParams();
  const { data, loading, error, reload } = useFetch(() => endpoints.store(id), [id]);
  useDocumentTitle(data ? `${data.firstname}'s store` : 'Store');
  if (loading) return <PageLoader />;
  if (error) return <ErrorState error={error} onRetry={reload} />;
  return (
    <div className="container-page py-6">
      <div className="mb-6 flex items-center gap-4">
        <Avatar user={data} size="h-16 w-16" />
        <div><h1 className="text-2xl font-extrabold">{data.firstname} {data.lastname !== data.firstname ? data.lastname : ''}</h1><p className="text-sm text-ink-500">{data.products.length} listing{data.products.length === 1 ? '' : 's'}</p></div>
      </div>
      {data.products.length ? <ProductGrid products={data.products} /> : <EmptyState title="No listings yet" />}
    </div>
  );
}
