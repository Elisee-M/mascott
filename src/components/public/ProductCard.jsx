import { Link } from 'react-router-dom';
import ProductImage from '../ui/ProductImage';
import { formatRWF } from '../../lib/utils';
import { isSoldOut, totalStock } from '../../lib/catalog';

export default function ProductCard({ product }) {
  const soldOut = isSoldOut(product);

  return (
    <div className="flex flex-col">
      <Link
        to={'/product/' + product.id}
        className="group block transition duration-300 hover:-translate-y-1"
      >
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
          <ProductImage
            src={product.images[0]}
            alt={product.name}
            className="transition duration-500 group-hover:scale-105"
          />
          <span
            className={
              soldOut
                ? 'absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-cream'
                : 'absolute left-3 top-3 rounded-full bg-cream/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-ink'
            }
          >
            {soldOut ? 'Sold Out' : product.category}
          </span>
        </div>
        <div className="mt-3 flex items-start justify-between gap-3">
          <h3 className="text-sm font-medium leading-snug transition group-hover:text-gold">
            {product.name}
          </h3>
          <p className="whitespace-nowrap text-sm font-semibold">{formatRWF(product.price)}</p>
        </div>
        <p className="mt-1 text-xs text-ink/50">
          {soldOut ? 'Currently unavailable' : totalStock(product) + ' in stock'}
        </p>
      </Link>
      <Link
        to={'/order/' + product.id}
        className="mt-3 inline-flex items-center justify-center rounded-full border border-ink/15 px-4 py-2 text-xs font-medium uppercase tracking-wider transition hover:border-ink hover:bg-ink hover:text-cream"
      >
        Order
      </Link>
    </div>
  );
}
