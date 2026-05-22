import { motion } from 'framer-motion'
import { Gift } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function PromoBanner() {
  const reduced = useReducedMotion()

  return (
    <motion.div
      custom={3}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className={cn(
        'surface-panel relative overflow-hidden p-4',
        'border-neon-orange/20 bg-gradient-to-br from-neon-orange/25 via-neon-purple/30 to-neon-blue/20',
      )}
    >
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold leading-snug text-white">
            Flat 5% cashback on every recharge!
          </p>
          <p className="mt-1 text-xs text-white/80">Limited time offer</p>
        </div>

        <motion.div
          animate={reduced ? undefined : { y: [0, -3, 0], rotate: [0, 3, 0] }}
          transition={reduced ? undefined : { duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
          className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm ring-1 ring-white/20"
        >
          <Gift className="size-8 text-white" strokeWidth={1.5} />
        </motion.div>
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute -right-6 -bottom-6 size-24 rounded-full bg-white/10 blur-2xl"
      />
    </motion.div>
  )
}
