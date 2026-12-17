export default function PageHeader({ eyebrow, title, description, action = null }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">{eyebrow}</p>
        )}
        <h1 className="mt-1 font-display text-3xl sm:text-4xl">{title}</h1>
        {description && <p className="mt-1 text-sm text-ink/55">{description}</p>}
      </div>
      {action}
    </div>
  );
}
