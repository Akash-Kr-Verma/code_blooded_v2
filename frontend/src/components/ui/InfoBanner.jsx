import { motion } from 'framer-motion'
import { IconBadge } from '@/components/ui/IconBadge'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function InfoBanner({
  icon: Icon,
  title,
  description,
  badge,
  color = 'cyan',
  className,
  custom = 0,
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={custom}
      className={cn('surface-card flex items-center gap-3 px-4 py-3.5', className)}
    >
      <IconBadge
        icon={Icon}
        color={color}
        className={cn(
          color === 'cyan' && '!from-neon-cyan/15 !to-neon-cyan/5 !text-neon-cyan',
          color === 'purple' && '!from-neon-purple/15 !to-neon-purple/5 !text-neon-purple',
        )}
      />
      <div className="min-w-0 flex-1">
        {title ? <p className="text-xs text-muted">{title}</p> : null}
        {description ? (
          <p className="text-sm font-semibold leading-snug text-white">{description}</p>
        ) : null}
      </div>
      {badge ? (
        <span className="shrink-0 rounded-lg bg-neon-green/15 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-neon-green">
          {badge}
        </span>
      ) : null}
    </motion.div>
  )
}
