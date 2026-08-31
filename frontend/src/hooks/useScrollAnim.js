import { useInView } from 'framer-motion';
import { useRef } from 'react';

// Returns { ref, inView } — attach ref to element, inView triggers once
export function useScrollAnim(threshold = 0.15) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, amount: threshold });
  return { ref, inView };
}
