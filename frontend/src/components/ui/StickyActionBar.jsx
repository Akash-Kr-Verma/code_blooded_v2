import { motion } from 'framer-motion'
import { GradientButton } from '@/components/ui/GradientButton'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function StickyActionBar({
  label,
  icon: Icon,
  onClick,
  disabled,
  footer,
  variant = 'primary',
  className,
  buttonClassName,
}) {
  const { dockEnter } = useMotion()

  return (
    <motion.div
      variants={dockEnter}
      initial="hidden"
      animate="visible"
      className={cn(
        'mt-auto space-y-3 pt-6',
        'pb-[max(0.25rem,env(safe-area-inset-bottom,0px))]',
        className,
      )}
    >
      <GradientButton
        size="lg"
        variant={variant}
        className={cn('w-full min-h-12 gap-2 shadow-neon-purple', buttonClassName)}
        disabled={disabled}
        onClick={onClick}
      >
        {Icon ? <Icon className="size-5 shrink-0" strokeWidth={1.75} /> : null}
        {label}
      </GradientButton>
      {footer ? (
        <p className="px-1 text-center text-[11px] leading-relaxed text-muted-dim">{footer}</p>
      ) : null}
    </motion.div>
  )
}
