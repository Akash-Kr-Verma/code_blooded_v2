import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { cn } from '@/lib/cn'

export function SuccessCheckmark({ className }) {
  return (
    <div className={cn('relative mx-auto flex size-36 items-center justify-center', className)}>
      <motion.div
        className="absolute inset-0 rounded-full bg-neon-green/20 blur-2xl"
        initial={{ scale: 0.5, opacity: 0 }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute inset-2 rounded-full bg-neon-green/10 blur-xl"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      />

      <svg className="absolute inset-0 size-full -rotate-90" viewBox="0 0 120 120">
        <defs>
          <linearGradient id="success-ring" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="50%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
        </defs>
        <motion.circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="url(#success-ring)"
          strokeWidth="3"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0.5 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          style={{
            filter: 'drop-shadow(0 0 12px rgb(16 185 129 / 0.8))',
          }}
        />
      </svg>

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 18,
          delay: 0.35,
        }}
        className={cn(
          'relative flex size-24 items-center justify-center rounded-full',
          'bg-gradient-to-br from-neon-green to-neon-cyan shadow-[0_0_40px_rgb(16_185_129/0.5)]',
        )}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.55, type: 'spring', stiffness: 400, damping: 20 }}
        >
          <Check className="size-12 text-white" strokeWidth={3} />
        </motion.div>
      </motion.div>
    </div>
  )
}
