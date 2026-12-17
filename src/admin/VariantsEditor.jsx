import { COLOR_PRESETS, SIZE_PRESETS } from '../lib/constants';
import { createId } from '../lib/db';
import { inputClass } from './Field';

const sizeOptions = [...SIZE_PRESETS.clothing, ...SIZE_PRESETS.jeans, ...SIZE_PRESETS.oneSize];

export default function VariantsEditor({ variants, onChange, error }) {
  function updateVariant(id, patch) {
    onChange(variants.map((variant) => (variant.id === id ? { ...variant, ...patch } : variant)));
  }

  function addVariant() {
    onChange([...variants, { id: createId('variant'), size: 'M', color: 'Black', stock: 1 }]);
  }

  function removeVariant(id) {
    onChange(variants.filter((variant) => variant.id !== id));
  }

  return (
    <div>
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-xl">Sizes, colors &amp; stock</h2>
          <p className="mt-1 text-xs text-ink/40">One row per size and color combination.</p>
        </div>
        <button
          type="button"
          onClick={addVariant}
          className="rounded-full border border-ink/15 px-4 py-2 text-xs font-medium uppercase tracking-wider transition hover:border-ink"
        >
          + Add row
        </button>
      </div>

      <div className="mt-4 space-y-3">
        {variants.map((variant) => (
          <div key={variant.id} className="grid grid-cols-2 gap-2 rounded-xl border border-ink/10 bg-cream p-3 sm:grid-cols-[1fr_1fr_100px_auto]">
            <input
              list="size-options"
              value={variant.size}
              onChange={(event) => updateVariant(variant.id, { size: event.target.value })}
              placeholder="Size"
              aria-label="Size"
              className={inputClass}
            />
            <input
              list="color-options"
              value={variant.color}
              onChange={(event) => updateVariant(variant.id, { color: event.target.value })}
              placeholder="Color"
              aria-label="Color"
              className={inputClass}
            />
            <input
              type="number"
              min="0"
              value={variant.stock}
              onChange={(event) => updateVariant(variant.id, { stock: event.target.value })}
              placeholder="Stock"
              aria-label="Stock"
              className={inputClass}
            />
            <button
              type="button"
              onClick={() => removeVariant(variant.id)}
              disabled={variants.length === 1}
              aria-label="Remove variant"
              className="rounded-xl px-3 py-2 text-xs text-red-600 transition hover:bg-red-50 disabled:opacity-30"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <datalist id="size-options">
        {sizeOptions.map((size) => (
          <option key={size} value={size} />
        ))}
      </datalist>
      <datalist id="color-options">
        {COLOR_PRESETS.map((color) => (
          <option key={color} value={color} />
        ))}
      </datalist>

      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
    </div>
  );
}
