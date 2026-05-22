import { motion } from 'framer-motion'
import { Gem } from 'lucide-react'
import { cn } from '@/lib/cn'

const faceBase =
  'absolute flex items-center justify-center border border-white/20 bg-gradient-to-br backdrop-blur-sm'

export function NftCubeVisual({ className }) {
  const size = 96
  const half = size / 2

  return (
    <motion.div className={cn('relative mx-auto flex items-center justify-center', className)}>
      <motion.div
        aria-hidden
        className="absolute size-48 rounded-full bg-neon-purple/30 blur-3xl sm:size-56"
        animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="absolute size-36 rounded-full bg-neon-cyan/25 blur-2xl"
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      <motion.div
        className="relative size-36 sm:size-40"
        style={{ perspective: 900 }}
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <motion.div
          className="relative mx-auto size-24 sm:size-28"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: [-18, -12, -18], rotateY: [0, 360] }}
          transition={{
            rotateY: { duration: 14, repeat: Infinity, ease: 'linear' },
            rotateX: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <motion.div
            className={cn(faceBase, 'from-neon-purple/40 to-neon-purple-dim/60')}
            style={{ width: size, height: size, transform: `translateZ(${half}px)` }}
          >
            <Gem className="size-10 text-white drop-shadow-[0_0_12px_rgb(168_85_247)]" strokeWidth={1.5} />
          </motion.div>
          <motion.div
            className={cn(faceBase, 'from-neon-blue/40 to-neon-cyan/30')}
            style={{ width: size, height: size, transform: `rotateY(180deg) translateZ(${half}px)` }}
          />
          <motion.div
            className={cn(faceBase, 'from-neon-purple-dim/50 to-neon-blue/40')}
            style={{ width: size, height: size, transform: `rotateY(90deg) translateZ(${half}px)` }}
          />
          <motion.div
            className={cn(faceBase, 'from-neon-cyan/30 to-neon-purple/40')}
            style={{ width: size, height: size, transform: `rotateY(-90deg) translateZ(${half}px)` }}
          />
          <motion.div
            className={cn(faceBase, 'from-white/10 to-neon-purple/30')}
            style={{ width: size, height: size, transform: `rotateX(90deg) translateZ(${half}px)` }}
          />
          <motion.div
            className={cn(faceBase, 'from-neon-purple-dim/40 to-black/40')}
            style={{ width: size, height: size, transform: `rotateX(-90deg) translateZ(${half}px)` }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        aria-hidden
        className="absolute inset-0 rounded-full ring-1 ring-neon-purple/30"
        animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </motion.div>
  )
}
