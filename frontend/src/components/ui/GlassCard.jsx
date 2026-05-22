import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function GlassCard({ className, children, delay = 0, ...props }) {
  const { reduced, fadeUp } = useMotion()
  const custom = reduced ? 0 : Math.min(12, Math.round((delay || 0) / 0.05))

  return (
    <motion.div
      variants={fadeUp}
      custom={custom}
      initial="hidden"
      animate="visible"
      className={cn('surface-panel overflow-hidden', className)}
      {...props}
    >
      {children}
    </motion.div>
  )
}
