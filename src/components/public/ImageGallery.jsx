import { useState } from 'react';
import { cx } from '../../lib/utils';
import ProductImage from '../ui/ProductImage';

export default function ImageGallery({ images = [], alt = '' }) {
  const [active, setActive] = useState(0);
  const list = images.length ? images : [''];
  const current = list[Math.min(active, list.length - 1)];

  return (
    <div className="space-y-3">
      <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-sand">
        <ProductImage src={current} alt={alt} />
      </div>
      {list.length > 1 && (
        <div className="flex gap-3">
          {list.map((image, index) => (
            <button
              key={image + index}
              type="button"
              onClick={() => setActive(index)}
              aria-label={'View image ' + (index + 1)}
              className={cx(
                'h-20 w-16 overflow-hidden rounded-xl border-2 bg-sand transition',
                index === active
                  ? 'border-gold'
                  : 'border-transparent opacity-60 hover:opacity-100',
              )}
            >
              <ProductImage src={image} alt={alt + ' thumbnail ' + (index + 1)} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
