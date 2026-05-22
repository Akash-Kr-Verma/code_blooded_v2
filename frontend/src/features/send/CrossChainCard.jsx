import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, ChevronRight, Link2 } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { Switch } from '@/components/ui/Switch'
import { ROUTES } from '@/app/routes/paths'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

function ChainBadge({ name, color }) {
  return (
    <div className="flex flex-1 flex-col items-center gap-2">
      <span
        className={cn(
          'flex size-10 items-center justify-center rounded-xl text-xs font-bold',
          color,
        )}
      >
        {name.slice(0, 2).toUpperCase()}
      </span>
      <span className="text-center text-xs font-medium text-white/90">{name}</span>
    </div>
  )
}

export function CrossChainCard({ enabled, onToggle }) {
  const navigate = useNavigate()

  return (
    <GlassCard
      delay={0.2}
      className={cn(
        'p-4',
        enabled && 'border-neon-purple/25 bg-gradient-to-br from-neon-purple-dim/15 to-neon-blue/5',
      )}
    >
      <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link2 className="size-4 text-neon-purple" strokeWidth={2} />
            <span className="text-sm font-semibold text-white">Cross-chain Payment</span>
          </div>
          <Switch
            checked={enabled}
            onChange={onToggle}
            size="sm"
            aria-label="Enable cross-chain payment"
          />
        </div>

        {enabled ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex items-center gap-3"
          >
            <ChainBadge
              name="Base Sepolia"
              color="bg-blue-500/20 text-neon-blue ring-1 ring-neon-blue/30"
            />
            <motion.div
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neon-purple/20"
            >
              <ArrowRight className="size-4 text-neon-purple" />
            </motion.div>
            <ChainBadge
              name="Polygon"
              color="bg-neon-purple/20 text-neon-purple ring-1 ring-neon-purple/30"
            />
          </motion.div>
        ) : null}
        {enabled ? (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => navigate(ROUTES.crossChain)}
            className="mt-4 flex w-full items-center justify-center gap-1 text-xs font-semibold text-neon-purple hover:text-neon-cyan"
          >
            Open cross-chain transfer
            <ChevronRight className="size-3.5" />
          </motion.button>
        ) : null}
        {!enabled ? (
          <p className="text-xs text-muted">Send on the same network for lower fees</p>
        ) : null}
      </motion.div>
    </GlassCard>
  )
}
