import { useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../../components/ui/EmptyState';
import { useSales } from '../../hooks/useStore';
import {
  bestSellers,
  categoryBreakdown,
  salesByDay,
  salesInRange,
  summarizeSales,
} from '../../lib/analytics';
import { formatRWF } from '../../lib/utils';
import PageHeader from '../PageHeader';
import StatCard from '../StatCard';

const ranges = [
  { id: 'today', label: 'Today', days: 1 },
  { id: '7', label: '7 days', days: 7 },
  { id: '30', label: '30 days', days: 30 },
  { id: 'all', label: 'All time', days: 0 },
];

export default function ReportsPage() {
  const sales = useSales();
  const [range, setRange] = useState('7');
  const activeRange = ranges.find((item) => item.id === range) || ranges[1];
  const rangeSales = salesInRange(sales, activeRange.days);
  const summary = summarizeSales(rangeSales);
  const margin = summary.revenue > 0 ? Math.round((summary.profit / summary.revenue) * 100) : 0;
  const sellers = bestSellers(rangeSales, 5);
  const categories = categoryBreakdown(rangeSales);
  const maxCategory = categories.length ? categories[0].revenue : 0;
  const daily = salesByDay(rangeSales, activeRange.days === 0 ? 14 : Math.min(activeRange.days, 14));
  const maxDay = Math.max(...daily.map((day) => day.total), 1);

  return (
    <div>
      <PageHeader
        eyebrow="Insights"
        title="Reports"
        description="Revenue, profit and best sellers for the period you choose."
      />
      <div className="mt-6 flex flex-wrap gap-2">
        {ranges.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setRange(item.id)}
            className={
              range === item.id
                ? 'rounded-full border border-ink bg-ink px-4 py-2 text-xs font-medium uppercase tracking-wider text-cream'
                : 'rounded-full border border-ink/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ink/60 transition hover:border-ink/40 hover:text-ink'
            }
          >
            {item.label}
          </button>
        ))}
      </div>
      {rangeSales.length === 0 ? (
        <div className="mt-6">
          <EmptyState
            title="No sales in this period"
            message="Try a wider date range, or record a sale to see your numbers grow."
            action={
              <Link
                to="/admin/sales"
                className="rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream"
              >
                Record a sale
              </Link>
            }
          />
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatCard label="Revenue" value={formatRWF(summary.revenue)} hint={summary.count + ' sales'} tone="gold" />
            <StatCard label="Profit" value={formatRWF(summary.profit)} hint={'Cost ' + formatRWF(summary.cost)} tone="dark" />
            <StatCard label="Units sold" value={summary.units} hint="Across all sizes" />
            <StatCard label="Margin" value={margin + '%'} hint="Profit / revenue" />
          </div>
          <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
            <h2 className="font-display text-xl">Best sellers</h2>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full min-w-[420px] text-left text-sm">
                <thead className="border-b border-ink/10 text-[10px] uppercase tracking-[0.2em] text-ink/40">
                  <tr>
                    <th className="py-2 pr-3 font-medium">#</th>
                    <th className="py-2 pr-3 font-medium">Product</th>
                    <th className="py-2 pr-3 font-medium">Units</th>
                    <th className="py-2 pr-3 font-medium">Revenue</th>
                    <th className="py-2 font-medium">Profit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/5">
                  {sellers.map((seller, index) => (
                    <tr key={seller.productId}>
                      <td className="py-2.5 pr-3 text-ink/40">{index + 1}</td>
                      <td className="py-2.5 pr-3 font-medium">{seller.name}</td>
                      <td className="py-2.5 pr-3">{seller.units}</td>
                      <td className="py-2.5 pr-3">{formatRWF(seller.revenue)}</td>
                      <td className="py-2.5 text-emerald-700">{formatRWF(seller.profit)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <div className="grid gap-6 lg:grid-cols-2">
            <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
              <h2 className="font-display text-xl">Revenue by category</h2>
              <ul className="mt-4 space-y-3">
                {categories.map((item) => (
                  <li key={item.category}>
                    <div className="flex justify-between text-sm">
                      <span>{item.category}</span>
                      <span className="text-ink/50">{formatRWF(item.revenue)}</span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-sand">
                      <div
                        className="h-full rounded-full bg-gold"
                        style={{ width: Math.round((item.revenue / maxCategory) * 100) + '%' }}
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </section>
            <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl">Daily revenue</h2>
                <span className="text-xs text-ink/40">Last {daily.length} days</span>
              </div>
              <div className="mt-5 flex h-36 items-end gap-2">
                {daily.map((day) => (
                  <div
                    key={day.date.toISOString()}
                    className="flex h-full flex-1 items-end"
                    title={formatRWF(day.total)}
                  >
                    <div
                      className="w-full rounded-t-md bg-ink/15 transition hover:bg-gold"
                      style={{ height: Math.max(4, Math.round((day.total / maxDay) * 100)) + '%' }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-2 flex gap-2">
                {daily.map((day) => (
                  <span
                    key={day.date.toISOString()}
                    className="flex-1 text-center text-[9px] uppercase tracking-wider text-ink/35"
                  >
                    {day.label}
                  </span>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}
    </div>
  );
}
