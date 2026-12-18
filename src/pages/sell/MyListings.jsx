import { useState } from 'react';
import { useToast } from '../../context/ToastContext.jsx';
import { useDocumentTitle } from '../../hooks/useDocumentTitle.js';
import { useFetch } from '../../hooks/useFetch.js';
import { endpoints } from '../../lib/api.js';
import { productTitle } from '../../lib/format.js';
import ProductGrid, { ProductSkeletons } from '../../components/product/ProductGrid.jsx';
import Button from '../../components/ui/Button.jsx';
import ConfirmDialog from '../../components/ui/ConfirmDialog.jsx';
import { EmptyState, ErrorState } from '../../components/ui/Feedback.jsx';
import PageHeader from '../../components/ui/PageHeader.jsx';

export default function MyListings() {
  useDocumentTitle('My listings');
  const toast = useToast();
  const { data, loading, error, reload, setData } = useFetch(() => endpoints.myProducts(), [], { emptyOn404: true });
  const [target, setTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const remove = async () => {
    setDeleting(true);
    try {
      await endpoints.deleteProduct(target._id);
      setData((data || []).filter((p) => p._id !== target._id));
      toast.success('Listing deleted');
      setTarget(null);
    } catch (err) { toast.error(err.message); } finally { setDeleting(false); }
  };

  return (
    <div className="container-page py-6">
      <PageHeader title="My listings" subtitle="Manage what you’re selling." actions={<Button to="/sell">New listing</Button>} />
      {loading && <ProductSkeletons count={4} />}
      {error && <ErrorState error={error} onRetry={reload} />}
      {!loading && !error && data?.length === 0 && <EmptyState title="You haven’t listed anything yet" text="Snap a photo and publish your first listing in a minute." action={<Button to="/sell">Sell an item</Button>} />}
      {data?.length > 0 && (
        <ProductGrid
          products={data}
          renderActions={(p) => (
            <>
              <Button to={`/sell/${p._id}`} variant="outline" className="flex-1 !py-1.5">Edit</Button>
              <Button variant="ghost" className="flex-1 !py-1.5 !text-coral" onClick={() => setTarget(p)}>Delete</Button>
            </>
          )}
        />
      )}
      <ConfirmDialog open={!!target} danger title="Delete this listing?" text={target ? `“${productTitle(target)}” will be removed for good.` : ''} confirmLabel="Delete" loading={deleting} onCancel={() => setTarget(null)} onConfirm={remove} />
    </div>
  );
}
