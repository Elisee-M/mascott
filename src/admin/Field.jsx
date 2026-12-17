export const inputClass =
  'w-full rounded-xl border border-ink/10 bg-cream px-4 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/20';

export default function Field({ label, error, hint, className = '', children }) {
  return (
    <div className={className}>
      <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/50">{label}</span>
      <div className="mt-1.5">{children}</div>
      {error ? (
        <p className="mt-1 text-xs text-red-600">{error}</p>
      ) : hint ? (
        <p className="mt-1 text-xs text-ink/40">{hint}</p>
      ) : null}
    </div>
  );
}
