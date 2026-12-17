import { cx } from '../../lib/utils';

export default function EmptyState({ icon = '◇', title, message, action = null, className = '' }) {
  return (
    <div
      className={cx(
        'flex flex-col items-center justify-center rounded-2xl border border-dashed border-ink/15 bg-white/50 px-6 py-14 text-center',
        className,
      )}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 font-display text-xl text-gold">
        {icon}
      </span>
      <h3 className="mt-4 font-display text-xl">{title}</h3>
      {message && <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/55">{message}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
