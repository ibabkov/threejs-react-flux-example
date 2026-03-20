import { useEffect, useState } from 'react';
import { createBenchmark } from '../benchmark';

export const useBenchmark = () => {
  const [handleFrameUpdate, setHandleFrameUpdate] = useState<(() => void) | undefined>();

  useEffect(() => {
    const { destroy, update } = createBenchmark();

    setHandleFrameUpdate(() => update);

    return () => {
      setHandleFrameUpdate(undefined);
      if (destroy) destroy();
    };
  }, []);

  return handleFrameUpdate;
};