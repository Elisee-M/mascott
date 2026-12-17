import { cx } from '../lib/utils';

export default function StatCard({ label, value, hint, tone = 'default' }) {
  const tones = {
    default: 'border-ink/10 bg-white/70',
    dark: 'border-ink bg-ink text-cream',
    gold: 'border-gold bg-gold text-ink',
  };

  return (
    <div className={cx('rounded-2xl border p-5', tones[tone] || tones.default)}>
      <p
        className={cx(
          'text-[10px] font-semibold uppercase tracking-[0.25em]',
          tone === 'dark' ? 'text-gold' : tone === 'gold' ? 'text-ink/60' : 'text-ink/40',
        )}
      >
        {label}
      </p>
      <p className="mt-2 break-words font-display text-2xl leading-tight sm:text-3xl">{value}</p>
      {hint && (
        <p
          className={cx(
            'mt-1 text-xs',
            tone === 'dark' ? 'text-cream/40' : tone === 'gold' ? 'text-ink/60' : 'text-ink/40',
          )}
        >
          {hint}
        </p>
      )}
    </div>
  );
}
