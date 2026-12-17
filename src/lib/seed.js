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

SEED_PRODUCTS.push({
  id: 'p2',
  name: 'High-Waist Mom Jeans',
  category: 'Jeans',
  description: 'Flattering high-waist jeans in a light wash. A Kigali weekend staple.',
  price: 24000,
  buyPrice: 8000,
  images: ['https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=80'],
  featured: false,
  createdAt: '2026-11-04T10:30:00.000Z',
  variants: variantsFor('p2', [
    ['28', 'Light Blue', 2],
    ['30', 'Light Blue', 2],
    ['32', 'Light Blue', 0],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p3',
  name: 'Oversized Cotton Tee',
  category: 'Tops',
  description: 'Boxy oversized tee in soft combed cotton. Throw it on with anything.',
  price: 12000,
  buyPrice: 3500,
  images: ['https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80'],
  featured: true,
  createdAt: '2026-11-06T08:15:00.000Z',
  variants: variantsFor('p3', [
    ['S', 'White', 4],
    ['M', 'White', 3],
    ['L', 'Black', 2],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p4',
  name: 'Silk-Blend Blouse',
  category: 'Tops',
  description: 'Silky blouse with a relaxed drape. Dress it up or keep it easy.',
  price: 18000,
  buyPrice: 6000,
  images: ['https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=900&q=80'],
  featured: false,
  createdAt: '2026-11-08T11:45:00.000Z',
  variants: variantsFor('p4', [
    ['S', 'Cream', 1],
    ['M', 'Cream', 0],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p5',
  name: 'Ankara Print Shirt',
  category: 'Shirts',
  description: 'Handpicked Ankara shirt with a bold print. Each piece is one of a kind.',
  price: 22000,
  buyPrice: 7000,
  images: ['https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80'],
  featured: false,
  createdAt: '2026-11-10T09:20:00.000Z',
  variants: variantsFor('p5', [
    ['M', 'Multi', 2],
    ['L', 'Multi', 2],
    ['XL', 'Multi', 1],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p6',
  name: 'Classic Oxford Shirt',
  category: 'Shirts',
  description: 'Crisp Oxford shirt, perfect for work or a smart-casual look.',
  price: 16000,
  buyPrice: 5000,
  images: ['https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80'],
  featured: false,
  createdAt: '2026-11-12T14:05:00.000Z',
  variants: variantsFor('p6', [
    ['S', 'Blue', 3],
    ['M', 'Blue', 2],
    ['L', 'White', 1],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p7',
  name: 'Floral Summer Dress',
  category: 'Dresses',
  description: 'Breezy floral dress for sunny days and long lunches.',
  price: 26000,
  buyPrice: 8500,
  images: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=900&q=80'],
  featured: true,
  createdAt: '2026-11-14T12:00:00.000Z',
  variants: variantsFor('p7', [
    ['S', 'Multi', 2],
    ['M', 'Multi', 3],
    ['L', 'Multi', 1],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p8',
  name: 'Satin Slip Dress',
  category: 'Dresses',
  description: 'Bias-cut satin slip dress in timeless black. Minimal and elegant.',
  price: 30000,
  buyPrice: 10000,
  images: ['https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=80'],
  featured: false,
  createdAt: '2026-11-16T16:40:00.000Z',
  variants: variantsFor('p8', [
    ['S', 'Black', 0],
    ['M', 'Black', 0],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p9',
  name: 'Leather Tote Bag',
  category: 'Bags',
  description: 'Roomy leather tote that carries your whole day. Naturally tanned finish.',
  price: 35000,
  buyPrice: 12000,
  images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=80'],
  featured: true,
  createdAt: '2026-11-18T10:10:00.000Z',
  variants: variantsFor('p9', [['One Size', 'Brown', 3]]),
});

SEED_PRODUCTS.push({
  id: 'p10',
  name: 'Mini Crossbody Bag',
  category: 'Bags',
  description: 'Compact crossbody with gold hardware. Hands-free and chic.',
  price: 20000,
  buyPrice: 7000,
  images: ['https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=80'],
  featured: false,
  createdAt: '2026-11-20T13:30:00.000Z',
  variants: variantsFor('p10', [['One Size', 'Black', 2]]),
});

SEED_PRODUCTS.push({
  id: 'p11',
  name: 'Thrifted Denim Jacket',
  category: 'Thrift',
  description: 'Broken-in denim jacket sourced from our thrift rack. One of a kind.',
  price: 25000,
  buyPrice: 8000,
  images: ['https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=900&q=80'],
  featured: true,
  createdAt: '2026-11-22T09:50:00.000Z',
  variants: variantsFor('p11', [
    ['M', 'Denim', 2],
    ['L', 'Denim', 1],
  ]),
});

SEED_PRODUCTS.push({
  id: 'p12',
  name: 'Vintage Wool Blazer',
  category: 'Thrift',
  description: 'Structured wool blazer with a vintage cut. Layer it over everything.',
  price: 32000,
  buyPrice: 10000,
  images: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=900&q=80'],
  featured: false,
  createdAt: '2026-11-24T15:20:00.000Z',
  variants: variantsFor('p12', [
    ['M', 'Beige', 2],
    ['L', 'Beige', 0],
  ]),
});

function hoursAgo(hours) {
  return new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();
}

export function seedState() {
  const products = SEED_PRODUCTS.map((product) => ({
    ...product,
    images: [...product.images],
    variants: product.variants.map((variant) => ({ ...variant })),
  }));

  const sales = [
    {
      id: 'sale-seed-1',
      productId: 'p3',
      variantId: 'p3-m-white',
      productName: 'Oversized Cotton Tee',
      category: 'Tops',
      size: 'M',
      color: 'White',
      qty: 1,
      unitPrice: 12000,
      unitCost: 3500,
      total: 12000,
      cost: 3500,
      profit: 8500,
      customer: 'Aline',
      note: 'Walk-in',
      createdAt: hoursAgo(2),
    },
    {
      id: 'sale-seed-2',
      productId: 'p1',
      variantId: 'p1-32-indigo',
      productName: "Vintage Levi's 501 Jeans",
      category: 'Jeans',
      size: '32',
      color: 'Indigo',
      qty: 1,
      unitPrice: 28000,
      unitCost: 9000,
      total: 28000,
      cost: 9000,
      profit: 19000,
      customer: 'Eric',
      note: '',
      createdAt: hoursAgo(5),
    },
    {
      id: 'sale-seed-3',
      productId: 'p7',
      variantId: 'p7-m-multi',
      productName: 'Floral Summer Dress',
      category: 'Dresses',
      size: 'M',
      color: 'Multi',
      qty: 1,
      unitPrice: 26000,
      unitCost: 8500,
      total: 26000,
      cost: 8500,
      profit: 17500,
      customer: 'Diane',
      note: 'Gift wrap',
      createdAt: hoursAgo(26),
    },
    {
      id: 'sale-seed-4',
      productId: 'p9',
      variantId: 'p9-one-size-brown',
      productName: 'Leather Tote Bag',
      category: 'Bags',
      size: 'One Size',
      color: 'Brown',
      qty: 1,
      unitPrice: 35000,
      unitCost: 12000,
      total: 35000,
      cost: 12000,
      profit: 23000,
      customer: '',
      note: '',
      createdAt: hoursAgo(50),
    },
    {
      id: 'sale-seed-5',
      productId: 'p5',
      variantId: 'p5-l-multi',
      productName: 'Ankara Print Shirt',
      category: 'Shirts',
      size: 'L',
      color: 'Multi',
      qty: 2,
      unitPrice: 22000,
      unitCost: 7000,
      total: 44000,
      cost: 14000,
      profit: 30000,
      customer: 'Patrick',
      note: 'Bought two',
      createdAt: hoursAgo(24 * 6),
    },
  ];

  const restocks = [
    {
      id: 'restock-seed-1',
      productId: 'p1',
      variantId: 'p1-32-indigo',
      productName: "Vintage Levi's 501 Jeans",
      size: '32',
      color: 'Indigo',
      qty: 6,
      unitCost: 9000,
      totalCost: 54000,
      note: 'Opening stock',
      createdAt: hoursAgo(24 * 3),
    },
    {
      id: 'restock-seed-2',
      productId: 'p3',
      variantId: 'p3-m-white',
      productName: 'Oversized Cotton Tee',
      size: 'M',
      color: 'White',
      qty: 5,
      unitCost: 3500,
      totalCost: 17500,
      note: 'Supplier delivery',
      createdAt: hoursAgo(24 * 8),
    },
  ];

  return { version: 1, products, sales, restocks };
}
