import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';
import ProductImage from '../components/ui/ProductImage';
import { useProduct } from '../hooks/useStore';
import { placeOrder } from '../lib/db';
import { formatRWF, whatsappLink } from '../lib/utils';

const inputClass =
  'w-full rounded-xl border border-ink/10 bg-cream px-4 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20';

function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">{label}</span>
      <div className="mt-1.5">{children}</div>
      {hint && <span className="mt-1 block text-xs text-ink/40">{hint}</span>}
    </label>
  );
}

export default function OrderPage() {
  const { id } = useParams();
  const product = useProduct(id);
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [variantId, setVariantId] = useState('');
  const [qty, setQty] = useState('1');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null);

  useEffect(() => {
    if (!product) return;
    const first = product.variants.find((variant) => variant.stock > 0) || product.variants[0];
    setVariantId(first ? first.id : '');
  }, [product?.id]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <EmptyState
          title="Product not found"
          message="This piece may have been removed from the rack."
          action={
            <Link
              to="/shop"
              className="rounded-full bg-ink px-5 py-2.5 text-xs font-medium uppercase tracking-wider text-cream"
            >
              Back to shop
            </Link>
          }
        />
      </div>
    );
  }

  const variant = product.variants.find((item) => item.id === variantId) || null;
  const quantity = Number(qty) || 0;
  const total = product.price * quantity;

  function handleSubmit(event) {
    event.preventDefault();
    setError('');
    try {
      const order = placeOrder({
        productId: product.id,
        variantId,
        customerName,
        phone,
        qty: quantity,
        note,
      });
      setPlaced(order);
    } catch (err) {
      setError(err.message);
    }
  }

  if (placed) {
    const message = [
      'Hi MASCOTT Store! I just placed an order:',
      placed.productName,
      placed.size ? 'Size: ' + placed.size : '',
      placed.color ? 'Color: ' + placed.color : '',
      'Quantity: ' + placed.qty,
      'Total: ' + formatRWF(placed.total),
      'Name: ' + placed.customerName,
      'Phone: ' + placed.phone,
      placed.note ? 'Note: ' + placed.note : '',
    ]
      .filter(Boolean)
      .join('\n');

    return (
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-ink/10 bg-white/70 p-8 text-center">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 font-display text-xl text-gold">
            ✓
          </span>
          <h1 className="mt-4 font-display text-3xl">Order received</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/55">
            Thanks {placed.customerName} - your order for {placed.productName} is saved. The store
            will call you on {placed.phone} to confirm.
          </p>
          <p className="mt-4 font-display text-2xl">{formatRWF(placed.total)}</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition hover:bg-gold hover:text-ink"
            >
              Send on WhatsApp
            </a>
            <Link
              to="/shop"
              className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-sm font-medium transition hover:border-ink"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-ink/40">
        <Link to="/shop" className="hover:text-ink">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <Link to={'/product/' + product.id} className="hover:text-ink">
          {product.name}
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink/70">Order</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-[300px_1fr]">
        <aside className="h-fit rounded-2xl border border-ink/10 bg-white/60 p-4">
          <div className="aspect-[3/4] overflow-hidden rounded-xl bg-sand">
            <ProductImage src={product.images[0]} alt={product.name} />
          </div>
          <h2 className="mt-3 font-display text-xl">{product.name}</h2>
          <p className="text-xs uppercase tracking-[0.2em] text-ink/40">{product.category}</p>
          <p className="mt-2 text-sm font-semibold">{formatRWF(product.price)}</p>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6"
        >
          <h1 className="font-display text-2xl">Place an order</h1>
          <p className="mt-1 text-xs text-ink/40">
            Fill this short form and the store will call you to confirm.
          </p>

          <div className="mt-5 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Your name">
                <input
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                  placeholder="Aline"
                  required
                  className={inputClass}
                />
              </Field>
              <Field label="Phone number">
                <input
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="078 000 0000"
                  required
                  className={inputClass}
                />
              </Field>
            </div>

            <Field label="Size & color" hint="Leave it on 'Not sure yet' and we will help you.">
              <select
                value={variantId}
                onChange={(event) => setVariantId(event.target.value)}
                className={inputClass}
              >
                <option value="">Not sure yet</option>
                {product.variants.map((item) => (
                  <option key={item.id} value={item.id} disabled={item.stock === 0}>
                    {item.size} · {item.color}
                    {item.stock === 0 ? ' (sold out)' : ' · ' + item.stock + ' in stock'}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              label="Quantity"
              hint={variant ? variant.stock + ' available in this size and color' : undefined}
            >
              <input
                type="number"
                min="1"
                max={variant ? variant.stock : undefined}
                value={qty}
                onChange={(event) => setQty(event.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="Note (optional)">
              <input
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="Gift wrap, preferred pickup time..."
                className={inputClass}
              />
            </Field>

            <div className="flex items-center justify-between rounded-xl bg-sand/60 p-4 text-sm">
              <span className="text-ink/50">Total</span>
              <span className="font-medium">{formatRWF(total)}</span>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition hover:bg-gold hover:text-ink"
            >
              Submit order
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
