import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { ScannerCorner } from '@/components/scan/ScannerCorner'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

export function PaymentQrCard({
  value,
  amount,
  currency = 'Mock USD',
  phone,
  note,
  className,
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={2}
      className={cn(
        'relative overflow-hidden rounded-3xl p-5',
        'glass-premium border-neon-purple/25 shadow-neon-purple',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-16 left-1/2 h-32 w-32 -translate-x-1/2 rounded-full bg-neon-purple/30 blur-3xl"
        animate={{ opacity: [0.35, 0.65, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div className="relative text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neon-purple">
          Payment request QR
        </p>
        <p className="mt-1 font-mono text-2xl font-bold text-white">
          {amount}
          <span className="ml-1.5 text-sm font-semibold text-neon-cyan">{currency}</span>
        </p>
      </motion.div>

      <motion.div className="relative mx-auto my-5 aspect-square w-full max-w-[220px]">
        <motion.div
          className={cn(
            'relative flex size-full items-center justify-center overflow-hidden rounded-2xl',
            'border border-white/10 bg-white p-4 shadow-neon-blue',
          )}
          animate={{
            boxShadow: [
              '0 0 24px -4px rgb(168 85 247 / 0.45)',
              '0 0 36px -2px rgb(34 211 238 / 0.35)',
              '0 0 24px -4px rgb(168 85 247 / 0.45)',
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <QRCodeSVG
            value={value}
            size={168}
            level="M"
            bgColor="#ffffff"
            fgColor="#0b0b15"
            marginSize={1}
            className="rounded-lg"
          />
          {corners.map((position, i) => (
            <ScannerCorner key={position} position={position} delay={i * 0.12} />
          ))}
        </motion.div>
      </motion.div>

      <motion.div className="relative space-y-1 text-center">
        <p className="text-sm text-muted">
          Requesting to{' '}
          <span className="font-medium text-white">+91 {phone}</span>
        </p>
        {note?.trim() ? (
          <p className="truncate text-xs text-muted-dim">&ldquo;{note.trim()}&rdquo;</p>
        ) : null}
        <p className="pt-2 text-[10px] uppercase tracking-widest text-muted-dim">
          Scan to pay · On-chain settlement
        </p>
      </motion.div>
    </motion.div>
  )
}
