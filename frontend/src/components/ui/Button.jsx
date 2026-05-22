import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

const variants = {
  primary: 'gradient-primary text-white shadow-neon-purple',
  glass: 'glass text-white hover:bg-white/[0.08]',
  outline: 'border border-white/15 bg-transparent text-white hover:bg-white/[0.04]',
  ghost: 'bg-transparent text-muted hover:bg-white/[0.05] hover:text-white',
}

const sizes = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-11 px-5 text-sm font-semibold',
  lg: 'h-12 px-6 text-base font-semibold',
}

/** Secondary actions — matches GradientButton scale & focus. */
export function Button({
  className,
  variant = 'ghost',
  size = 'md',
  type = 'button',
  children,
  ...rest
}) {
  const { scaleTap } = useMotion()

  return (
    <motion.button
      type={type}
      className={cn(
        'inline-flex items-center justify-center rounded-button transition-colors duration-200',
        'focus-ring disabled:pointer-events-none disabled:opacity-50',
        variants[variant],
        sizes[size],
        className,
      )}
      {...scaleTap}
      {...rest}
    >
      {children}
    </motion.button>
  )
}
