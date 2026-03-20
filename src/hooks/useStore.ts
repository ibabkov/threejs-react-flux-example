import { create } from 'zustand';

import type { StoreState } from '../types/store';

export const useStore = create<StoreState>(() => ({
  input: { x: 0, y: 0 },
  status: { loaded: false, failed: false },
}));
