import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { IconBadge } from '@/components/ui/IconBadge'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function LinkCard({
  icon: Icon,
  title,
  description,
  meta,
  onClick,
  className,
}) {
  const { fadeUp, scaleTap } = useMotion()

  return (
    <motion.button
      type="button"
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      onClick={onClick}
      className={cn(
        'surface-card flex w-full min-h-[3.5rem] items-center gap-3 p-4 text-left transition-colors duration-200',
        'hover:border-white/12 hover:bg-white/[0.05]',
        'focus-ring',
        className,
      )}
      {...scaleTap}
    >
      {Icon ? <IconBadge icon={Icon} glow size="lg" /> : null}
      <span className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-white">{title}</p>
        {description ? (
          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted">{description}</p>
        ) : null}
        {meta ? <p className="mt-1 text-[10px] text-muted-dim">{meta}</p> : null}
      </span>
      <ChevronRight className="size-5 shrink-0 text-muted" />
    </motion.button>
  )
}
