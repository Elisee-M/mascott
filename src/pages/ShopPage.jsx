import { useSearchParams } from 'react-router-dom';
import CategoryFilter from '../components/public/CategoryFilter';
import ProductGrid from '../components/public/ProductGrid';
import SearchInput from '../components/public/SearchInput';
import { useProducts } from '../hooks/useStore';

export default function ShopPage() {
  const products = useProducts();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') || '';
  const category = params.get('category') || 'All';

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (!value || value === 'All') next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  }

  const term = query.trim().toLowerCase();
  const filtered = products.filter((product) => {
    const matchesCategory = category === 'All' || product.category === category;
    const matchesTerm =
      !term ||
      [product.name, product.category, product.description].join(' ').toLowerCase().includes(term);
    return matchesCategory && matchesTerm;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">The collection</p>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">Shop MASCOTT</h1>
          <p className="mt-2 text-sm text-ink/55">
            Clothing, thrift finds and accessories - all in one place.
          </p>
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-ink/40">
          {filtered.length} {filtered.length === 1 ? 'piece' : 'pieces'}
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-ink/10 bg-white/60 p-4 sm:p-5">
        <SearchInput value={query} onChange={(value) => update('q', value)} />
        <CategoryFilter value={category} onChange={(value) => update('category', value)} />
      </div>

      <div className="mt-8">
        <ProductGrid
          products={filtered}
          emptyTitle="No pieces match your search"
          emptyMessage="Try a different keyword or category - or browse everything."
          action={
            <button
              type="button"
              onClick={() => setParams({}, { replace: true })}
              className="rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream transition hover:bg-gold hover:text-ink"
            >
              Clear filters
            </button>
          }
        />
      </div>
    </div>
  );
}
