import { motion } from 'framer-motion'
import { ArrowUpDown } from 'lucide-react'
import { cn } from '@/lib/cn'
import { scaleTap } from '@/lib/motion'

export function SwapChainsButton({ onClick, className }) {
  return (
    <motion.div className={cn('relative z-10 -my-1 flex justify-center', className)}>
      <motion.button
        type="button"
        aria-label="Swap source and destination chains"
        onClick={onClick}
        className={cn(
          'flex size-11 items-center justify-center rounded-full',
          'border border-neon-purple/40 bg-canvas-card gradient-primary shadow-neon-purple',
        )}
        whileTap={{ scale: 0.9, rotate: 180 }}
        transition={{ type: 'spring', stiffness: 400, damping: 22 }}
        {...scaleTap}
      >
        <ArrowUpDown className="size-5 text-white" strokeWidth={2} />
      </motion.button>
    </motion.div>
  )
}
