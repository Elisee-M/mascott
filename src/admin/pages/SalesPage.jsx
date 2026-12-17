import PageHeader from '../PageHeader';
import SaleForm from '../SaleForm';
import { useSales } from '../../hooks/useStore';
import { formatDateTime, formatRWF } from '../../lib/utils';

export default function SalesPage() {
  const sales = useSales();
  const recent = sales.slice(0, 8);

  return (
    <div>
      <PageHeader
        eyebrow="Stock out"
        title="Record a sale"
        description="Sell a piece and keep stock in sync."
      />
      <div className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
        <SaleForm />
        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
          <h2 className="font-display text-xl">Recent sales</h2>
          {recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink/40">
              No sales yet - record your first one with the form.
            </p>
          ) : (
          <ul className="mt-3 divide-y divide-ink/5">
            {recent.map((sale) => (
              <li key={sale.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-medium">{sale.productName}</p>
                  <p className="text-xs text-ink/40">
                    {sale.size} · {sale.color} · qty {sale.qty} · {formatDateTime(sale.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-medium">{formatRWF(sale.total)}</p>
                  <p className="text-xs text-emerald-700">+{formatRWF(sale.profit)}</p>
                </div>
              </li>
            ))}
          </ul>
          )}
        </section>
      </div>
    </div>
  );
}
