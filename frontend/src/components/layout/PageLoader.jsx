import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { fadeIn } from '@/lib/motion'

export function PageLoader() {
  const { reduced, spinnerTransition } = useMotion()

  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="flex flex-1 flex-col items-center justify-center gap-4 py-28"
    >
      <motion.span
        className="size-9 rounded-full border-2 border-neon-purple/25 border-t-neon-purple"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={reduced ? undefined : spinnerTransition}
        aria-hidden
      />
      <p className="text-sm text-muted">Loading…</p>
    </motion.div>
  )
}
