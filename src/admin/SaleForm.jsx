import { useState } from 'react';
import { useProducts } from '../hooks/useStore';
import { formatRWF } from '../lib/utils';
import { variantLabel } from '../lib/catalog';
import Field, { inputClass } from './Field';
import { recordSale } from '../lib/db';

export default function SaleForm() {
  const products = useProducts();
  const [productId, setProductId] = useState('');
  const [variantId, setVariantId] = useState('');
  const [qty, setQty] = useState('1');
  const [customer, setCustomer] = useState('');
  const [note, setNote] = useState('');

  const product = products.find((item) => item.id === productId) || null;
  const variant = product ? product.variants.find((item) => item.id === variantId) || null : null;
  const quantity = Number(qty) || 0;
  const total = product ? product.price * quantity : 0;
  const available = variant ? variant.stock : 0;
  const overStock = quantity > available;
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    try {
      const sale = recordSale({ productId, variantId, qty: quantity, customer, note });
      setSuccess('Sale recorded: ' + sale.productName + ' · ' + formatRWF(sale.total));
      setVariantId('');
      setQty('1');
      setCustomer('');
      setNote('');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
      <h2 className="font-display text-xl">New sale</h2>
      <p className="mt-1 text-xs text-ink/40">Stock is reduced automatically when you save.</p>
      <div className="mt-4 space-y-4">
        <Field label="Product">
          <select
            value={productId}
            onChange={(event) => {
              setProductId(event.target.value);
              setVariantId('');
            }}
            className={inputClass}
          >
            <option value="">Choose a product...</option>
            {products.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} · {formatRWF(item.price)}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Size & color" hint={product ? undefined : 'Pick a product first.'}>
          <select
            value={variantId}
            onChange={(event) => setVariantId(event.target.value)}
            disabled={!product}
            className={inputClass}
          >
            <option value="">Choose a size and color...</option>
            {(product ? product.variants : []).map((item) => (
              <option key={item.id} value={item.id} disabled={item.stock === 0}>
                {variantLabel(item)} · {item.stock === 0 ? 'sold out' : item.stock + ' in stock'}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Quantity" hint={variant ? variant.stock + ' available' : undefined}>
          <input
            type="number"
            min="1"
            max={variant ? variant.stock : undefined}
            value={qty}
            onChange={(event) => setQty(event.target.value)}
            className={inputClass}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Customer (optional)">
            <input
              value={customer}
              onChange={(event) => setCustomer(event.target.value)}
              placeholder="Aline"
              className={inputClass}
            />
          </Field>
          <Field label="Note (optional)">
            <input
              value={note}
              onChange={(event) => setNote(event.target.value)}
              placeholder="Gift wrap"
              className={inputClass}
            />
          </Field>
        </div>
        <div className="rounded-xl bg-sand/60 p-4 text-sm">
          <div className="flex justify-between">
            <span className="text-ink/50">Unit price</span>
            <span>{formatRWF(product ? product.price : 0)}</span>
          </div>
          {overStock && variant && (
            <p className="mt-1 text-xs text-red-600">Only {available} available in this size and color.</p>
          )}
          <div className="mt-1 flex justify-between font-medium">
            <span>Total</span>
            <span>{formatRWF(total)}</span>
          </div>
        </div>
        {error && <p className="text-sm text-red-600">{error}</p>}
        {success && <p className="text-sm text-emerald-700">{success}</p>}
        <button
          type="submit"
          disabled={!product || !variant || overStock || quantity < 1}
          className="w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition hover:bg-gold hover:text-ink disabled:cursor-not-allowed disabled:opacity-40"
        >
          Record sale
        </button>
      </div>
    </form>
  );
}
