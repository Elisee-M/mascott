import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../lib/constants';
import { validateProduct } from '../lib/validation';
import Field, { inputClass } from './Field';
import ImageUploader from './ImageUploader';
import VariantsEditor from './VariantsEditor';

export default function ProductForm({ initial, onSubmit, submitLabel = 'Save product' }) {
  const navigate = useNavigate();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateProduct(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSaving(true);
    try {
      onSubmit({
        ...values,
        price: Number(values.price),
        buyPrice: Number(values.buyPrice),
        variants: values.variants.map((variant) => ({ ...variant, stock: Number(variant.stock) })),
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <div className="space-y-6">
        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
          <h2 className="font-display text-xl">Product details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Name" error={errors.name} className="sm:col-span-2">
              <input
                value={values.name}
                onChange={(event) => update('name', event.target.value)}
                placeholder="Vintage denim jacket"
                className={inputClass}
              />
            </Field>
            <Field label="Category" error={errors.category}>
              <select
                value={values.category}
                onChange={(event) => update('category', event.target.value)}
                className={inputClass}
              >
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Description" className="sm:col-span-2" hint="A short story about the piece.">
              <textarea
                rows={3}
                value={values.description}
                onChange={(event) => update('description', event.target.value)}
                placeholder="Soft, broken-in denim with a relaxed fit."
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
          <h2 className="font-display text-xl">Pricing</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Selling price (RWF)" error={errors.price}>
              <input
                type="number"
                min="0"
                value={values.price}
                onChange={(event) => update('price', event.target.value)}
                placeholder="25000"
                className={inputClass}
              />
            </Field>
            <Field label="Buying price (RWF)" error={errors.buyPrice} hint="Only staff can see this.">
              <input
                type="number"
                min="0"
                value={values.buyPrice}
                onChange={(event) => update('buyPrice', event.target.value)}
                placeholder="8000"
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5 sm:p-6">
          <VariantsEditor
            variants={values.variants}
            onChange={(variants) => update('variants', variants)}
            error={errors.variants}
          />
        </section>
      </div>

      <aside className="space-y-6">
        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
          <h2 className="font-display text-lg">Photos</h2>
          <div className="mt-3">
            <ImageUploader images={values.images} onChange={(images) => update('images', images)} />
          </div>
        </section>

        <section className="rounded-2xl border border-ink/10 bg-white/70 p-5">
          <label className="flex items-center justify-between gap-3 text-sm">
            <span>Feature on homepage</span>
            <input
              type="checkbox"
              checked={values.featured}
              onChange={(event) => update('featured', event.target.checked)}
              className="h-4 w-4 accent-gold"
            />
          </label>
          <div className="mt-4 flex flex-col gap-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-full bg-ink px-5 py-3 text-sm font-medium text-cream transition hover:bg-gold hover:text-ink disabled:opacity-50"
            >
              {saving ? 'Saving...' : submitLabel}
            </button>
            <button
              type="button"
              onClick={() => navigate('/admin/products')}
              className="rounded-full border border-ink/15 px-5 py-3 text-sm font-medium transition hover:border-ink"
            >
              Cancel
            </button>
          </div>
        </section>
      </aside>
    </form>
  );
}
