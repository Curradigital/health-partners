import type { Transition, Variants } from "framer-motion";

export function fadeInUp(reduceMotion: boolean | null): Variants {
  return {
    hidden: { opacity: 0, y: reduceMotion ? 0 : 24 },
    visible: { opacity: 1, y: 0 },
  };
}

export function fadeInUpTransition(reduceMotion: boolean | null, delay = 0): Transition {
  return { duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : delay };
}

export const viewportOnce = { once: true, amount: 0.3 } as const;
