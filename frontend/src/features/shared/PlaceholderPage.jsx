import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { GlassCard } from '@/components/ui/GlassCard'
import { PageHeading } from '@/components/ui/PageHeading'

export function PlaceholderPage({ title, description }) {
  const { pageTransition } = useMotion()
  const body = description ?? `${title} screen coming soon.`

  return (
    <motion.div {...pageTransition} className="flex min-h-0 flex-1 flex-col pt-2">
      <PageHeading title={title} />
      <GlassCard className="mt-2 p-6 text-center">
        <p className="text-sm leading-relaxed text-muted">{body}</p>
      </GlassCard>
    </motion.div>
  )
}
