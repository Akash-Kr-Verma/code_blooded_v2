import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { cn } from '@/lib/cn'
import { fadeUp, scaleTap, staggerContainer } from '@/lib/motion'

const avatarColors = {
  purple: 'from-neon-purple-dim to-neon-purple',
  blue: 'from-neon-blue to-neon-cyan',
  orange: 'from-neon-orange to-neon-purple',
  green: 'from-neon-green to-neon-cyan',
}

function formatDate(date) {
  return new Date(date).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
  })
}

export function RecentRecharges({ items, onRepeat, className }) {
  if (!items.length) return null

  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <motion.h2 variants={fadeUp} className="mb-3 text-sm font-semibold text-white/80">
        Recent recharges
      </motion.h2>
      <motion.div variants={fadeUp} className="space-y-2">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            variants={fadeUp}
            custom={i}
            className={cn(
              'flex items-center gap-3 rounded-2xl p-3.5',
              'glass-premium border-white/[0.06]',
            )}
          >
            <span
              className={cn(
                'flex size-11 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white',
                'bg-gradient-to-br',
                avatarColors[item.color] ?? avatarColors.purple,
              )}
            >
              {item.initial}
            </span>
            <motion.div className="min-w-0 flex-1">
              <motion.div className="flex items-center justify-between gap-2">
                <p className="truncate text-sm font-semibold text-white">
                  {item.operatorName}
                </p>
                <p className="shrink-0 font-mono text-sm font-semibold text-neon-cyan">
                  ₹{item.amount}
                </p>
              </motion.div>
              <p className="mt-0.5 truncate text-xs text-muted">
                {item.account} · {formatDate(item.date)}
              </p>
            </motion.div>
            <motion.button
              type="button"
              aria-label={`Repeat recharge for ${item.operatorName}`}
              onClick={() => onRepeat?.(item)}
              className={cn(
                'flex size-9 shrink-0 items-center justify-center rounded-xl',
                'border border-neon-purple/30 bg-neon-purple/10 text-neon-purple',
                'hover:bg-neon-purple/20 hover:shadow-neon-purple',
              )}
              {...scaleTap}
            >
              <RotateCcw className="size-4" strokeWidth={2} />
            </motion.button>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}
