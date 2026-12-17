import { Link } from 'react-router-dom';
import { BRAND } from '../../lib/constants';
import { cx } from '../../lib/utils';

export default function Logo({ dark = false, compact = false }) {
  return (
    <Link to="/" className="group inline-flex items-baseline gap-2" aria-label={BRAND.name + ' home'}>
      <span
        className={cx(
          'font-display text-2xl tracking-[0.18em] transition group-hover:text-gold',
          dark ? 'text-cream' : 'text-ink',
        )}
      >
        {BRAND.shortName}
      </span>
      <span className="h-1.5 w-1.5 rounded-full bg-gold transition-transform group-hover:scale-150" />
      {!compact && (
        <span
          className={cx(
            'hidden text-[10px] font-medium uppercase tracking-[0.3em] sm:inline',
            dark ? 'text-cream/50' : 'text-ink/40',
          )}
        >
          Kigali
        </span>
      )}
    </Link>
  );
}
