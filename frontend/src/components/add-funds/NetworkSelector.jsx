import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { getChainColors } from '@/lib/chainColors'
import { cn } from '@/lib/cn'
import { fadeUp, scaleTap, staggerContainer } from '@/lib/motion'

export function NetworkSelector({ networks, value, onChange, className }) {
  return (
    <motion.section
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className={className}
    >
      <motion.h2 variants={fadeUp} className="mb-3 text-sm font-semibold text-white/80">
        Blockchain network
      </motion.h2>
      <motion.div variants={fadeUp} className="space-y-2">
        {networks.map((network, i) => {
          const selected = value === network.id
          const colors = getChainColors(network.color)
          const Icon = network.icon

          return (
            <motion.button
              key={network.id}
              type="button"
              variants={fadeUp}
              custom={i}
              onClick={() => onChange(network.id)}
              className={cn(
                'relative flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition-colors',
                selected
                  ? cn('glass-premium border-neon-purple/40', colors.glow)
                  : 'glass border-white/10 hover:border-white/20',
              )}
              {...scaleTap}
            >
              {selected && (
                <motion.span
                  layoutId="add-funds-network-glow"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-purple/15 via-transparent to-neon-blue/10"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
              <span
                className={cn(
                  'relative flex size-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white',
                  colors.badge,
                  selected && cn('ring-2', colors.ring),
                )}
              >
                <Icon className="size-5" strokeWidth={1.75} />
              </span>
              <span className="relative min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{network.name}</span>
                  <span className="rounded-md bg-white/5 px-1.5 py-0.5 text-[10px] font-medium text-muted">
                    {network.symbol}
                  </span>
                </span>
                <span className="mt-0.5 flex gap-3 text-xs text-muted">
                  <span>Fee {network.fee}</span>
                  <span>·</span>
                  <span>{network.eta}</span>
                </span>
              </span>
              <span
                className={cn(
                  'relative flex size-6 shrink-0 items-center justify-center rounded-full border',
                  selected
                    ? 'border-neon-purple bg-neon-purple text-white'
                    : 'border-white/20 bg-transparent',
                )}
              >
                {selected ? <Check className="size-3.5" strokeWidth={3} /> : null}
              </span>
            </motion.button>
          )
        })}
      </motion.div>
    </motion.section>
  )
}
