import PageHeader from '../PageHeader';
import RestockForm from '../RestockForm';
import { useRestocks } from '../../hooks/useStore';
import { formatDateTime, formatRWF } from '../../lib/utils';

export default function RestockPage() {
  const restocks = useRestocks();
  const recent = restocks.slice(0, 8);

  return (
    <div>
      <PageHeader
        eyebrow="Stock in"
        title="Restock"
        description="Add new stock and keep the buying price up to date."
      />
      <div className="mt-6 grid gap-6 lg:grid-cols-[420px_1fr]">
        <RestockForm />
        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
          <h2 className="font-display text-xl">Recent restocks</h2>
          {recent.length === 0 ? (
            <p className="py-8 text-center text-sm text-ink/40">No restocks yet - add stock with the form.</p>
          ) : (
          <ul className="mt-3 divide-y divide-ink/5">
            {recent.map((restock) => (
              <li key={restock.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                <div>
                  <p className="font-medium">{restock.productName}</p>
                  <p className="text-xs text-ink/40">
                    {restock.size} · {restock.color} · +{restock.qty} · {formatDateTime(restock.createdAt)}
                  </p>
                </div>
                <p className="font-medium">{formatRWF(restock.totalCost)}</p>
              </li>
            ))}
          </ul>
          )}
        </section>
      </div>
    </div>
  );
}
