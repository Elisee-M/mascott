import { whatsappLink } from '../../lib/utils';

export function WhatsAppIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2Zm5.8 14.03c-.24.68-1.4 1.3-1.93 1.35-.53.05-1.03.24-3.47-.72-2.94-1.16-4.8-4.18-4.94-4.37-.14-.19-1.18-1.57-1.18-3 0-1.42.75-2.12 1.01-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.41-.07.64.49.24.58.81 1.99.88 2.13.07.14.12.31.02.5-.1.19-.15.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.29-.12.57.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.41.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.64-.14.26.1 1.66.78 1.94.92.29.14.48.21.55.33.07.12.07.68-.17 1.36Z" />
    </svg>
  );
}

export default function WhatsAppButton({
  message = '',
  children = 'Order on WhatsApp',
  className = '',
  variant = 'solid',
  icon = true,
}) {
  const variants = {
    solid: 'bg-ink text-cream hover:bg-gold hover:text-ink',
    outline: 'border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-cream',
    light: 'border border-cream/25 text-cream hover:bg-cream hover:text-ink',
  };

  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      className={[
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition',
        variants[variant] || variants.solid,
        className,
      ].join(' ')}
    >
      {icon && <WhatsAppIcon />}
      <span>{children}</span>
    </a>
  );
}
