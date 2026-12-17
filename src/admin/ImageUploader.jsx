import { useRef, useState } from 'react';
import ProductImage from '../components/ui/ProductImage';
import { compressImage } from '../lib/image';

export default function ImageUploader({ images, onChange, max = 4 }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function handleFiles(event) {
    const files = [...event.target.files];
    event.target.value = '';
    if (!files.length) return;
    setError('');
    setBusy(true);
    try {
      const remaining = max - images.length;
      if (remaining <= 0) throw new Error('You can add up to ' + max + ' images.');
      const compressed = [];
      for (const file of files.slice(0, remaining)) {
        compressed.push(await compressImage(file));
      }
      onChange([...images, ...compressed]);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        {images.map((image, index) => (
          <div key={index} className="group relative h-24 w-20 overflow-hidden rounded-xl bg-sand">
            <ProductImage src={image} alt={'Product image ' + (index + 1)} />
            <button
              type="button"
              onClick={() => onChange(images.filter((_, item) => item !== index))}
              aria-label={'Remove image ' + (index + 1)}
              className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-ink/80 text-xs text-cream transition hover:bg-red-600"
            >
              ×
            </button>
          </div>
        ))}
        {images.length < max && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="flex h-24 w-20 flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-ink/20 text-[10px] uppercase tracking-wider text-ink/40 transition hover:border-gold hover:text-gold disabled:opacity-50"
          >
            <span className="text-lg">{busy ? '…' : '+'}</span>
            <span>{busy ? 'Saving' : 'Add'}</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFiles}
        className="hidden"
      />
      {error && <p className="mt-2 text-xs text-red-600">{error}</p>}
      <p className="mt-2 text-xs text-ink/40">Images are compressed automatically before saving.</p>
    </div>
  );
}
