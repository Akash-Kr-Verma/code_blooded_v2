import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { History, Home, QrCode, Receipt, User } from 'lucide-react'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'

const navItems = [
  { to: '/', icon: Home, label: 'Home' },
  { to: '/history', icon: History, label: 'History' },
  { to: '/scan', icon: QrCode, label: 'Scan', fab: true },
  { to: '/receipts', icon: Receipt, label: 'Receipts' },
  { to: '/profile', icon: User, label: 'Profile' },
]

function NavItem({ to, icon: Icon, label, fab, reduced }) {
  if (fab) {
    return (
      <NavLink to={to} className="relative -mt-7 flex flex-col items-center touch-target" aria-label={label}>
        <motion.span
          className={cn(
            'relative flex size-14 items-center justify-center rounded-full',
            'gradient-primary shadow-neon-fab',
          )}
          animate={reduced ? undefined : { scale: [1, 1.03, 1] }}
          transition={reduced ? undefined : { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          whileTap={{ scale: 0.92 }}
        >
          <span className="absolute inset-0 rounded-full bg-neon-purple/30 blur-xl" />
          <Icon className="relative size-7 text-white" strokeWidth={2} />
        </motion.span>
      </NavLink>
    )
  }

  return (
    <NavLink
      to={to}
      end={to === '/'}
      className="flex min-h-11 flex-1 flex-col items-center justify-center gap-0.5 py-1"
      aria-label={label}
    >
      {({ isActive: active }) => (
        <>
          <motion.span
            className={cn(
              'relative flex size-9 items-center justify-center rounded-xl transition-colors',
              active ? 'text-neon-purple' : 'text-muted',
            )}
            whileTap={{ scale: 0.9 }}
          >
            <Icon className="size-5" strokeWidth={active ? 2.25 : 1.75} />
            {active && (
              <motion.span
                layoutId="nav-glow"
                className="absolute -bottom-0.5 size-1 rounded-full bg-neon-purple shadow-neon-purple"
                transition={{ type: 'spring', stiffness: 380, damping: 28 }}
              />
            )}
          </motion.span>
          <span
            className={cn(
              'text-[10px] font-medium leading-none',
              active ? 'text-neon-purple' : 'text-muted-dim',
            )}
          >
            {label}
          </span>
        </>
      )}
    </NavLink>
  )
}

export function BottomNav() {
  const { dockEnter, reduced } = useMotion()

  return (
    <motion.nav
      variants={dockEnter}
      initial="hidden"
      animate="visible"
      className={cn(
        'fixed bottom-0 left-1/2 z-50 w-full max-w-md -translate-x-1/2',
        'px-[var(--spacing-page-x)] pb-[max(0.75rem,env(safe-area-inset-bottom))]',
      )}
    >
      <div
        className={cn(
          'flex items-end justify-between rounded-3xl px-1.5 py-2',
          'glass-strong border-white/10 shadow-[0_-8px_32px_-8px_rgb(0_0_0/0.55)]',
        )}
      >
        {navItems.map((item) => (
          <NavItem key={item.to} {...item} reduced={reduced} />
        ))}
      </div>
    </motion.nav>
  )
}
