import { motion } from 'framer-motion'
import { Bell } from 'lucide-react'
import { IconButton } from '@/components/ui/IconButton'
import { fadeUp } from '@/lib/motion'

export function DashboardHeader({ name = 'Arjun' }) {
  return (
    <motion.header
      custom={0}
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      className="mb-6 flex items-center justify-between"
    >
      <div>
        <p className="text-lg font-medium text-white/90">
          Hi, {name} <span className="inline-block">👋</span>
        </p>
      </div>

      <IconButton label="Notifications" className="relative">
        <Bell className="size-5" strokeWidth={1.75} />
        <span className="absolute top-2 right-2 size-2 rounded-full bg-neon-purple shadow-neon-purple" />
      </IconButton>
    </motion.header>
  )
}
