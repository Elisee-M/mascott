import { useState } from 'react';
import PageHeader from '../PageHeader';
import { useRestocks, useSales } from '../../hooks/useStore';
import { cx, formatDateTime, formatRWF } from '../../lib/utils';
import SearchInput from '../../components/public/SearchInput';
import StatCard from '../StatCard';
import { summarizeSales } from '../../lib/analytics';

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
  const salesSummary = summarizeSales(filteredSales);
  const restockUnits = filteredRestocks.reduce((sum, restock) => sum + restock.qty, 0);
  const restockCost = filteredRestocks.reduce((sum, restock) => sum + restock.totalCost, 0);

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

      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        {tab === 'sales' ? (
          <>
            <StatCard label="Revenue" value={formatRWF(salesSummary.revenue)} tone="gold" />
            <StatCard label="Profit" value={formatRWF(salesSummary.profit)} tone="dark" />
            <StatCard label="Units sold" value={salesSummary.units} />
          </>
        ) : (
          <>
            <StatCard label="Restocks" value={filteredRestocks.length} />
            <StatCard label="Units added" value={restockUnits} tone="gold" />
            <StatCard label="Spent" value={formatRWF(restockCost)} tone="dark" />
          </>
        )}
      </div>

      <div className="mt-4 max-w-md">
        <SearchInput value={query} onChange={setQuery} placeholder="Search by product..." />
      </div>

      {tab === 'sales' ? (
        <section className="mt-6 overflow-hidden rounded-2xl border border-ink/10 bg-white/70 p-5">
          <h2 className="font-display text-xl">Sales</h2>
          {filteredSales.length === 0 ? (
            <p className="mt-3 rounded-xl border border-dashed border-ink/15 py-8 text-center text-sm text-ink/40">
              No sales match this search yet.
            </p>
          ) : (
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
          )}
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
                {filteredRestocks.length === 0 && (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-sm text-ink/40">
                      No restocks match this search yet.
                    </td>
                  </tr>
                )}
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
