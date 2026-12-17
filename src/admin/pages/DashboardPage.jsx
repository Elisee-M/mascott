import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../PageHeader';
import StatCard from '../StatCard';
import ConfirmDialog from '../ConfirmDialog';
import { resetDemoData } from '../../lib/db';
import { useProducts, useSales } from '../../hooks/useStore';
import { inventoryValue, lowStockVariants, salesOnDay, summarizeSales } from '../../lib/analytics';
import { formatRWF } from '../../lib/utils';
import { totalStock } from '../../lib/catalog';

export default function DashboardPage() {
  const products = useProducts();
  const sales = useSales();
  const value = inventoryValue(products);
  const today = summarizeSales(salesOnDay(sales));
  const lowStock = lowStockVariants(products);
  const items = products.reduce((sum, product) => sum + totalStock(product), 0);
  const recent = sales.slice(0, 5);
  const [resetOpen, setResetOpen] = useState(false);

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="A quick look at your store today."
        action={
          <Link
            to="/admin/sales"
            className="rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream transition hover:bg-gold hover:text-ink"
          >
            Record a sale
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total items" value={items} hint={products.length + ' products'} />
        <StatCard
          label="Stock value"
          value={formatRWF(value.cost)}
          hint={'Retail ' + formatRWF(value.retail)}
          tone="dark"
        />
        <StatCard
          label="Today sales"
          value={formatRWF(today.revenue)}
          hint={today.count + ' sales · ' + formatRWF(today.profit) + ' profit'}
          tone="gold"
        />
        <StatCard label="Low stock" value={lowStock.length} hint="Variants with 2 or fewer" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl">Low stock alerts</h2>
            <Link to="/admin/restock" className="text-xs underline decoration-gold decoration-2 underline-offset-4">
              Restock
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-ink/5">
            {lowStock.length === 0 ? (
              <li className="py-6 text-center text-sm text-ink/40">Everything is well stocked.</li>
            ) : (
              lowStock.slice(0, 6).map(({ product, variant }) => (
                <li key={variant.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-xs text-ink/40">
                      {variant.size} · {variant.color}
                    </p>
                  </div>
                  <span
                    className={
                      variant.stock === 0
                        ? 'rounded-full bg-red-100 px-2.5 py-1 text-xs text-red-700'
                        : 'rounded-full bg-amber-100 px-2.5 py-1 text-xs text-amber-700'
                    }
                  >
                    {variant.stock} left
                  </span>
                </li>
              ))
            )}
          </ul>
        </section>
        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl">Recent sales</h2>
            <Link to="/admin/history" className="text-xs underline decoration-gold decoration-2 underline-offset-4">
              History
            </Link>
          </div>
          <ul className="mt-3 divide-y divide-ink/5">
            {recent.length === 0 ? (
              <li className="py-6 text-center text-sm text-ink/40">No sales yet - record your first one.</li>
            ) : (
              recent.map((sale) => (
                <li key={sale.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <div>
                    <p className="font-medium">{sale.productName}</p>
                    <p className="text-xs text-ink/40">
                      {sale.size} · {sale.color} · qty {sale.qty}
                    </p>
                  </div>
                  <span className="font-medium">{formatRWF(sale.total)}</span>
                </li>
              ))
            )}
          </ul>
        </section>
      </div>
      <section className="grid gap-3 sm:grid-cols-3">
        {[
          { to: '/admin/products/new', title: 'Add a product', text: 'Grow the rack with a new piece.' },
          { to: '/admin/sales', title: 'Record a sale', text: 'Stock updates automatically.' },
          { to: '/admin/reports', title: 'See reports', text: 'Revenue, profit and best sellers.' },
        ].map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className="rounded-2xl border border-ink/10 bg-white/70 p-5 transition hover:border-gold hover:bg-gold/5"
          >
            <p className="font-display text-lg">{action.title}</p>
            <p className="mt-1 text-xs text-ink/45">{action.text}</p>
          </Link>
        ))}
      </section>
      <div className="flex flex-col gap-3 rounded-2xl border border-dashed border-ink/15 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium">Reset demo data</p>
          <p className="text-xs text-ink/40">Restore the seeded products, sales and restocks.</p>
        </div>
        <button
          type="button"
          onClick={() => setResetOpen(true)}
          className="rounded-full border border-ink/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-red-600 transition hover:border-red-300 hover:bg-red-50"
        >
          Reset
        </button>
      </div>

      <ConfirmDialog
        open={resetOpen}
        title="Reset demo data?"
        message="This replaces all products, sales and restocks with the original demo data."
        confirmLabel="Reset"
        onCancel={() => setResetOpen(false)}
        onConfirm={() => {
          resetDemoData();
          setResetOpen(false);
        }}
      />
    </div>
  );
}
