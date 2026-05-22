import { motion } from 'framer-motion'
import { cn } from '@/lib/cn'

export function ScanLine({ className }) {
  return (
    <motion.div
      className={cn('pointer-events-none absolute inset-x-3 z-10 h-[2px]', className)}
      animate={{ top: ['12%', '88%', '12%'] }}
      transition={{
        duration: 2.8,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      <motion.div
        className="h-full w-full rounded-full bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
        style={{
          boxShadow:
            '0 0 12px rgb(34 211 238 / 0.9), 0 0 24px rgb(168 85 247 / 0.5), 0 0 40px rgb(34 211 238 / 0.3)',
        }}
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 h-8 w-full -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-neon-cyan/30 to-transparent blur-md"
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
