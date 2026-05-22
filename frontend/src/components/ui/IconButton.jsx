import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function IconButton({ className, children, label, ...props }) {
  const { scaleTap } = useMotion()

  return (
    <motion.button
      type="button"
      aria-label={label}
      className={cn(
        'relative flex size-11 items-center justify-center rounded-full',
        'glass text-white/90 transition-colors duration-200 hover:bg-white/10',
        'focus-ring',
        className,
      )}
      {...scaleTap}
      {...props}
    >
      {children}
    </motion.button>
  )
}
