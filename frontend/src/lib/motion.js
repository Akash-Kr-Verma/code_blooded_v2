export const easeOut = [0.22, 1, 0.36, 1]
export const easeCinematic = [0.16, 1, 0.3, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.42, ease: easeOut },
  }),
}

/** Use inside `staggerContainer` parents — delay comes from stagger, not per-item. */
export const listItem = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.38, ease: easeOut },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.32, ease: easeOut } },
}

export const scaleTap = {
  whileTap: { scale: 0.96 },
  whileHover: { scale: 1.01 },
  transition: { type: 'spring', stiffness: 480, damping: 26 },
}

export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.055, delayChildren: 0.06 },
  },
}

export const pageTransition = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.32, ease: easeOut },
}

export const pageEnter = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.35, ease: easeOut },
}

export const cinematicEnter = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.48, ease: easeCinematic, staggerChildren: 0.07 },
  },
}

export const messageEnter = {
  hidden: { opacity: 0, y: 12, scale: 0.97, filter: 'blur(3px)' },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.38, ease: easeCinematic },
  },
  exit: { opacity: 0, scale: 0.98, filter: 'blur(2px)', transition: { duration: 0.2 } },
}

export const slideUpFade = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.34, ease: easeCinematic } },
  exit: { opacity: 0, y: 8, transition: { duration: 0.22 } },
}

export const springLayout = {
  type: 'spring',
  stiffness: 420,
  damping: 32,
}

export const dockEnter = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { delay: 0.1, duration: 0.45, ease: easeCinematic },
  },
}

export const spinnerTransition = {
  duration: 0.75,
  repeat: Infinity,
  ease: 'linear',
}
