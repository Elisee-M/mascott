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
