import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function SectionTitle({ children, action, className, animate = true }) {
  const Comp = animate ? motion.div : 'div'

  return (
    <Comp
      {...(animate ? { variants: fadeUp } : {})}
      className={cn('mb-3 flex items-center justify-between gap-2', className)}
    >
      <h2 className="text-xs font-semibold tracking-wide text-white/75">{children}</h2>
      {action}
    </Comp>
  )
}
