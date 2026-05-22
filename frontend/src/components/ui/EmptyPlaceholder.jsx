import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function EmptyPlaceholder({ icon: Icon, title, description, className }) {
  const { fadeUp } = useMotion()

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={0}
      className={cn(
        'surface-interactive flex flex-col items-center justify-center border-dashed border-white/20 px-5 py-10 sm:px-6',
        className,
      )}
    >
      {Icon ? (
        <span className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-white/5 ring-1 ring-white/10">
          <Icon className="size-7 text-muted" strokeWidth={1.5} />
        </span>
      ) : null}
      <p className="text-center text-sm font-semibold text-white/90">{title}</p>
      {description ? (
        <p className="mt-1 max-w-[min(100%,280px)] text-center text-xs leading-relaxed text-muted">
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}
