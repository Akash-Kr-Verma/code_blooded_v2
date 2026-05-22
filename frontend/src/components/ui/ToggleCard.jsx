import { motion } from 'framer-motion'
import { Switch } from '@/components/ui/Switch'
import { IconBadge } from '@/components/ui/IconBadge'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function ToggleCard({
  icon: Icon,
  title,
  description,
  enabled,
  onToggle,
  enabledDescription,
  layoutId,
  className,
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className={cn(
        'relative overflow-hidden p-4',
        'surface-card transition-shadow duration-300',
        enabled && 'surface-selected',
        className,
      )}
    >
      {enabled && layoutId ? (
        <motion.span
          aria-hidden
          className="accent-fill"
          layoutId={layoutId}
        />
      ) : null}
      {enabled && !layoutId ? <span aria-hidden className="accent-fill" /> : null}

      <div className="relative flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <IconBadge icon={Icon} glow={enabled} size="lg" />
          <div>
            <p className="text-sm font-semibold text-white">{title}</p>
            <p className="text-xs leading-relaxed text-muted">
              {enabled && enabledDescription ? enabledDescription : description}
            </p>
          </div>
        </div>
        <Switch checked={enabled} onChange={onToggle} aria-label={title} />
      </div>
    </motion.div>
  )
}
