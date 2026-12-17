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
          {/* reports:body-inner */}
        </div>
      )}
    </div>
  );
}
