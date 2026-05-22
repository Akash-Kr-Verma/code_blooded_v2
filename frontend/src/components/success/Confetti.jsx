import { motion } from 'framer-motion'
import { useMemo } from 'react'
import { cn } from '@/lib/cn'

const COLORS = ['#a855f7', '#22d3ee', '#10b981', '#3b82f6', '#f97316', '#ffffff']

function createParticles(count = 48) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    size: Math.random() * 7 + 4,
    color: COLORS[i % COLORS.length],
    delay: Math.random() * 0.6,
    duration: Math.random() * 1.5 + 2,
    rotate: Math.random() * 360,
    drift: (Math.random() - 0.5) * 80,
    repeatDelay: Math.random() * 2,
  }))
}

export function Confetti({ className }) {
  const particles = useMemo(() => createParticles(), [])

  return (
    <div
      aria-hidden
      className={cn('pointer-events-none fixed inset-0 z-30 overflow-hidden', className)}
    >
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute top-0 rounded-sm"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.6,
            backgroundColor: p.color,
            boxShadow: `0 0 8px ${p.color}`,
          }}
          initial={{ y: '-10%', opacity: 1, rotate: 0, x: 0 }}
          animate={{
            y: '110vh',
            opacity: [1, 1, 0],
            rotate: p.rotate + 720,
            x: p.drift,
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeIn',
            repeat: Infinity,
            repeatDelay: p.repeatDelay,
          }}
        />
      ))}
    </div>
  )
}
