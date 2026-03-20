import { useStore } from '../hooks/useStore';
import { produce } from 'immer';

import { StoreState } from '../types/store';

export const setLoadedAction = (loaded: boolean): void => {
  useStore.setState(
    produce<StoreState>((state) => {
      state.status.loaded = loaded;
    })
  );
};

export const setFailedAction = (failed: boolean): void => {
  useStore.setState(
    produce<StoreState>((state) => {
      state.status.failed = failed;
    })
  );
};