import { motion } from 'framer-motion'
import { Check, Shield, ShieldAlert } from 'lucide-react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

const statusStyles = {
  active: 'bg-neon-green/15 text-neon-green border-neon-green/30',
  pending: 'bg-neon-orange/15 text-neon-orange border-neon-orange/30',
  inactive: 'bg-white/5 text-muted border-white/10',
}

export function SecurityStatusCard({ score, checks, className }) {
  const reduced = useReducedMotion()
  const isStrong = score.value >= 80

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'surface-panel relative mb-4 overflow-hidden border-neon-green/25 p-5 shadow-neon-green',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-neon-green/20 blur-3xl"
        animate={reduced ? undefined : { opacity: [0.3, 0.5, 0.3] }}
        transition={reduced ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative flex items-start gap-4">
        <motion.span
          className={cn(
            'flex size-16 shrink-0 items-center justify-center rounded-2xl',
            isStrong ? 'gradient-primary shadow-neon-purple' : 'bg-neon-orange/20 ring-1 ring-neon-orange/30',
          )}
          animate={
            reduced || !isStrong
              ? undefined
              : {
                  boxShadow: [
                    '0 0 24px -4px rgb(16 185 129 / 0.45)',
                    '0 0 32px -2px rgb(168 85 247 / 0.35)',
                    '0 0 24px -4px rgb(16 185 129 / 0.45)',
                  ],
                }
          }
          transition={reduced ? undefined : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {isStrong ? (
            <Shield className="size-8 text-white" strokeWidth={1.5} />
          ) : (
            <ShieldAlert className="size-8 text-neon-orange" strokeWidth={1.5} />
          )}
        </motion.span>
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-neon-green">
            Security status
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="font-mono text-4xl font-bold tracking-tight text-white">{score.value}</span>
            <span className="text-lg text-muted">/ {score.max}</span>
          </div>
          <p className="mt-1 text-sm font-semibold text-white">{score.label}</p>
          <p className="text-xs leading-relaxed text-muted">{score.description}</p>
        </div>
      </div>

      <div className="relative mt-4 flex flex-wrap gap-2">
        {checks.map((check, i) => (
          <motion.span
            key={check.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.12 + i * 0.05, duration: 0.25 }}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide',
              statusStyles[check.status] ?? statusStyles.inactive,
            )}
          >
            {check.status === 'active' ? (
              <Check className="size-3" strokeWidth={3} />
            ) : null}
            {check.label}
          </motion.span>
        ))}
      </div>
    </motion.div>
  )
}
