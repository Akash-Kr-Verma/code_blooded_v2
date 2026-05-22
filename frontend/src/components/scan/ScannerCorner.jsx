import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

const positions = {
  'top-left': 'top-0 left-0 border-t-2 border-l-2 rounded-tl-lg',
  'top-right': 'top-0 right-0 border-t-2 border-r-2 rounded-tr-lg',
  'bottom-left': 'bottom-0 left-0 border-b-2 border-l-2 rounded-bl-lg',
  'bottom-right': 'bottom-0 right-0 border-b-2 border-r-2 rounded-br-lg',
}

export function ScannerCorner({ position, delay = 0 }) {
  return (
    <motion.div
      className={cn('absolute size-10', positions[position])}
      style={{
        borderColor: 'rgb(168 85 247)',
        boxShadow: '0 0 16px rgb(168 85 247 / 0.6), 0 0 4px rgb(34 211 238 / 0.4)',
      }}
      initial={{ opacity: 0.5, scale: 0.95 }}
      animate={{
        opacity: [0.5, 1, 0.5],
        scale: [0.95, 1, 0.95],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    />
  )
}
