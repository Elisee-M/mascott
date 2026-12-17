import { cx } from '../../lib/utils';

export default function SectionHeading({ eyebrow, title, description, action = null, align = 'left' }) {
  return (
    <div
      className={cx(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'sm:flex-col sm:items-center sm:text-center',
      )}
    >
      <div>
        {eyebrow && (
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        )}
        <h2 className="mt-2 font-display text-3xl leading-tight sm:text-4xl">{title}</h2>
        {description && (
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/55">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
