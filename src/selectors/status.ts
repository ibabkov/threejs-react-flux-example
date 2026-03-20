import type { StoreState } from '../types/store';

export const selectStatusLoaded =  (state: StoreState) => state.status.loaded;
export const selectStatusFailed =  (state: StoreState) => state.status.failed;
