import { useStore } from '../hooks/useStore';

export const setInputAction = (x: number, y: number): void => {
  useStore.setState({ input: { x, y } });
};
