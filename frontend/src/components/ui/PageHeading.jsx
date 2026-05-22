import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function PageHeading({
  title,
  description,
  action,
  className,
  titleClassName,
  animate = true,
}) {
  const { fadeUp } = useMotion()
  const Comp = animate ? motion.header : 'header'
  const motionProps = animate
    ? {
        variants: fadeUp,
        initial: 'hidden',
        animate: 'visible',
        custom: 0,
      }
    : {}

  return (
    <Comp
      {...motionProps}
      className={cn('mb-5 flex items-start justify-between gap-3', className)}
    >
      <div className="min-w-0">
        <h1 className={cn('title-page', titleClassName)}>{title}</h1>
        {description ? <p className="subtitle-page mt-1">{description}</p> : null}
      </div>
      {action ? <div className="flex shrink-0 items-start gap-2">{action}</div> : null}
    </Comp>
  )
}
