import { Link } from 'react-router-dom';
import PageHeader from '../PageHeader';
import StatCard from '../StatCard';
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

      {/* dashboard:panels */}
      {/* dashboard:actions */}
    </div>
  );
}
