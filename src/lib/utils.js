import { BRAND } from './constants';

export function formatRWF(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '0 RWF';
  return Math.round(value).toLocaleString('en-US') + ' RWF';
}

export function formatDate(iso, options = {}) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-RW', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    ...options,
  });
}

export function formatDateTime(iso) {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleString('en-RW', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function whatsappLink(message = '') {
  const base = 'https://wa.me/' + BRAND.whatsapp;
  if (!message) return base;
  return base + '?text=' + encodeURIComponent(message);
}

export function cx(...values) {
  return values.filter(Boolean).join(' ');
}

export const PLACEHOLDER_IMAGE =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1000" viewBox="0 0 800 1000">' +
      '<rect width="800" height="1000" fill="#111111"/>' +
      '<circle cx="400" cy="430" r="150" fill="none" stroke="#D9963A" stroke-width="2"/>' +
      '<text x="400" y="455" text-anchor="middle" font-family="Georgia, serif" font-size="80" fill="#D9963A">M</text>' +
      '<text x="400" y="640" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="28" letter-spacing="10" fill="#FAF7F2">MASCOTT</text>' +
      '<text x="400" y="690" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="16" letter-spacing="6" fill="#D9963A">MUSANZE</text>' +
    '</svg>',
  );
