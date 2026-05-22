import { motion } from 'framer-motion'
import { QRCodeSVG } from 'qrcode.react'
import { QrCode } from 'lucide-react'
import { ScannerCorner } from '@/components/scan/ScannerCorner'
import { cn } from '@/lib/cn'
import { fadeUp } from '@/lib/motion'

const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right']

export function MerchantQrDisplay({
  value,
  merchantName,
  amount,
  currency = 'Mock USD',
  generated = false,
  className,
}) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      custom={1}
      className={cn(
        'relative overflow-hidden rounded-3xl p-5 sm:p-6',
        'glass-premium border-neon-blue/25 shadow-neon-blue',
        className,
      )}
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 size-40 rounded-full bg-neon-blue/25 blur-3xl"
        animate={{ opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -bottom-12 -left-8 size-36 rounded-full bg-neon-purple/20 blur-3xl"
        animate={{ opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      />

      <motion.div className="relative mb-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-neon-cyan">
          Merchant payment
        </p>
        <h2 className="mt-1 truncate text-xl font-bold text-white">{merchantName}</h2>
        {generated && amount ? (
          <p className="mt-2 font-mono text-3xl font-bold tracking-tight text-white">
            {amount}
            <span className="ml-2 text-base font-semibold text-neon-purple">{currency}</span>
          </p>
        ) : (
          <p className="mt-2 text-sm text-muted">Set amount & generate QR</p>
        )}
      </motion.div>

      <motion.div className="relative mx-auto aspect-square w-full max-w-[min(100%,280px)]">
        <motion.div
          className={cn(
            'relative flex size-full min-h-[260px] items-center justify-center overflow-hidden rounded-2xl',
            'border border-white/10 bg-white/95 p-5',
          )}
          animate={
            generated
              ? {
                  boxShadow: [
                    '0 0 28px -4px rgb(59 130 246 / 0.5)',
                    '0 0 40px -2px rgb(168 85 247 / 0.45)',
                    '0 0 28px -4px rgb(59 130 246 / 0.5)',
                  ],
                }
              : { boxShadow: 'inset 0 0 40px rgb(168 85 247 / 0.08)' }
          }
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          {generated && value ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <QRCodeSVG
                value={value}
                size={220}
                level="M"
                bgColor="#ffffff"
                fgColor="#0b0b15"
                marginSize={2}
                className="rounded-lg"
              />
            </motion.div>
          ) : (
            <motion.div
              className="flex flex-col items-center gap-3 px-4 text-center"
              animate={{ opacity: [0.5, 0.85, 0.5] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <span className="flex size-16 items-center justify-center rounded-2xl bg-canvas/10">
                <QrCode className="size-9 text-muted" strokeWidth={1.25} />
              </span>
              <p className="text-sm font-medium text-canvas/60">
                QR preview
              </p>
              <p className="text-xs text-canvas/40">
                Tap Generate QR to create a scannable code
              </p>
            </motion.div>
          )}

          {corners.map((position, i) => (
            <ScannerCorner key={position} position={position} delay={i * 0.1} />
          ))}
        </motion.div>
      </motion.div>

      <motion.p className="relative mt-4 text-center text-[10px] uppercase tracking-widest text-muted-dim">
        {generated ? 'Customers scan to pay · Instant Web3 settlement' : 'Powered by Web3 Pay'}
      </motion.p>
    </motion.div>
  )
}
