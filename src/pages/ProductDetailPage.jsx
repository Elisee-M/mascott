import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import ImageGallery from '../components/public/ImageGallery';
import ProductGrid from '../components/public/ProductGrid';
import EmptyState from '../components/ui/EmptyState';
import SectionHeading from '../components/ui/SectionHeading';
import { useProduct, useProducts } from '../hooks/useStore';
import { availableColors, colorsForSize, isSoldOut, stockFor } from '../lib/catalog';
import { formatRWF, whatsappLink } from '../lib/utils';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = useProduct(id);
  const products = useProducts();
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');

  useEffect(() => {
    if (!product) return;
    const first = product.variants.find((variant) => variant.stock > 0) || product.variants[0];
    setSize(first ? first.size : '');
    setColor(first ? first.color : '');
  }, [product?.id]);

  const related = useMemo(
    () =>
      products
        .filter((item) => item.id !== id && item.category === product?.category)
        .slice(0, 4),
    [products, id, product?.category],
  );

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

  const sizes = [...new Set(product.variants.map((variant) => variant.size))];
  const colors = size ? colorsForSize(product, size) : availableColors(product);
  const activeColor = colors.includes(color) ? color : colors[0] || '';
  const soldOut = isSoldOut(product);
  const stock = stockFor(product, size, activeColor);

  const message = [
    'Hi MASCOTT Store! I would like to order:',
    product.name,
    size ? 'Size: ' + size : '',
    activeColor ? 'Color: ' + activeColor : '',
    'Price: ' + formatRWF(product.price),
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-6 text-xs text-ink/40">
        <Link to="/" className="hover:text-ink">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link to="/shop" className="hover:text-ink">
          Shop
        </Link>
        <span className="mx-2">/</span>
        <span className="text-ink/70">{product.name}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <ImageGallery images={product.images} alt={product.name} />

        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            {product.category}
          </p>
          <h1 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-4 font-display text-2xl">{formatRWF(product.price)}</p>
          <p className="mt-5 text-sm leading-relaxed text-ink/60">{product.description}</p>

          <div className="mt-8 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">Size</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {sizes.map((option) => {
                  const optionStock = stockFor(product, option);
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={optionStock === 0}
                      onClick={() => setSize(option)}
                      className={[
                        'rounded-full border px-4 py-2 text-sm transition',
                        size === option ? 'border-ink bg-ink text-cream' : 'border-ink/15 hover:border-ink',
                        optionStock === 0 ? 'cursor-not-allowed opacity-40 line-through' : '',
                      ].join(' ')}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-ink/50">Color</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {colors.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setColor(option)}
                    className={[
                      'rounded-full border px-4 py-2 text-sm transition',
                      activeColor === option ? 'border-ink bg-ink text-cream' : 'border-ink/15 hover:border-ink',
                    ].join(' ')}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span
                className={
                  soldOut || stock === 0
                    ? 'font-medium text-red-600'
                    : 'font-medium text-emerald-700'
                }
              >
                {soldOut ? 'Sold out' : stock === 0 ? 'Sold out in this size and color' : stock + ' available'}
              </span>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            to={'/order/' + product.id}
            className="inline-flex items-center justify-center rounded-full bg-ink px-6 py-3 text-sm font-medium text-cream transition hover:bg-gold hover:text-ink"
          >
            Order
          </Link>
          {soldOut || stock === 0 ? (
            <button
              type="button"
              disabled
              className="inline-flex cursor-not-allowed items-center justify-center rounded-full border border-ink/10 px-6 py-3 text-sm font-medium text-ink/40"
            >
              Sold Out
            </button>
          ) : (
            <a
              href={whatsappLink(message)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-medium transition hover:border-ink"
            >
              Order on WhatsApp
            </a>
          )}
          <a
            href="tel:+250781175223"
            className="inline-flex items-center justify-center rounded-full border border-ink/15 px-6 py-3 text-sm font-medium transition hover:border-ink"
          >
            Call the store
          </a>
        </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <SectionHeading eyebrow="Keep browsing" title="You may also like" />
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
