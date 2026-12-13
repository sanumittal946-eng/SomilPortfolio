/// <reference types="vite/client" />

declare module '*.pdf' {
  const src: string;
  export default src;
}

declare module '*.mp4' {
  const src: string;
  export default src;
}

declare module 'canvas-confetti' {
  const confetti: (options?: {
    particleCount?: number;
    spread?: number;
    origin?: { x?: number; y?: number };
  }) => void;
  export default confetti;
}
