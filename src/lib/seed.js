import { slugify } from './utils';

function variantsFor(prefix, rows) {
  return rows.map(([size, color, stock]) => ({
    id: [prefix, slugify(size), slugify(color)].join('-'),
    size,
    color,
    stock,
  }));
}

export const SEED_PRODUCTS = [];
