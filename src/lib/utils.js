import { BRAND } from './constants';

export function formatRWF(amount) {
  const value = Number(amount);
  if (!Number.isFinite(value)) return '0 RWF';
  return Math.round(value).toLocaleString('en-US') + ' RWF';
}
