import { motion } from 'framer-motion'
import { BadgeCheck, Pencil } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function ProfileCard({ user, onEdit, className }) {
  const reduced = useReducedMotion()

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'surface-panel relative mb-5 overflow-hidden border-neon-purple/25 p-5 shadow-neon-purple',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 size-36 rounded-full bg-neon-purple/25 blur-3xl"
        animate={reduced ? undefined : { opacity: [0.35, 0.55, 0.35] }}
        transition={reduced ? undefined : { duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-10 -left-6 size-32 rounded-full bg-neon-blue/20 blur-3xl"
        animate={reduced ? undefined : { opacity: [0.25, 0.45, 0.25] }}
        transition={
          reduced ? undefined : { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }
        }
      />

      <div className="relative flex flex-col items-center text-center">
        <motion.span
          className={cn(
            'mb-4 flex size-20 items-center justify-center rounded-3xl text-3xl font-bold text-white',
            'gradient-primary shadow-neon-purple ring-2 ring-white/10',
          )}
          animate={
            reduced
              ? undefined
              : {
                  boxShadow: [
                    '0 0 24px -4px rgb(168 85 247 / 0.55)',
                    '0 0 36px -2px rgb(59 130 246 / 0.4)',
                    '0 0 24px -4px rgb(168 85 247 / 0.55)',
                  ],
                }
          }
          transition={reduced ? undefined : { duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {user.avatarInitial}
        </motion.span>

        <div className="mb-1 flex items-center gap-2">
          <h2 className="text-xl font-bold tracking-tight text-white">{user.name}</h2>
          <span className="inline-flex items-center gap-1 rounded-full bg-neon-green/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-neon-green">
            <BadgeCheck className="size-3" />
            {user.kycStatus}
          </span>
        </div>

        <p className="text-sm text-muted">{user.email}</p>
        <p className="mt-0.5 text-xs text-muted-dim">{user.phone}</p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
          <span className="rounded-lg bg-neon-purple/20 px-2.5 py-1 text-xs font-semibold text-neon-purple">
            {user.tier} Member
          </span>
          <span className="text-xs text-muted-dim">Since {user.memberSince}</span>
        </div>

        <GradientButton variant="glass" size="sm" className="mt-4 gap-2" onClick={onEdit}>
          <Pencil className="size-4" strokeWidth={1.75} />
          Edit Profile
        </GradientButton>
      </div>
    </motion.div>
  )
}
