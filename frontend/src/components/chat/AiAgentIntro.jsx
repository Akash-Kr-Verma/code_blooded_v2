import { motion } from 'framer-motion'
import { AiAvatar } from '@/components/chat/AiAvatar'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function AiAgentIntro({ name, title, tagline, className, avatarSize = 'lg' }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'relative mb-3 shrink-0 overflow-hidden rounded-2xl py-4 sm:mb-4 sm:py-5',
        'glass-premium border-white/5',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-neon-purple/10 via-transparent to-transparent"
      />
      <div className="relative flex flex-col items-center px-4">
        <AiAvatar size={avatarSize} />
        <motion.p
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.4 }}
          className="mt-3 bg-gradient-to-r from-white via-neon-purple/90 to-neon-cyan/80 bg-clip-text text-center text-sm font-bold tracking-tight text-transparent sm:mt-4 sm:text-base"
        >
          {name}
        </motion.p>
        <p className="mt-0.5 text-center text-[11px] font-medium uppercase tracking-[0.2em] text-neon-purple/90 sm:text-xs">
          {title}
        </p>
        {tagline && (
          <p className="mt-1.5 text-center text-[11px] text-muted sm:text-xs">{tagline}</p>
        )}
      </div>
    </motion.div>
  )
}
