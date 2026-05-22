import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { IconBadge } from '@/components/ui/IconBadge'
import { listItem, scaleTap } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function MenuRow({
  icon: Icon,
  label,
  description,
  badge,
  trailing,
  onClick,
  variant = 'default',
  index = 0,
  className,
  as = 'button',
}) {
  const Comp = as === 'button' ? motion.button : motion.div
  const interactiveProps =
    as === 'button'
      ? { type: 'button', onClick, ...scaleTap }
      : {}

  return (
    <Comp
      variants={listItem}
      custom={index}
      className={cn(
        'flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors',
        as === 'button' &&
          'hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neon-purple/40',
        variant === 'danger' && 'text-neon-orange hover:bg-neon-orange/10',
        className,
      )}
      {...interactiveProps}
    >
      {Icon ? (
        <IconBadge
          icon={Icon}
          color={variant === 'danger' ? 'orange' : 'purple'}
          className={variant === 'danger' ? '!from-neon-orange/20 !to-neon-orange/10 !text-neon-orange' : ''}
        />
      ) : null}
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span
            className={cn(
              'text-sm font-semibold',
              variant === 'danger' ? 'text-neon-orange' : 'text-white',
            )}
          >
            {label}
          </span>
          {badge ? (
            <span className="rounded-full bg-neon-purple/20 px-2 py-0.5 text-[10px] font-semibold text-neon-purple">
              {badge}
            </span>
          ) : null}
        </span>
        {description ? (
          <span className="mt-0.5 block truncate text-xs text-muted">{description}</span>
        ) : null}
      </span>
      {trailing}
      {variant !== 'danger' && !trailing ? (
        <ChevronRight className="size-4 shrink-0 text-muted" strokeWidth={2} />
      ) : null}
    </Comp>
  )
}
