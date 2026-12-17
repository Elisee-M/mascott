import { useState } from 'react';
import { useProducts } from '../hooks/useStore';
import Field, { inputClass } from './Field';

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
        {/* restock:variant */}
        {/* restock:qty */}
        {/* restock:note */}
        {/* restock:actions */}
      </div>
    </form>
  );
}
