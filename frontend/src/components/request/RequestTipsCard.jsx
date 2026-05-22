import { motion } from 'framer-motion'
import { Shield } from 'lucide-react'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

export function RequestTipsCard({ className }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={1}
      className={cn(
        'flex items-center gap-3 rounded-2xl px-4 py-3',
        'glass border-neon-cyan/20',
        className,
      )}
    >
      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-neon-cyan/15">
        <Shield className="size-5 text-neon-cyan" strokeWidth={1.75} />
      </span>
      <motion.div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-white">Secure payment link</p>
        <p className="text-xs text-muted">
          QR updates live as you edit. Share only with trusted contacts.
        </p>
      </motion.div>
    </motion.div>
  )
}
