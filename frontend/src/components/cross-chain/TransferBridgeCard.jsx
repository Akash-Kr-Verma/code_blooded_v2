import { motion } from 'framer-motion'
import { Link2 } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

const colorMap = {
  purple: 'from-neon-purple-dim to-neon-purple shadow-neon-purple',
  blue: 'from-neon-blue to-neon-cyan shadow-neon-blue',
  cyan: 'from-neon-cyan/80 to-neon-blue shadow-neon-blue',
  slate: 'from-white/20 to-white/10',
}

function ChainNode({ chain, align }) {
  const reduced = useReducedMotion()
  const Icon = chain.icon
  return (
    <motion.div
      className={cn('flex flex-col items-center gap-2', align === 'right' && 'items-end')}
      layout
    >
      <motion.span
        className={cn(
          'flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br text-white',
          colorMap[chain.color] ?? colorMap.purple,
        )}
        animate={
          reduced
            ? undefined
            : {
                boxShadow: [
                  '0 0 20px -4px rgb(168 85 247 / 0.45)',
                  '0 0 32px -2px rgb(59 130 246 / 0.5)',
                  '0 0 20px -4px rgb(168 85 247 / 0.45)',
                ],
              }
        }
        transition={reduced ? undefined : { duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Icon className="size-6" strokeWidth={1.75} />
      </motion.span>
      <span className="max-w-[88px] truncate text-center text-xs font-semibold text-white">
        {chain.name}
      </span>
      <span className="text-[10px] text-muted">{chain.symbol}</span>
    </motion.div>
  )
}

export function TransferBridgeCard({ source, destination, estimate, className }) {
  const reduced = useReducedMotion()
  const active = estimate?.valid

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'surface-panel relative mb-5 overflow-hidden border-neon-purple/25 p-5 sm:p-6',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgb(124_58_237/0.18),transparent)]"
      />

      <motion.p className="relative mb-5 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-neon-cyan">
        Multi-chain bridge
      </motion.p>

      <motion.div className="relative flex items-center justify-between gap-2">
        <ChainNode chain={source} align="left" />

        <motion.div className="relative flex flex-1 flex-col items-center px-1">
          <motion.div
            className="relative h-1 w-full overflow-hidden rounded-full bg-white/10"
            aria-hidden
          >
            <motion.div
              className="absolute inset-y-0 left-0 rounded-full gradient-accent-bar"
              initial={{ width: '0%' }}
              animate={{ width: active ? '100%' : '30%' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            />
            {active && !reduced ? (
              <motion.span
                className="absolute top-1/2 size-2.5 -translate-y-1/2 rounded-full bg-white shadow-neon-purple"
                animate={{ left: ['0%', '100%'] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{ marginLeft: -5 }}
              />
            ) : null}
          </motion.div>

          <motion.span
            className="mt-3 flex size-10 items-center justify-center rounded-full border border-neon-purple/40 bg-neon-purple/20"
            animate={active && !reduced ? { scale: [1, 1.06, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Link2 className="size-4 text-neon-purple" strokeWidth={2} />
          </motion.span>
        </motion.div>

        <ChainNode chain={destination} align="right" />
      </motion.div>

      {active ? (
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mt-5 text-center text-sm leading-relaxed text-muted"
        >
          Est. arrival{' '}
          <span className="font-semibold text-neon-cyan">{estimate.eta}</span>
          {' · '}
          via <span className="text-white/90">{estimate.bridge}</span>
        </motion.p>
      ) : (
        <motion.p className="relative mt-5 text-center text-xs leading-relaxed text-muted">
          Select source & destination to preview route
        </motion.p>
      )}
    </motion.div>
  )
}
