import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import SearchInput from '../../components/public/SearchInput';
import EmptyState from '../../components/ui/EmptyState';
import { useProducts } from '../../hooks/useStore';
import { totalStock } from '../../lib/catalog';
import { formatRWF } from '../../lib/utils';
import ProductImage from '../../components/ui/ProductImage';
import PageHeader from '../PageHeader';
import ConfirmDialog from '../ConfirmDialog';
import { deleteProduct } from '../../lib/db';

export default function ProductsPage() {
  const products = useProducts();
  const [query, setQuery] = useState('');
  const [pendingDelete, setPendingDelete] = useState(null);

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
        {filtered.length === 0 ? (
          <EmptyState
            title={products.length ? 'No products match your search' : 'Your rack is empty'}
            message={
              products.length
                ? 'Try another keyword, or clear the search.'
                : 'Add your first piece and it will appear on the website instantly.'
            }
            action={
              <Link
                to="/admin/products/new"
                className="rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream"
              >
                Add a product
              </Link>
            }
          />
        ) : (
          <div className="overflow-hidden rounded-2xl border border-ink/10 bg-white/70">
          <table className="w-full text-left text-sm">
            <thead className="hidden border-b border-ink/10 text-[10px] uppercase tracking-[0.2em] text-ink/40 sm:table-header-group">
              <tr>
                <th className="px-4 py-3 font-medium">Product</th>
                <th className="px-4 py-3 font-medium">Stock</th>
                <th className="px-4 py-3 font-medium">Price</th>
                <th className="px-4 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ink/5">
              {filtered.map((product) => (
                <tr key={product.id} className="align-middle">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-sand">
                        <ProductImage src={product.images[0]} alt={product.name} />
                      </div>
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-ink/40">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="hidden px-4 py-3 sm:table-cell">{totalStock(product)}</td>
                  <td className="hidden px-4 py-3 font-medium sm:table-cell">{formatRWF(product.price)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <Link to={'/admin/products/' + product.id + '/edit'} className="rounded-full border border-ink/15 px-3 py-1.5 text-xs transition hover:border-ink">
                        Edit
                      </Link>
                      <button type="button" onClick={() => setPendingDelete(product)} className="rounded-full px-3 py-1.5 text-xs text-red-600 transition hover:bg-red-50">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete product?"
        message={
          pendingDelete
            ? 'This will permanently remove "' + pendingDelete.name + '" from the store. Past sales stay in history.'
            : ''
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          deleteProduct(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
