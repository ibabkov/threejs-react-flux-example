import type { StoreState } from '../types/store';

export const selectInputX =  (state: StoreState) => state.input.x;
export const selectInputY =  (state: StoreState) => state.input.y;
