import { motion } from 'framer-motion'
import { Bot, Sparkles } from 'lucide-react'
import { cn } from '@/lib/cn'

const SIZE_MAP = {
  sm: { container: 'size-14', icon: 'size-7', badge: 'size-6', sparkle: 'size-3', ring: 56 },
  md: { container: 'size-16', icon: 'size-8', badge: 'size-6', sparkle: 'size-3', ring: 64 },
  lg: { container: 'size-[5.5rem] sm:size-28', icon: 'size-11 sm:size-14', badge: 'size-8', sparkle: 'size-4', ring: 88 },
}

function GlowRing({ className, ...transition }) {
  return (
    <motion.div
      aria-hidden
      className={cn('absolute inset-0 rounded-full', className)}
      {...transition}
    />
  )
}

function OrbitalRing({ size, id }) {
  return (
    <motion.svg
      aria-hidden
      className="absolute inset-0 size-full"
      viewBox={`0 0 ${size} ${size}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
    >
      <defs>
        <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#22d3ee" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <circle
        cx={size / 2}
        cy={size / 2}
        r={size / 2 - 4}
        fill="none"
        stroke={`url(#${id})`}
        strokeWidth="1"
        strokeDasharray="4 8"
        opacity="0.5"
      />
    </motion.svg>
  )
}

export function AiAvatar({ className, size = 'lg' }) {
  const d = SIZE_MAP[size] ?? SIZE_MAP.lg

  return (
    <motion.div
      className={cn('relative mx-auto', className)}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1, y: [0, -6, 0] }}
      transition={{
        opacity: { duration: 0.5 },
        scale: { type: 'spring', stiffness: 260, damping: 20 },
        y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
      }}
    >
      <GlowRing
        className="bg-neon-purple/35 blur-3xl"
        animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <GlowRing
        className="bg-neon-cyan/25 blur-2xl"
        animate={{ scale: [1.15, 1, 1.15], opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
      />

      <div className="relative" style={{ width: d.ring, height: d.ring }}>
        <OrbitalRing size={d.ring} id={`orbit-${size}`} />
        <div
          className={cn(
            'absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2',
            'flex items-center justify-center rounded-full',
            'gradient-primary shadow-neon-fab ring-2 ring-white/25',
            d.container,
          )}
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-t from-black/20 to-transparent" />
          <Bot className={cn('relative text-white', d.icon)} strokeWidth={1.5} />
          <motion.span
            className={cn(
              'absolute -top-0.5 -right-0.5 flex items-center justify-center rounded-full',
              'bg-gradient-to-br from-neon-cyan to-neon-blue shadow-[0_0_16px_rgb(34_211_238/0.9)] ring-2 ring-canvas',
              d.badge,
            )}
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Sparkles className={cn('text-white', d.sparkle)} strokeWidth={2.5} />
          </motion.span>
        </div>
      </div>
    </motion.div>
  )
}
