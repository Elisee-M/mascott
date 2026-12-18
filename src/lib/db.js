import { ADMIN_PIN, ADMIN_SESSION_KEY } from './constants';
import { seedState } from './seed';

const STORAGE_KEY = 'mascott-store:v1';
const listeners = new Set();

let state = readState();

function readState() {
  if (typeof window === 'undefined' || !window.localStorage) return seedState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return seedState();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.products)) return seedState();
    return {
      version: 1,
      products: parsed.products,
      sales: Array.isArray(parsed.sales) ? parsed.sales : [],
      restocks: Array.isArray(parsed.restocks) ? parsed.restocks : [],
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
    };
  } catch (error) {
    console.warn('MASCOTT: could not read saved data, starting from seed.', error);
    return seedState();
  }
}

function commit(nextState) {
  state = nextState;
  if (typeof window !== 'undefined' && window.localStorage) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      console.warn('MASCOTT: could not save data locally.', error);
    }
  }
  listeners.forEach((listener) => listener());
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot() {
  return state;
}

export function createId(prefix = 'id') {
  const random = Math.random().toString(36).slice(2, 7);
  return [prefix, Date.now().toString(36), random].join('-');
}

function toMoney(value, fallback = 0) {
  const amount = Number(value);
  return Number.isFinite(amount) && amount >= 0 ? Math.round(amount) : fallback;
}

export function normalizeProduct(input) {
  const variants = (Array.isArray(input.variants) ? input.variants : [])
    .filter((variant) => variant && (variant.size || variant.color))
    .map((variant) => ({
      id: variant.id || createId('variant'),
      size: String(variant.size || 'One Size').trim(),
      color: String(variant.color || 'Default').trim(),
      stock: Math.max(0, Math.floor(Number(variant.stock) || 0)),
    }));

  return {
    id: input.id || createId('product'),
    name: String(input.name || 'Untitled product').trim(),
    category: input.category || 'Thrift',
    description: String(input.description || '').trim(),
    price: toMoney(input.price),
    buyPrice: toMoney(input.buyPrice),
    images: Array.isArray(input.images) ? input.images.filter(Boolean) : [],
    featured: Boolean(input.featured),
    createdAt: input.createdAt || new Date().toISOString(),
    variants,
  };
}

export function getProducts() {
  return state.products;
}

export function getProduct(id) {
  return state.products.find((product) => product.id === id) || null;
}

export function getSales() {
  return state.sales;
}

export function getRestocks() {
  return state.restocks;
}

export function getOrders() {
  return state.orders;
}

export function addProduct(input) {
  const product = normalizeProduct(input);
  commit({ ...state, products: [product, ...state.products] });
  return product;
}

export function updateProduct(id, patch) {
  let updated = null;
  const products = state.products.map((product) => {
    if (product.id !== id) return product;
    updated = normalizeProduct({
      ...product,
      ...patch,
      id: product.id,
      createdAt: product.createdAt,
    });
    return updated;
  });
  if (!updated) throw new Error('Product not found');
  commit({ ...state, products });
  return updated;
}

export function deleteProduct(id) {
  commit({ ...state, products: state.products.filter((product) => product.id !== id) });
}

export function adjustStock(productId, variantId, delta) {
  const product = getProduct(productId);
  if (!product) throw new Error('Product not found');
  const variant = product.variants.find((item) => item.id === variantId);
  if (!variant) throw new Error('Size and color not found');
  const nextStock = variant.stock + delta;
  if (nextStock < 0) throw new Error('Not enough stock');

  const products = state.products.map((item) => {
    if (item.id !== productId) return item;
    return {
      ...item,
      variants: item.variants.map((v) => (v.id === variantId ? { ...v, stock: nextStock } : v)),
    };
  });
  commit({ ...state, products });
  return nextStock;
}

export function recordSale({ productId, variantId, qty = 1, customer = '', note = '' }) {
  const product = getProduct(productId);
  if (!product) throw new Error('Please choose a product');
  const variant = product.variants.find((item) => item.id === variantId);
  if (!variant) throw new Error('Please choose a size and color');

  const quantity = Math.floor(Number(qty));
  if (!Number.isFinite(quantity) || quantity < 1) throw new Error('Quantity must be at least 1');
  if (quantity > variant.stock) {
    throw new Error('Only ' + variant.stock + ' left for ' + variant.size + ' · ' + variant.color);
  }

  const products = state.products.map((item) => {
    if (item.id !== productId) return item;
    return {
      ...item,
      variants: item.variants.map((v) =>
        v.id === variantId ? { ...v, stock: v.stock - quantity } : v,
      ),
    };
  });

  const sale = {
    id: createId('sale'),
    productId,
    variantId,
    productName: product.name,
    category: product.category,
    size: variant.size,
    color: variant.color,
    qty: quantity,
    unitPrice: product.price,
    unitCost: product.buyPrice,
    total: product.price * quantity,
    cost: product.buyPrice * quantity,
    profit: (product.price - product.buyPrice) * quantity,
    customer: customer.trim(),
    note: note.trim(),
    createdAt: new Date().toISOString(),
  };

  commit({ ...state, products, sales: [sale, ...state.sales] });
  return sale;
}

export function recordRestock({ productId, variantId, qty = 1, unitCost = 0, note = '' }) {
  const product = getProduct(productId);
  if (!product) throw new Error('Please choose a product');
  const variant = product.variants.find((item) => item.id === variantId);
  if (!variant) throw new Error('Please choose a size and color');

  const quantity = Math.floor(Number(qty));
  if (!Number.isFinite(quantity) || quantity < 1) throw new Error('Quantity must be at least 1');
  const cost = toMoney(unitCost);

  const products = state.products.map((item) => {
    if (item.id !== productId) return item;
    return {
      ...item,
      buyPrice: cost > 0 ? cost : item.buyPrice,
      variants: item.variants.map((v) =>
        v.id === variantId ? { ...v, stock: v.stock + quantity } : v,
      ),
    };
  });

  const restock = {
    id: createId('restock'),
    productId,
    variantId,
    productName: product.name,
    size: variant.size,
    color: variant.color,
    qty: quantity,
    unitCost: cost,
    totalCost: cost * quantity,
    note: note.trim(),
    createdAt: new Date().toISOString(),
  };

  commit({ ...state, products, restocks: [restock, ...state.restocks] });
  return restock;
}

export function placeOrder({ productId, variantId, customerName, phone, qty = 1, note = '' }) {
  const product = getProduct(productId);
  if (!product) throw new Error('Please choose a product');

  const name = String(customerName || '').trim();
  if (!name) throw new Error('Please enter your name');

  const contact = String(phone || '').trim();
  if (!contact) throw new Error('Please enter your phone number');

  const quantity = Math.floor(Number(qty));
  if (!Number.isFinite(quantity) || quantity < 1) throw new Error('Quantity must be at least 1');

  const variant = product.variants.find((item) => item.id === variantId) || null;
  if (variant && quantity > variant.stock) {
    throw new Error('Only ' + variant.stock + ' left for ' + variant.size + ' · ' + variant.color);
  }

  const order = {
    id: createId('order'),
    productId,
    variantId: variant ? variant.id : '',
    productName: product.name,
    category: product.category,
    size: variant ? variant.size : '',
    color: variant ? variant.color : '',
    qty: quantity,
    unitPrice: product.price,
    total: product.price * quantity,
    customerName: name,
    phone: contact,
    note: String(note || '').trim(),
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  commit({ ...state, orders: [order, ...state.orders] });
  return order;
}

export function setOrderStatus(id, status) {
  const orders = state.orders.map((order) => (order.id === id ? { ...order, status } : order));
  commit({ ...state, orders });
}

export function deleteOrder(id) {
  commit({ ...state, orders: state.orders.filter((order) => order.id !== id) });
}

export function resetDemoData() {
  commit(seedState());
}

export function isAdminAuthed() {
  if (typeof window === 'undefined') return false;
  return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'yes';
}

export function signInAdmin(pin) {
  if (String(pin).trim() !== ADMIN_PIN) throw new Error('Wrong PIN');
  window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'yes');
}

export function signOutAdmin() {
  window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
}
