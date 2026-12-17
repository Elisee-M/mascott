import { useState } from 'react';
import { useProducts } from '../hooks/useStore';
import Field, { inputClass } from './Field';
import { variantLabel } from '../lib/catalog';
import { formatRWF } from '../lib/utils';
import { recordRestock } from '../lib/db';

export default function RestockForm() {
  const products = useProducts();
  const [productId, setProductId] = useState('');
  const [variantId, setVariantId] = useState('');
  const [unitCost, setUnitCost] = useState('');
  const [qty, setQty] = useState('1');
  const [note, setNote] = useState('');
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState('');

  const product = products.find((item) => item.id === productId) || null;
  const variant = product ? product.variants.find((item) => item.id === variantId) || null : null;

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = {};
    if (!product) nextErrors.product = 'Choose a product.';
    if (!variant) nextErrors.variant = 'Choose a size and color.';
    if (!Number.isFinite(Number(qty)) || Number(qty) < 1) nextErrors.qty = 'Quantity must be at least 1.';
    if (!Number.isFinite(Number(unitCost)) || Number(unitCost) < 0) {
      nextErrors.unitCost = 'Cost cannot be negative.';
    }
    setErrors(nextErrors);
    setSuccess('');
    if (Object.keys(nextErrors).length > 0) return;
    try {
      const restock = recordRestock({ productId, variantId, qty: Number(qty), unitCost: Number(unitCost), note });
      setSuccess('Added ' + restock.qty + ' to ' + restock.productName + '.');
      setQty('1');
      setNote('');
      setVariantId('');
    } catch (err) {
      setErrors({ form: err.message });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
      <h2 className="font-display text-xl">Add stock</h2>
      <p className="mt-1 text-xs text-ink/40">Restock a size and color when new pieces arrive.</p>
      <div className="mt-4 space-y-4">
        <Field label="Product" error={errors.product}>
          <select
            value={productId}
            onChange={(event) => {
              const next = products.find((item) => item.id === event.target.value);
              setProductId(event.target.value);
              setVariantId('');
              setUnitCost(next ? String(next.buyPrice) : '');
            }}
            className={inputClass}
          >
            <option value="">Choose a product...</option>
            {products.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Size & color" error={errors.variant} hint={product ? undefined : 'Pick a product first.'}>
          <select
            value={variantId}
            onChange={(event) => setVariantId(event.target.value)}
            disabled={!product}
            className={inputClass}
          >
            <option value="">Choose a size and color...</option>
            {(product ? product.variants : []).map((item) => (
              <option key={item.id} value={item.id}>
                {variantLabel(item)} · {item.stock} in stock
              </option>
            ))}
          </select>
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Quantity" error={errors.qty}>
            <input
              type="number"
              min="1"
              value={qty}
              onChange={(event) => setQty(event.target.value)}
              className={inputClass}
            />
          </Field>
          <Field label="Unit cost (RWF)" error={errors.unitCost} hint="Buying price per item.">
            <input
              type="number"
              min="0"
              value={unitCost}
              onChange={(event) => setUnitCost(event.target.value)}
              className={inputClass}
            />
          </Field>
        </div>
        <Field label="Note (optional)">
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Supplier delivery"
            className={inputClass}
          />
        </Field>
        <div className="flex justify-between rounded-xl bg-sand/60 p-4 text-sm">
          <span className="text-ink/50">Total cost</span>
          <span className="font-medium">{formatRWF((Number(unitCost) || 0) * (Number(qty) || 0))}</span>
        </div>
        {errors.form && <p className="text-sm text-red-600">{errors.form}</p>}
        {success && <p className="text-sm text-emerald-700">{success}</p>}
        <button
          type="submit"
          className="w-full rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition hover:bg-gold hover:text-ink"
        >
          Add stock
        </button>
      </div>
    </form>
  );
}
