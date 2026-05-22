import { motion } from 'framer-motion'
import { fadeIn } from '@/lib/motion'

export function ChatDateDivider({ label }) {
  return (
    <motion.div
      variants={fadeIn}
      initial="hidden"
      animate="visible"
      className="flex items-center gap-3 py-2"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <span className="shrink-0 rounded-full bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-muted ring-1 ring-white/10">
        {label}
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </motion.div>
  )
}
