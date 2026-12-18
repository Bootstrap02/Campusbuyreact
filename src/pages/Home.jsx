import { Link } from 'react-router-dom';
import { useCampus } from '../context/CampusContext.jsx';
import { useCategories } from '../hooks/useCategories.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { useFetch } from '../hooks/useFetch.js';
import { endpoints } from '../lib/api.js';
import ProductGrid, { ProductSkeletons } from '../components/product/ProductGrid.jsx';
import { EmptyState, ErrorState } from '../components/ui/Feedback.jsx';
import Button from '../components/ui/Button.jsx';

export default function Home() {
  useDocumentTitle('');
  const { university } = useCampus();
  const categories = useCategories();
  const { data, loading, error, reload } = useFetch(
    async () => (await endpoints.products({ university, limit: 12, sort: '-createdAt' })).data,
    [university],
    { emptyOn404: true }
  );

  return (
    <>
      <section className="bg-ink-950 text-white">
        <div className="container-page grid gap-6 py-12 sm:py-16 md:grid-cols-[1.3fr_1fr] md:items-center">
          <div>
            <p className="mb-3 inline-block rounded-full bg-brand/15 px-3 py-1 text-xs font-bold uppercase tracking-wide text-brand">Campus marketplace</p>
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-5xl">Buy and sell with people <span className="text-brand">on your campus.</span></h1>
            <p className="mt-4 max-w-xl text-ink-300">No shipping, no waiting. Find what you need from students and sellers a few minutes away, or turn what you don’t need into cash.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/search">Browse listings</Button>
              <Button to="/sell" variant="outline" className="!border-ink-700 !bg-transparent !text-white hover:!border-brand">Start selling</Button>
            </div>
          </div>
          <ol className="card !border-ink-700 !bg-ink-900 p-5 text-sm text-ink-300">
            {['Pick your campus', 'Search or browse', 'Message the seller', 'Meet in a public place'].map((s, i) => (
              <li key={s} className="flex items-center gap-3 py-2.5">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-xs font-bold text-ink-950">{i + 1}</span>{s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-8">
        <h2 className="mb-3 text-lg font-bold">Shop by category</h2>
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.slice(0, 24).map((c) => (
            <Link key={c} to={`/search?category=${encodeURIComponent(c)}`} className="chip shrink-0 !px-4 !py-2 text-sm hover:border-brand-deep hover:bg-brand-soft">{c}</Link>
          ))}
        </div>
      </section>

      <section className="container-page">
        <div className="mb-4 flex items-end justify-between">
          <div>
            <h2 className="text-xl font-extrabold">Fresh on {university === 'All Universities' ? 'Campusify' : university.split(',')[0]}</h2>
            <p className="text-sm text-ink-500">Newest listings first</p>
          </div>
          <Link to="/search" className="text-sm font-semibold underline decoration-brand-deep underline-offset-4">See all</Link>
        </div>
        {loading && <ProductSkeletons />}
        {error && <ErrorState error={error} onRetry={reload} />}
        {!loading && !error && data?.length === 0 && (
          <EmptyState title="Nothing listed here yet" text="Be the first to list something for your campus." action={<Button to="/sell">Sell an item</Button>} />
        )}
        {!loading && data?.length > 0 && <ProductGrid products={data} />}
      </section>
    </>
  );
}
