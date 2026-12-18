import { useSyncExternalStore } from 'react';
import { getSnapshot, subscribe } from '../lib/db';

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot);
}

export function useProducts() {
  return useStore().products;
}

export function useSales() {
  return useStore().sales;
}

export function useRestocks() {
  return useStore().restocks;
}

export function useOrders() {
  return useStore().orders;
}

export function useProduct(id) {
  const products = useProducts();
  return products.find((product) => product.id === id) || null;
}
