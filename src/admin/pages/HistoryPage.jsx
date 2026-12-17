import { useState } from 'react';
import PageHeader from '../PageHeader';
import { useRestocks, useSales } from '../../hooks/useStore';
import { cx, formatDateTime, formatRWF } from '../../lib/utils';
import SearchInput from '../../components/public/SearchInput';

const tabs = [
  { id: 'sales', label: 'Sales' },
  { id: 'restocks', label: 'Restocks' },
];

export default function HistoryPage() {
  const sales = useSales();
  const restocks = useRestocks();
  const [tab, setTab] = useState('sales');
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const filteredSales = sales.filter((sale) => !term || sale.productName.toLowerCase().includes(term));
  const filteredRestocks = restocks.filter(
    (restock) => !term || restock.productName.toLowerCase().includes(term),
  );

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

      <div className="mt-4 max-w-md">
        <SearchInput value={query} onChange={setQuery} placeholder="Search by product..." />
      </div>

      {tab === 'sales' ? (
        <section className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-white/70 p-5">
          <h2 className="font-display text-xl">Sales</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-ink/10 text-[10px] uppercase tracking-[0.2em] text-ink/40">
                <tr>
                  <th className="py-2 pr-3 font-medium">Product</th>
                  <th className="py-2 pr-3 font-medium">Date</th>
                  <th className="py-2 pr-3 font-medium">Qty</th>
                  <th className="py-2 pr-3 font-medium">Total</th>
                  <th className="py-2 font-medium">Profit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {filteredSales.map((sale) => (
                  <tr key={sale.id}>
                    <td className="py-3 pr-3">
                      <p className="font-medium">{sale.productName}</p>
                      <p className="text-xs text-ink/40">
                        {sale.size} · {sale.color}
                      </p>
                    </td>
                    <td className="py-3 pr-3 text-xs text-ink/50">{formatDateTime(sale.createdAt)}</td>
                    <td className="py-3 pr-3">{sale.qty}</td>
                    <td className="py-3 pr-3">{formatRWF(sale.total)}</td>
                    <td className="py-3 text-emerald-700">+{formatRWF(sale.profit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-white/70 p-5">
          <h2 className="font-display text-xl">Restocks</h2>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="border-b border-ink/10 text-[10px] uppercase tracking-[0.2em] text-ink/40">
                <tr>
                  <th className="py-2 pr-3 font-medium">Product</th>
                  <th className="py-2 pr-3 font-medium">Date</th>
                  <th className="py-2 pr-3 font-medium">Qty</th>
                  <th className="py-2 pr-3 font-medium">Unit cost</th>
                  <th className="py-2 font-medium">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/5">
                {filteredRestocks.map((restock) => (
                  <tr key={restock.id}>
                    <td className="py-3 pr-3">
                      <p className="font-medium">{restock.productName}</p>
                      <p className="text-xs text-ink/40">
                        {restock.size} · {restock.color}
                      </p>
                    </td>
                    <td className="py-3 pr-3 text-xs text-ink/50">{formatDateTime(restock.createdAt)}</td>
                    <td className="py-3 pr-3">+{restock.qty}</td>
                    <td className="py-3 pr-3">{formatRWF(restock.unitCost)}</td>
                    <td className="py-3">{formatRWF(restock.totalCost)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
