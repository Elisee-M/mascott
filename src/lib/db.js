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
