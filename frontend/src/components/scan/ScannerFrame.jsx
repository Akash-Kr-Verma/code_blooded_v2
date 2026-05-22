import { motion } from 'framer-motion'
import { ScanLine } from '@/components/scan/ScanLine'
import { ScannerCorner } from '@/components/scan/ScannerCorner'
import { cn } from '@/lib/cn'

const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

export function ScannerFrame({ className, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn('relative mx-auto aspect-square w-full max-w-[300px]', className)}
    >
      <div
        className={cn(
          'relative size-full overflow-hidden rounded-3xl',
          'border border-white/10 bg-black/40 shadow-neon-purple scan-vignette',
        )}
      >
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(11_11_21/0.2)_0%,transparent_40%,transparent_60%,rgb(11_11_21/0.3)_100%)]"
        />
        <motion.div
          aria-hidden
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: `
              radial-gradient(circle at 30% 40%, rgb(124 58 237 / 0.15) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgb(59 130 246 / 0.12) 0%, transparent 45%),
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgb(255 255 255 / 0.02) 2px,
                rgb(255 255 255 / 0.02) 4px
              )
            `,
          }}
          animate={{ opacity: [0.4, 0.65, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {children}

        <ScanLine />

        {corners.map((position, i) => (
          <ScannerCorner key={position} position={position} delay={i * 0.15} />
        ))}

        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-neon-purple/30"
          animate={{
            boxShadow: [
              'inset 0 0 20px rgb(168 85 247 / 0.1)',
              'inset 0 0 32px rgb(168 85 247 / 0.25)',
              'inset 0 0 20px rgb(168 85 247 / 0.1)',
            ],
          }}
          transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>
    </motion.div>
  )
}
