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

  return (
    <div>
      <PageHeader
        eyebrow="Insights"
        title="Reports"
        description="Revenue, profit and best sellers for the period you choose."
      />
      {/* reports:ranges */}
      {/* reports:body */}
    </div>
  );
}
