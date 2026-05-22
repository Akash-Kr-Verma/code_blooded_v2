import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { listItem, staggerContainer } from '@/lib/motion'
import { cn } from '@/lib/cn'
import { IconBadge } from '@/components/ui/IconBadge'
import { SectionTitle } from '@/components/ui/SectionTitle'
import { avatarColorMap } from '@/lib/chainColors'

export function SelectableGrid({
  title,
  items,
  value,
  onChange,
  variant = 'avatar',
  columns,
  layoutId,
  disabledId,
  className,
}) {
  const { scaleTap } = useMotion()
  const cols = columns ?? (variant === 'card' ? 2 : 4)

  return (
    <section className={className}>
      {title ? <SectionTitle animate>{title}</SectionTitle> : null}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className={cn(
          variant === 'avatar' ? 'grid gap-3' : 'grid gap-2',
          cols === 2 && 'grid-cols-2',
          cols === 3 && 'grid-cols-3',
          cols === 4 && 'grid-cols-4',
        )}
      >
        {items.map((item, i) => {
          const selected = value === item.id
          const disabled = disabledId === item.id
          const Icon = item.icon

          if (variant === 'card') {
            return (
              <motion.button
                key={item.id}
                type="button"
                variants={listItem}
                custom={i}
                disabled={disabled}
                onClick={() => onChange(item.id)}
                className={cn(
                  'relative flex min-h-[3.25rem] items-center gap-2.5 rounded-2xl border p-3 text-left transition-colors duration-200',
                  disabled && 'cursor-not-allowed opacity-40',
                  selected
                    ? 'glass-premium surface-selected'
                    : 'border-white/10 glass hover:border-white/20',
                )}
                {...scaleTap}
              >
                {selected && layoutId ? (
                  <motion.span
                    layoutId={layoutId}
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-purple/15 to-neon-blue/10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                ) : null}
                {Icon ? (
                  <IconBadge icon={Icon} color={item.color} size="md" className="relative" />
                ) : (
                  <span
                    className={cn(
                      'relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-sm font-bold text-white',
                      avatarColorMap[item.color] ?? avatarColorMap.purple,
                    )}
                  >
                    {item.initial}
                  </span>
                )}
                <span className="relative min-w-0">
                  <span className="block truncate text-sm font-semibold text-white">
                    {item.name}
                  </span>
                  {item.symbol ? (
                    <span className="text-[10px] text-muted">{item.symbol}</span>
                  ) : null}
                </span>
              </motion.button>
            )
          }

          return (
            <motion.button
              key={item.id}
              type="button"
              variants={listItem}
              custom={i}
              onClick={() => onChange(item.id)}
              className="flex min-h-[4.5rem] flex-col items-center justify-start gap-2"
              {...scaleTap}
            >
              {Icon ? (
                <IconBadge
                  icon={Icon}
                  color={item.color}
                  size="xl"
                  glow={selected}
                  className={cn(
                    'w-full max-w-[56px]',
                    !selected && 'opacity-90 hover:opacity-100',
                  )}
                />
              ) : (
                <span
                  className={cn(
                    'flex size-14 w-full max-w-[56px] items-center justify-center rounded-2xl text-lg font-bold text-white',
                    'bg-gradient-to-br transition-all duration-200',
                    avatarColorMap[item.color] ?? avatarColorMap.purple,
                    selected
                      ? 'ring-2 ring-neon-purple ring-offset-2 ring-offset-canvas shadow-neon-purple'
                      : 'opacity-90 hover:opacity-100',
                  )}
                >
                  {item.initial}
                </span>
              )}
              <span
                className={cn(
                  'max-w-full truncate text-center text-[11px] font-medium leading-tight',
                  selected ? 'text-neon-purple' : 'text-muted',
                )}
              >
                {item.name}
              </span>
            </motion.button>
          )
        })}
      </motion.div>
    </section>
  )
}
