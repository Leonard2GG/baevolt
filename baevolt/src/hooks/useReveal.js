import { useReducedMotion } from 'framer-motion'

export function useReveal() {
  const shouldReduceMotion = useReducedMotion()
  const distance = shouldReduceMotion ? 0 : 24
  const duration = shouldReduceMotion ? 0 : 0.55

  const fadeUp = {
    hidden: { opacity: shouldReduceMotion ? 1 : 0, y: distance },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.12,
      },
    },
  }

  return { fadeUp, stagger }
}
