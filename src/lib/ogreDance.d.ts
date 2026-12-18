export type OgreDanceOptions = {
  cols?: number;
  rows?: number;
  aspect?: number;
  bpm?: number;
  speed?: number;
  mode?: 'color' | 'mono';
  bg?: string;
  ink?: string;
  fps?: number;
  fit?: boolean;
  clock?: (() => number) | null;
};

export type OgreDanceInstance = {
  start: () => void;
  stop: () => void;
  set: (patch: Partial<OgreDanceOptions>) => void;
  render: () => void;
  el: HTMLElement;
  readonly running: boolean;
};

export declare const OgreDance: {
  version: string;
  mount: (el: HTMLElement, options?: OgreDanceOptions) => OgreDanceInstance;
  drawFrame: (seconds: number, options?: OgreDanceOptions) => string[];
  DEFAULTS: Readonly<Required<OgreDanceOptions>>;
};
