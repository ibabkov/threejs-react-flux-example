export type Input = {
  x: number;
  y: number;
}

export type Status = {
  loaded: boolean;
  failed: boolean;
}

export type StoreState = {
  input: Input;
  status: Status;
}
