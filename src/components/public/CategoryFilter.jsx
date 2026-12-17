import { CATEGORIES } from '../../lib/constants';
import { cx } from '../../lib/utils';

export default function CategoryFilter({ value, onChange }) {
  const options = ['All', ...CATEGORIES];

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((category) => (
        <button
          key={category}
          type="button"
          onClick={() => onChange(category)}
          className={cx(
            'rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-wider transition',
            value === category
              ? 'border-ink bg-ink text-cream'
              : 'border-ink/15 bg-transparent text-ink/60 hover:border-ink/40 hover:text-ink',
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
