import { Link } from 'react-router-dom';
import { CATEGORIES } from '../../lib/constants';

export default function CategoryStrip() {
  return (
    <section className="border-b border-ink/10 bg-cream">
      <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-4 sm:px-6">
        <Link
          to="/shop"
          className="whitespace-nowrap rounded-full border border-ink/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ink/60 transition hover:border-ink hover:text-ink"
        >
          All
        </Link>
        {CATEGORIES.map((category) => (
          <Link
            key={category}
            to={'/shop?category=' + category}
            className="whitespace-nowrap rounded-full border border-ink/15 px-4 py-2 text-xs font-medium uppercase tracking-wider text-ink/60 transition hover:border-ink hover:text-ink"
          >
            {category}
          </Link>
        ))}
      </div>
    </section>
  );
}
