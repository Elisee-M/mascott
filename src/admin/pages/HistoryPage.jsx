import { useState } from 'react';
import PageHeader from '../PageHeader';
import { useRestocks, useSales } from '../../hooks/useStore';
import { cx } from '../../lib/utils';

const tabs = [
  { id: 'sales', label: 'Sales' },
  { id: 'restocks', label: 'Restocks' },
];

export default function HistoryPage() {
  const sales = useSales();
  const restocks = useRestocks();
  const [tab, setTab] = useState('sales');

  return (
    <div>
      <PageHeader eyebrow="Ledger" title="History" description="Every sale and restock in one place." />

      <div className="mt-6 flex gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cx(
              'rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider transition',
              tab === item.id
                ? 'border-ink bg-ink text-cream'
                : 'border-ink/15 text-ink/60 hover:border-ink/40 hover:text-ink',
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* history:content */}
    </div>
  );
}
