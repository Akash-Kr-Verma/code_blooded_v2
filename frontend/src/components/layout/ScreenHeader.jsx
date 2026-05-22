import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

export function ScreenHeader({ title, onBack, rightAction, className }) {
  const { fadeUp } = useMotion()

  return (
    <motion.header
      custom={0}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className={cn('relative mb-5 flex min-h-11 items-center justify-between gap-2', className)}
    >
      <IconButton label="Go back" onClick={onBack} className="z-10 shrink-0 touch-target">
        <ArrowLeft className="size-5" strokeWidth={2} />
      </IconButton>

      <h1 className="title-screen pointer-events-none absolute inset-x-12 truncate text-center">
        {title}
      </h1>

      <div className="z-10 flex w-11 shrink-0 justify-end">{rightAction}</div>
    </motion.header>
  )
}
