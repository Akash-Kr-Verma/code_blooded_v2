import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'
import { avatarColorMap, getChainColors } from '@/lib/chainColors'

export function IconBadge({
  icon: Icon,
  color = 'purple',
  size = 'md',
  glow = false,
  className,
  children,
}) {
  const sizes = {
    sm: 'size-9 rounded-lg',
    md: 'size-10 rounded-xl',
    lg: 'size-12 rounded-xl',
    xl: 'size-14 rounded-2xl',
  }

  const iconSizes = { sm: 'size-4', md: 'size-5', lg: 'size-5', xl: 'size-6' }
  const colors = getChainColors(color)

  return (
    <motion.span
      className={cn(
        'flex shrink-0 items-center justify-center bg-gradient-to-br text-white',
        sizes[size],
        avatarColorMap[color] ?? colors.badge,
        glow && colors.glow,
        className,
      )}
    >
      {Icon ? <Icon className={iconSizes[size]} strokeWidth={1.75} /> : children}
    </motion.span>
  )
}
