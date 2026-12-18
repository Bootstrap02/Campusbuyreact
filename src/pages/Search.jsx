import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useCampus } from '../context/CampusContext.jsx';
import { useCategories } from '../hooks/useCategories.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints } from '../lib/api.js';
import { conditions } from '../data/categories.js';
import ProductGrid, { ProductSkeletons } from '../components/product/ProductGrid.jsx';
import { EmptyState, ErrorState } from '../components/ui/Feedback.jsx';
import Button from '../components/ui/Button.jsx';
import Field from '../components/ui/Field.jsx';
import PageHeader from '../components/ui/PageHeader.jsx';

const PAGE_SIZE = 20;

export default function Search() {
  const [params, setParams] = useSearchParams();
  const { university } = useCampus();
  const categories = useCategories();
  const q = params.get('q') || '';
  const category = params.get('category') || '';
  const condition = params.get('condition') || '';
  const sort = params.get('sort') || '-createdAt';
  const page = Math.max(parseInt(params.get('page'), 10) || 1, 1);
  const [prices, setPrices] = useState({ min: params.get('min') || '', max: params.get('max') || '' });
  useDocumentTitle(q ? `“${q}”` : 'Browse');

  useEffect(() => { setPrices({ min: params.get('min') || '', max: params.get('max') || '' }); }, [params]);

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries({ page: '', ...patch }).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next);
  };

  const { data, loading, error, reload } = useFetch(
    () => endpoints.search({
      search: q, category, condition, university, sort, page, limit: PAGE_SIZE,
      minPrice: params.get('min'), maxPrice: params.get('max'),
    }),
    [q, category, condition, university, sort, page, params.get('min'), params.get('max')],
    { emptyOn404: true }
  );
  const products = Array.isArray(data) ? data : data?.data || [];
  const total = Array.isArray(data) ? 0 : data?.total || 0;
  const pages = Math.max(Math.ceil(total / PAGE_SIZE), 1);

  return (
    <div className="container-page py-6">
      <PageHeader
        title={q ? `Results for “${q}”` : category || 'Browse listings'}
        subtitle={`${university === 'All Universities' ? 'All campuses' : university}${total ? ` · ${total} item${total > 1 ? 's' : ''}` : ''}`}
      />
      <div className="grid gap-6 lg:grid-cols-[16rem_1fr]">
        <aside className="card h-fit space-y-4 p-4">
          <Field as="select" label="Category" value={category} onChange={(e) => update({ category: e.target.value })}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </Field>
          <Field as="select" label="Condition" value={condition} onChange={(e) => update({ condition: e.target.value })}>
            <option value="">Any condition</option>
            {conditions.map((c) => <option key={c}>{c}</option>)}
          </Field>
          <div>
            <span className="label">Price (₦)</span>
            <div className="flex items-center gap-2">
              <input className="input" inputMode="numeric" placeholder="Min" aria-label="Minimum price" value={prices.min} onChange={(e) => setPrices({ ...prices, min: e.target.value.replace(/\D/g, '') })} />
              <input className="input" inputMode="numeric" placeholder="Max" aria-label="Maximum price" value={prices.max} onChange={(e) => setPrices({ ...prices, max: e.target.value.replace(/\D/g, '') })} />
            </div>
            <Button variant="outline" className="mt-2 w-full" onClick={() => update({ min: prices.min, max: prices.max })}>Apply price</Button>
          </div>
          <Field as="select" label="Sort by" value={sort} onChange={(e) => update({ sort: e.target.value === '-createdAt' ? '' : e.target.value })}>
            <option value="-createdAt">Newest</option>
            <option value="price">Price: low to high</option>
            <option value="-price">Price: high to low</option>
            <option value="-totalRating">Top rated</option>
          </Field>
          {(q || category || condition || params.get('min') || params.get('max')) && (
            <Button variant="ghost" className="w-full" onClick={() => setParams({})}>Clear all filters</Button>
          )}
        </aside>

        <section>
          {loading && <ProductSkeletons count={8} />}
          {error && <ErrorState error={error} onRetry={reload} />}
          {!loading && !error && products.length === 0 && (
            <EmptyState title="No matches found" text="Try different keywords, remove a filter, or pick another campus." action={<Button variant="outline" onClick={() => setParams({})}>Reset search</Button>} />
          )}
          {!loading && products.length > 0 && <ProductGrid products={products} />}
          {pages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <Button variant="outline" disabled={page <= 1} onClick={() => update({ page: String(page - 1) })}>Previous</Button>
              <span className="text-sm text-ink-500">Page {page} of {pages}</span>
              <Button variant="outline" disabled={page >= pages} onClick={() => update({ page: String(page + 1) })}>Next</Button>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
