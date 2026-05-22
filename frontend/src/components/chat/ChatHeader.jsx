import { motion } from 'framer-motion'
import { ArrowLeft, MoreVertical } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function ChatHeader({ title, subtitle, onBack, className }) {
  return (
    <motion.header
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'relative z-10 mb-2 flex shrink-0 items-center gap-3 sm:mb-3',
        className,
      )}
    >
      <IconButton label="Go back" onClick={onBack} className="shrink-0 glass-strong">
        <ArrowLeft className="size-5" strokeWidth={2} />
      </IconButton>

      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h1 className="truncate text-base font-semibold tracking-tight text-white">
            {title}
          </h1>
          <span className="flex items-center gap-1.5 rounded-full bg-neon-green/10 px-2 py-0.5 ring-1 ring-neon-green/25">
            <motion.span
              className="size-1.5 rounded-full bg-neon-green"
              animate={{ opacity: [1, 0.4, 1], scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-[10px] font-semibold uppercase tracking-wider text-neon-green">
              Live
            </span>
          </span>
        </div>
        {subtitle && (
          <p className="truncate text-xs text-muted">{subtitle}</p>
        )}
      </div>

      <IconButton label="More options" className="shrink-0 glass-strong">
        <MoreVertical className="size-5" strokeWidth={1.75} />
      </IconButton>
    </motion.header>
  )
}
