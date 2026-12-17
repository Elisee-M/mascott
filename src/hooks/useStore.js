import { useSyncExternalStore } from 'react';
import { getSnapshot, subscribe } from '../lib/db';

export function useStore() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
