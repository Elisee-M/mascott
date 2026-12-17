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

SEED_PRODUCTS.push({
  id: 'p1',
  name: "Vintage Levi's 501 Jeans",
  category: 'Jeans',
  description: 'Classic 501s with a lived-in wash. Heavyweight denim, straight leg, built to last.',
  price: 28000,
  buyPrice: 9000,
  images: ['https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80'],
  featured: true,
  createdAt: '2026-11-02T09:00:00.000Z',
  variants: variantsFor('p1', [
    ['30', 'Indigo', 2],
    ['32', 'Indigo', 3],
    ['34', 'Black', 1],
  ]),
});
