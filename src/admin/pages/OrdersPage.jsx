import { useState } from 'react';
import EmptyState from '../../components/ui/EmptyState';
import { useOrders } from '../../hooks/useStore';
import { deleteOrder, setOrderStatus } from '../../lib/db';
import { formatDateTime, formatRWF } from '../../lib/utils';
import ConfirmDialog from '../ConfirmDialog';
import PageHeader from '../PageHeader';

const tabs = [
  { id: 'new', label: 'New' },
  { id: 'done', label: 'Done' },
  { id: 'all', label: 'All' },
];

const emptyMessages = {
  new: 'New orders placed from the storefront will appear here.',
  done: 'Orders you finish will move here.',
  all: 'No orders yet - share the shop link and they will land here.',
};

export default function OrdersPage() {
  const orders = useOrders();
  const [tab, setTab] = useState('new');
  const [pendingDelete, setPendingDelete] = useState(null);

  const newCount = orders.filter((order) => order.status === 'new').length;
  const filtered = tab === 'all' ? orders : orders.filter((order) => order.status === tab);

  return (
    <div>
      <PageHeader
        eyebrow="Customer orders"
        title="Orders"
        description="Requests from the storefront - call the customer, then mark them done."
        action={
          <span className="rounded-full bg-gold/15 px-4 py-2 text-xs font-medium text-gold">
            {newCount} new
          </span>
        }
      />

      <div className="mt-6 flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={
              tab === item.id
                ? 'rounded-full bg-ink px-4 py-2 text-xs font-medium uppercase tracking-wider text-cream'
                : 'rounded-full border border-ink/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ink/60 transition hover:border-ink'
            }
          >
            {item.label}
            {item.id === 'new' && newCount ? ' (' + newCount + ')' : ''}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {filtered.length === 0 ? (
          <EmptyState
            title={orders.length ? 'Nothing in this list' : 'No orders yet'}
            message={emptyMessages[tab]}
          />
        ) : (
          <ul className="space-y-3">
            {filtered.map((order) => (
              <li
                key={order.id}
                className="rounded-2xl border border-ink/10 bg-white/70 p-4 sm:p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{order.customerName}</p>
                    <p className="text-xs text-ink/40">
                      {order.phone} · {formatDateTime(order.createdAt)}
                    </p>
                  </div>
                  <span
                    className={
                      order.status === 'new'
                        ? 'rounded-full bg-gold/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-gold'
                        : 'rounded-full bg-ink/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-ink/40'
                    }
                  >
                    {order.status === 'new' ? 'New' : 'Done'}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-sand/60 px-4 py-3 text-sm">
                  <div>
                    <p className="font-medium">{order.productName}</p>
                    <p className="text-xs text-ink/50">
                      {[order.size, order.color].filter(Boolean).join(' · ') ||
                        'Size to confirm'}{' '}
                      · qty {order.qty}
                    </p>
                  </div>
                  <p className="font-medium">{formatRWF(order.total)}</p>
                </div>

                {order.note && <p className="mt-2 text-xs text-ink/50">Note: {order.note}</p>}

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={'tel:' + order.phone.replace(/\s+/g, '')}
                    className="rounded-full border border-ink/15 px-3 py-1.5 text-xs transition hover:border-ink"
                  >
                    Call
                  </a>
                  <button
                    type="button"
                    onClick={() =>
                      setOrderStatus(order.id, order.status === 'new' ? 'done' : 'new')
                    }
                    className="rounded-full border border-ink/15 px-3 py-1.5 text-xs transition hover:border-ink"
                  >
                    {order.status === 'new' ? 'Mark done' : 'Reopen'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPendingDelete(order)}
                    className="rounded-full px-3 py-1.5 text-xs text-red-600 transition hover:bg-red-50"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete order?"
        message={
          pendingDelete
            ? 'This will permanently remove the order from ' + pendingDelete.customerName + '.'
            : ''
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          if (!pendingDelete) return;
          deleteOrder(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </div>
  );
}
