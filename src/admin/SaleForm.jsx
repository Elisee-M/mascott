import { useState } from 'react';
import { useProducts } from '../hooks/useStore';
import { formatRWF } from '../lib/utils';
import Field, { inputClass } from './Field';

export default function SaleForm() {
  const products = useProducts();
  const [productId, setProductId] = useState('');
  const [variantId, setVariantId] = useState('');

  const product = products.find((item) => item.id === productId) || null;

  return (
    <form className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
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
        {/* sale:variant */}
        {/* sale:qty */}
        {/* sale:customer */}
        {/* sale:total */}
        {/* sale:actions */}
      </div>
    </form>
  );
}
