import { useMemo } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import * as motion from '@/lib/motion'

export function useMotion() {
  const reduced = useReducedMotion()

  return useMemo(() => {
    if (!reduced) {
      return {
        reduced: false,
        ...motion,
        scaleTap: motion.scaleTap,
        spinnerTransition: motion.spinnerTransition,
      }
    }

    const instant = { duration: 0.15 }
    const noStagger = { hidden: {}, visible: { transition: { staggerChildren: 0 } } }

    return {
      reduced: true,
      ...motion,
      fadeUp: motion.fadeIn,
      fadeIn: motion.fadeIn,
      listItem: motion.fadeIn,
      scaleTap: {},
      staggerContainer: noStagger,
      pageTransition: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        transition: instant,
      },
      cinematicEnter: motion.fadeIn,
      messageEnter: {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: instant },
        exit: { opacity: 0, transition: instant },
      },
      slideUpFade: motion.fadeIn,
      dockEnter: motion.fadeIn,
      pageEnter: motion.fadeIn,
      spinnerTransition: { duration: 1.2, repeat: Infinity, ease: 'linear' },
    }
  }, [reduced])
}
