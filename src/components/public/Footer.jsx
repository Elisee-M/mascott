import { Link } from 'react-router-dom';
import { BRAND } from '../../lib/constants';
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
      </div>
    </footer>
  );
}
