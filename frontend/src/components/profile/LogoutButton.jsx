import { motion } from 'framer-motion'
import { LogOut } from 'lucide-react'
import { ProfileMenuItem } from '@/components/profile/ProfileMenuItem'
import { dockEnter } from '@/lib/motion'
import { cn } from '@/lib/cn'

export function LogoutButton({ onLogout, className }) {
  return (
    <motion.div
      variants={dockEnter}
      initial="hidden"
      animate="visible"
      className={cn(
        'overflow-hidden rounded-2xl border border-neon-orange/20 glass-premium',
        className,
      )}
    >
      <ProfileMenuItem
        icon={LogOut}
        label="Log out"
        description="Sign out of Web3 Pay on this device"
        variant="danger"
        onClick={onLogout}
      />
    </motion.div>
  )
}
