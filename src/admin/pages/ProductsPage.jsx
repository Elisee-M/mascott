import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchInput from '../../components/public/SearchInput';
import EmptyState from '../../components/ui/EmptyState';
import { useProducts } from '../../hooks/useStore';
import PageHeader from '../PageHeader';

export default function ProductsPage() {
  const products = useProducts();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return products;
    return products.filter((product) =>
      [product.name, product.category].join(' ').toLowerCase().includes(term),
    );
  }, [products, query]);

  return (
    <div>
      <PageHeader
        eyebrow="Inventory"
        title="Products"
        description="Add, edit and remove pieces from your rack."
        action={
          <Link
            to="/admin/products/new"
            className="rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream transition hover:bg-gold hover:text-ink"
          >
            + Add product
          </Link>
        }
      />

      <div className="mt-6 max-w-md">
        <SearchInput value={query} onChange={setQuery} placeholder="Search inventory..." />
      </div>

      <div className="mt-6">
        {/* products:list */}
      </div>
    </div>
  );
}
