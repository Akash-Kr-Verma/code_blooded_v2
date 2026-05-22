import { motion } from 'framer-motion'
import { Globe } from 'lucide-react'
import { SecuritySection } from '@/components/security/SecuritySection'
import { cn } from '@/lib/cn'
import { fadeUp, scaleTap } from '@/lib/motion'

export function ActiveSessionsList({ sessions, onEndSession, className }) {
  return (
    <SecuritySection
      title="Active sessions"
      className={className}
      action={
        <motion.button
          type="button"
          onClick={() => onEndSession?.('all')}
          className="text-xs font-semibold text-neon-orange"
          {...scaleTap}
        >
          End all
        </motion.button>
      }
    >
      {sessions.map((session, i) => (
        <motion.div
          key={session.id}
          variants={fadeUp}
          custom={i}
          className="flex items-start gap-3 px-4 py-3.5"
        >
          <span
            className={cn(
              'mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl',
              session.isCurrent ? 'bg-neon-purple/20 text-neon-purple' : 'bg-white/5 text-muted',
            )}
          >
            <Globe className="size-5" strokeWidth={1.75} />
          </span>
          <motion.div className="min-w-0 flex-1">
            <motion.div className="flex items-center gap-2">
              <p className="text-sm font-semibold text-white">{session.device}</p>
              {session.isCurrent ? (
                <span className="size-2 shrink-0 rounded-full bg-neon-green shadow-neon-green" />
              ) : null}
            </motion.div>
            <p className="text-xs text-muted">{session.detail}</p>
            <p className="mt-0.5 text-[10px] text-muted-dim">
              {session.location} · {session.ip} · {session.started}
            </p>
          </motion.div>
          {!session.isCurrent ? (
            <motion.button
              type="button"
              onClick={() => onEndSession?.(session.id)}
              className="shrink-0 text-xs font-semibold text-neon-orange"
              {...scaleTap}
            >
              End
            </motion.button>
          ) : null}
        </motion.div>
      ))}
    </SecuritySection>
  )
}
