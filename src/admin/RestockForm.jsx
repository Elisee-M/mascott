import { useState } from 'react';
import { useProducts } from '../hooks/useStore';
import Field, { inputClass } from './Field';
import { variantLabel } from '../lib/catalog';
import { formatRWF } from '../lib/utils';

export default function RestockForm() {
  const products = useProducts();
  const [productId, setProductId] = useState('');
  const [variantId, setVariantId] = useState('');
  const [unitCost, setUnitCost] = useState('');
  const [qty, setQty] = useState('1');
  const [note, setNote] = useState('');

  const product = products.find((item) => item.id === productId) || null;
  const variant = product ? product.variants.find((item) => item.id === variantId) || null : null;

  return (
    <form className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
      <h2 className="font-display text-xl">Add stock</h2>
      <p className="mt-1 text-xs text-ink/40">Restock a size and color when new pieces arrive.</p>
      <div className="mt-4 space-y-4">
        <Field label="Product">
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
        <Field label="Size & color" hint={product ? undefined : 'Pick a product first.'}>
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
        {/* restock:submit */}
      </div>
    </form>
  );
}
