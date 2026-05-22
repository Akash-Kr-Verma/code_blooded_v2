import { useEffect, useId } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Link2, ShieldCheck, X } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { IconButton } from '@/components/ui/IconButton'
import { CoinbaseWalletLogo, MetaMaskLogo, WalletConnectLogo } from '@/components/wallet/WalletLogos'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { easeCinematic, easeOut } from '@/lib/motion'

const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.28, ease: easeOut } },
  exit: { opacity: 0, transition: { duration: 0.22 } },
}

const panelVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 380, damping: 32, mass: 0.85 },
  },
  exit: {
    opacity: 0,
    y: 16,
    scale: 0.96,
    transition: { duration: 0.22, ease: easeOut },
  },
}

const cardVariants = {
  hidden: { opacity: 0, y: 18, rotateX: -8 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    rotateX: 0,
    transition: { delay: 0.1 + i * 0.08, duration: 0.45, ease: easeCinematic },
  }),
}

export function WalletConnectionModal({ isOpen, onClose, onConnected }) {
  const uid = useId().replace(/:/g, '')
  const reduced = useReducedMotion()

  useEffect(() => {
    if (!isOpen) return undefined
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [isOpen, onClose])

  const wallets = [
    {
      id: 'metamask',
      name: 'MetaMask',
      tagline: 'Browser & mobile · Industry standard',
      Icon: MetaMaskLogo,
      accent: 'from-[#f6851b]/25 via-neon-orange/10 to-transparent',
      ring: 'ring-orange-400/30',
    },
    {
      id: 'walletconnect',
      name: 'WalletConnect',
      tagline: 'Scan QR · 300+ wallets',
      Icon: WalletConnectLogo,
      accent: 'from-neon-blue/25 via-neon-cyan/10 to-transparent',
      ring: 'ring-neon-blue/35',
    },
    {
      id: 'coinbase',
      name: 'Coinbase Wallet',
      tagline: 'Self-custody · Passkeys & biometrics',
      Icon: CoinbaseWalletLogo,
      accent: 'from-[#0052ff]/20 via-neon-blue/10 to-transparent',
      ring: 'ring-[#3b82f6]/35',
    },
  ]

  const handleConnect = (walletId) => {
    onConnected?.(walletId)
    onClose()
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          key="wallet-connection-layer"
          className="fixed inset-0 z-[100] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial="hidden"
          animate="visible"
          exit="hidden"
        >
          <motion.button
            type="button"
            aria-label="Close wallet modal"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="absolute inset-0 bg-canvas/80 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${uid}-wallet-title`}
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={cn(
              'relative z-10 w-full max-w-[min(100%,22rem)] overflow-hidden rounded-3xl',
              'border border-white/[0.12] bg-canvas-card/92 shadow-[0_0_0_1px_rgb(255_255_255/0.04),0_24px_80px_-20px_rgb(0_0_0/0.75)]',
              'backdrop-blur-2xl',
            )}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.15]"
              style={{
                backgroundImage: `
                  linear-gradient(90deg, rgb(168 85 247 / 0.08) 1px, transparent 1px),
                  linear-gradient(rgb(168 85 247 / 0.06) 1px, transparent 1px)
                `,
                backgroundSize: '18px 18px',
              }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-24 size-56 rounded-full bg-neon-purple/35 blur-3xl"
              animate={reduced ? undefined : { opacity: [0.35, 0.55, 0.35], scale: [1, 1.05, 1] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -bottom-16 -left-12 size-48 rounded-full bg-neon-cyan/20 blur-3xl"
              animate={reduced ? undefined : { opacity: [0.25, 0.45, 0.25] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            />

            <div className="relative border-b border-white/10 px-5 pb-4 pt-5">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-neon-purple/25 bg-neon-purple/10 px-2.5 py-1">
                    <Link2 className="size-3.5 text-neon-purple" strokeWidth={2} />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-neon-purple">
                      Web3
                    </span>
                  </div>
                  <h2 id={`${uid}-wallet-title`} className="title-page text-xl sm:text-2xl">
                    Connect wallet
                  </h2>
                  <p className="subtitle-page mt-1 max-w-[280px]">
                    Secure, non-custodial link. Choose your provider to continue on-chain.
                  </p>
                </div>
                <IconButton label="Close" onClick={onClose} className="shrink-0 glass-strong">
                  <X className="size-5" strokeWidth={2} />
                </IconButton>
              </div>

              <div className="mt-4 flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
                <ShieldCheck className="size-4 shrink-0 text-neon-green" strokeWidth={2} />
                <p className="text-[11px] leading-snug text-muted">
                  Encrypted session · You approve every signature · Mock demo — no real funds moved
                </p>
              </div>
            </div>

            <div className="relative space-y-3 px-4 py-5" style={{ perspective: 960 }}>
              {wallets.map((w, i) => (
                <motion.div
                  key={w.id}
                  custom={i}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  className="relative"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <motion.div
                    className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.04] p-4 shadow-[inset_0_1px_0_0_rgb(255_255_255/0.06)] transition-shadow duration-300 hover:border-white/15 hover:shadow-neon-purple/20"
                    whileHover={reduced ? undefined : { y: -3 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 28 }}
                  >
                    <div
                      aria-hidden
                      className={cn(
                        'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100',
                        w.accent,
                      )}
                    />
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-60"
                      style={{
                        background:
                          'linear-gradient(120deg, rgb(168 85 247 / 0.5), rgb(34 211 238 / 0.35), rgb(59 130 246 / 0.45))',
                      }}
                    />

                    <div className="relative flex items-center gap-4">
                      <motion.div
                        className="relative shrink-0"
                        animate={reduced ? undefined : { y: [0, -4, 0] }}
                        transition={{ duration: 3.4 + i * 0.35, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <div
                          className={cn(
                            'relative flex size-14 items-center justify-center rounded-2xl ring-2 ring-offset-2 ring-offset-canvas-card',
                            'bg-gradient-to-br from-white/12 to-white/[0.03] transition-shadow duration-300 group-hover:shadow-neon-purple',
                            w.ring,
                          )}
                        >
                          <w.Icon className="relative z-[1] size-9" />
                        </div>
                      </motion.div>

                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-bold tracking-tight text-white">{w.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">{w.tagline}</p>
                      </div>

                      <GradientButton
                        type="button"
                        size="sm"
                        className="min-w-[5.5rem] shrink-0 shadow-neon-purple ring-1 ring-white/10"
                        onClick={() => handleConnect(w.id)}
                      >
                        Connect
                      </GradientButton>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>

            <div className="relative border-t border-white/10 px-5 py-3 text-center">
              <p className="text-[10px] font-medium uppercase tracking-wider text-muted-dim">
                EIP-1193 providers · Demo UI only
              </p>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  )
}
