import { Link } from 'react-router-dom';
import { BRAND, CATEGORIES } from '../../lib/constants';
import Logo from '../ui/Logo';

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo dark />
          <p className="mt-4 max-w-sm font-display text-2xl leading-snug text-cream/90">
            {BRAND.tagline}.
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-cream/50">
            Curated clothing, thrift finds and accessories in the heart of Kigali, Rwanda.
          </p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Explore</h3>
          <ul className="mt-4 space-y-2 text-sm text-cream/60">
            <li>
              <Link className="transition hover:text-gold" to="/shop">
                Shop all
              </Link>
            </li>
            {CATEGORIES.map((category) => (
              <li key={category}>
                <Link className="transition hover:text-gold" to={'/shop?category=' + category}>
                  {category}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Visit us</h3>
          <ul className="mt-4 space-y-3 text-sm text-cream/60">
            <li>{BRAND.address}</li>
            <li>
              <a className="transition hover:text-gold" href={'tel:' + BRAND.phone.replace(/\s/g, '')}>
                {BRAND.phone}
              </a>
            </li>
            <li>{BRAND.hours}</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
