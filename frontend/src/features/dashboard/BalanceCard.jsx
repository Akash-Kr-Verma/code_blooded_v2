import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { BarChart3, Plus, Send } from 'lucide-react'
import { GlassCard } from '@/components/ui/GlassCard'
import { GradientButton } from '@/components/ui/GradientButton'
import { ROUTES } from '@/app/routes/paths'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function BalanceCard({
  balance = '1,250.75',
  currency = 'Mock USD',
}) {
  const navigate = useNavigate()

  return (
    <GlassCard
      delay={0.08}
      className={cn(
        'relative mb-6 overflow-hidden p-5',
        'border-neon-purple/20 bg-gradient-to-br from-neon-purple-dim/25 via-canvas-card/80 to-neon-blue/10',
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-12 -right-12 size-40 rounded-full bg-neon-purple/20 blur-3xl"
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-8 -left-8 size-32 rounded-full bg-neon-blue/15 blur-3xl"
      />

      <motion.div custom={1} variants={fadeUp} initial="hidden" animate="visible">
        <p className="text-sm font-medium text-muted">Total Balance</p>
        <p className="mt-2 text-[2rem] leading-tight font-bold tracking-tight text-white text-glow">
          {balance}
          <span className="ml-2 text-lg font-semibold text-white/70">{currency}</span>
        </p>

        <motion.button
          type="button"
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          onClick={() => navigate(ROUTES.analytics)}
          className="mt-4 flex w-full items-center justify-center gap-2 text-xs font-semibold text-neon-cyan hover:text-white"
        >
          <BarChart3 className="size-3.5" />
          View spending analytics
        </motion.button>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-4 flex gap-3"
        >
          <GradientButton
            variant="glass"
            size="md"
            className="flex-1 gap-2"
            onClick={() => navigate(ROUTES.addFunds)}
          >
            <Plus className="size-4" />
            Add Funds
          </GradientButton>
          <GradientButton
            variant="glass"
            size="md"
            className="flex-1 gap-2"
            onClick={() => navigate(ROUTES.send)}
          >
            <Send className="size-4" />
            Send
          </GradientButton>
        </motion.div>
      </motion.div>
    </GlassCard>
  )
}
