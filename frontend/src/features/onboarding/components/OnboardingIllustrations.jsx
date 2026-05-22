import { motion } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'

function Orb({ className, reduced, delay = 0 }) {
  return (
    <motion.div
      aria-hidden
      className={cn('absolute rounded-full blur-3xl', className)}
      animate={reduced ? undefined : { opacity: [0.35, 0.6, 0.35], scale: [1, 1.08, 1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )
}

function GaslessIllustration({ reduced }) {
  return (
    <motion.div className="relative mx-auto aspect-square w-full max-w-[280px]" initial={false}>
      <Orb className="left-1/2 top-1/2 size-48 -translate-x-1/2 -translate-y-1/2 bg-neon-green/30" reduced={reduced} />
      <motion.div
        className="absolute inset-8 rounded-[2rem] border border-white/10 bg-white/[0.04] backdrop-blur-xl"
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="flex h-full flex-col items-center justify-center gap-3 p-6">
          <motion.div
            className="flex size-20 items-center justify-center rounded-3xl gradient-primary shadow-neon-purple"
            animate={reduced ? undefined : { rotate: [0, 3, -3, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <span className="font-mono text-3xl font-bold text-white">₹</span>
          </motion.div>
          <motion.span
            className="rounded-full border border-neon-green/40 bg-neon-green/15 px-4 py-1.5 text-sm font-bold text-neon-green shadow-neon-green"
            animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            0% gas fee
          </motion.span>
          <div className="flex gap-2">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="size-2 rounded-full bg-neon-cyan"
                animate={reduced ? undefined : { opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
              />
            ))}
          </div>
        </div>
      </motion.div>
      <motion.div
        className="absolute -right-1 top-12 rounded-xl border border-white/10 bg-canvas-card/90 px-3 py-2 text-[10px] font-semibold text-muted"
        animate={reduced ? undefined : { x: [0, 4, 0] }}
        transition={{ duration: 2.8, repeat: Infinity }}
      >
        GAS <span className="text-neon-green line-through">$2.40</span>
      </motion.div>
    </motion.div>
  )
}

function CrossChainIllustration({ reduced }) {
  return (
    <motion.div className="relative mx-auto aspect-square w-full max-w-[280px]" initial={false}>
      <Orb className="right-4 top-8 size-40 bg-neon-purple/35" reduced={reduced} />
      <Orb className="bottom-8 left-4 size-36 bg-neon-blue/25" reduced={reduced} delay={0.5} />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="absolute left-[12%] top-[28%] flex size-16 flex-col items-center justify-center rounded-2xl border border-neon-purple/40 bg-gradient-to-br from-neon-purple-dim/40 to-neon-purple/20 shadow-neon-purple"
          animate={reduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0 }}
        >
          <span className="text-xs font-bold text-white">ETH</span>
        </motion.div>
        <motion.div
          className="absolute right-[12%] top-[28%] flex size-16 flex-col items-center justify-center rounded-2xl border border-neon-cyan/40 bg-gradient-to-br from-neon-blue/30 to-neon-cyan/20 shadow-neon-blue"
          animate={reduced ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.4 }}
        >
          <span className="text-xs font-bold text-white">POL</span>
        </motion.div>
        <svg className="absolute inset-0 size-full" viewBox="0 0 280 280" aria-hidden>
          <motion.path
            d="M 70 120 Q 140 80 210 120"
            fill="none"
            stroke="url(#bridge-grad)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, repeat: Infinity, repeatType: 'reverse', repeatDelay: 0.5 }}
          />
          <defs>
            <linearGradient id="bridge-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
        </svg>
        <motion.div
          className="absolute left-1/2 top-[48%] flex size-12 -translate-x-1/2 items-center justify-center rounded-full border border-neon-purple/50 bg-neon-purple/20"
          animate={reduced ? undefined : { scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-lg">⇄</span>
        </motion.div>
      </div>
    </motion.div>
  )
}

function QrIllustration({ reduced }) {
  return (
    <motion.div className="relative mx-auto aspect-square w-full max-w-[280px]" initial={false}>
      <Orb className="left-1/2 top-1/3 size-44 -translate-x-1/2 bg-neon-cyan/25" reduced={reduced} />
      <motion.div
        className="absolute left-1/2 top-1/2 w-[58%] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-2 border-white/15 bg-canvas-card/80 p-3 shadow-neon-blue backdrop-blur-xl"
        animate={reduced ? undefined : { y: [0, -4, 0] }}
        transition={{ duration: 3.2, repeat: Infinity }}
      >
        <motion.div className="relative aspect-square overflow-hidden rounded-2xl border border-neon-cyan/30 bg-canvas">
          <motion.div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(90deg, rgb(34 211 238 / 0.15) 1px, transparent 1px), linear-gradient(rgb(34 211 238 / 0.15) 1px, transparent 1px)',
              backgroundSize: '12px 12px',
            }}
          />
          <div className="absolute inset-4 grid grid-cols-5 grid-rows-5 gap-1">
            {Array.from({ length: 25 }, (_, i) => (
              <motion.span
                key={i}
                className={cn('rounded-sm', i % 3 === 0 ? 'bg-neon-cyan' : 'bg-white/20')}
                initial={{ opacity: 0.4 }}
                animate={reduced ? undefined : { opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, delay: (i % 5) * 0.1 }}
              />
            ))}
          </div>
          <motion.div
            className="absolute inset-x-0 h-0.5 bg-gradient-to-r from-transparent via-neon-cyan to-transparent shadow-[0_0_12px_rgb(34_211_238)]"
            animate={reduced ? undefined : { top: ['10%', '85%', '10%'] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
          />
        </motion.div>
      </motion.div>
      <motion.div
        className="absolute bottom-[18%] right-[14%] rounded-xl gradient-primary px-3 py-2 text-xs font-bold text-white shadow-neon-purple"
        animate={reduced ? undefined : { scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Pay
      </motion.div>
    </motion.div>
  )
}

function AiIllustration({ reduced }) {
  return (
    <motion.div className="relative mx-auto aspect-square w-full max-w-[280px]" initial={false}>
      <Orb className="left-1/2 top-1/2 size-52 -translate-x-1/2 -translate-y-1/2 bg-neon-purple/30" reduced={reduced} />
      <motion.div
        className="absolute left-1/2 top-[42%] size-24 -translate-x-1/2 -translate-y-1/2 rounded-full gradient-primary shadow-neon-fab ring-4 ring-white/10"
        animate={reduced ? undefined : { scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity }}
      >
        <motion.div
          className="flex size-full items-center justify-center"
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 48 48" className="size-12 text-white" aria-hidden>
            <circle cx="24" cy="24" r="8" fill="currentColor" opacity="0.9" />
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              d="M24 4v6M24 38v6M4 24h6M38 24h6M9 9l4 4M35 35l4 4M35 9l-4 4M9 35l4-4"
            />
          </svg>
        </motion.div>
      </motion.div>
      {[
        { text: 'Spending up 12%', pos: 'left-[8%] top-[22%]', delay: 0 },
        { text: 'Safe to send?', pos: 'right-[6%] top-[30%]', delay: 0.3 },
        { text: 'Gas sponsored ✓', pos: 'left-[10%] bottom-[28%]', delay: 0.6 },
      ].map((bubble) => (
        <motion.div
          key={bubble.text}
          className={cn(
            'absolute max-w-[120px] rounded-2xl border border-white/10 bg-white/[0.08] px-3 py-2 text-[11px] font-medium text-white backdrop-blur-md',
            bubble.pos,
          )}
          animate={reduced ? undefined : { y: [0, -4, 0], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 2.5, repeat: Infinity, delay: bubble.delay }}
        >
          {bubble.text}
        </motion.div>
      ))}
    </motion.div>
  )
}

function NftIllustration({ reduced }) {
  return (
    <motion.div className="relative mx-auto aspect-square w-full max-w-[280px]" initial={false}>
      <Orb className="bottom-4 right-8 size-40 bg-neon-orange/20" reduced={reduced} />
      <Orb className="left-6 top-6 size-36 bg-neon-purple/30" reduced={reduced} delay={0.3} />
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ perspective: 800 }}
        animate={reduced ? undefined : { rotateY: [0, 12, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="relative size-36">
          <motion.div
            className="absolute inset-0 rounded-2xl border border-neon-purple/40 bg-gradient-to-br from-neon-purple/30 via-canvas-card to-neon-blue/20 shadow-neon-purple"
            style={{ transform: 'rotateX(8deg) rotateY(-12deg)' }}
          />
          <motion.div
            className="absolute inset-2 flex flex-col items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] backdrop-blur-sm"
            style={{ transform: 'rotateX(8deg) rotateY(-12deg) translateZ(20px)' }}
          >
            <span className="text-[10px] font-semibold uppercase tracking-widest text-neon-purple">
              Receipt
            </span>
            <span className="mt-1 font-mono text-lg font-bold text-white text-glow">#WP-2847</span>
            <span className="mt-2 text-xs text-neon-green">Minted ✓</span>
          </motion.div>
        </div>
      </motion.div>
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="absolute size-2 rounded-full bg-neon-cyan"
          style={{
            left: `${30 + i * 22}%`,
            top: `${20 + i * 15}%`,
          }}
          animate={reduced ? undefined : { opacity: [0, 1, 0], scale: [0.5, 1.2, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.35 }}
        />
      ))}
    </motion.div>
  )
}

const ILLUSTRATIONS = {
  gasless: GaslessIllustration,
  'cross-chain': CrossChainIllustration,
  qr: QrIllustration,
  ai: AiIllustration,
  nft: NftIllustration,
}

export function OnboardingIllustration({ slideId, className }) {
  const reduced = useReducedMotion()
  const Comp = ILLUSTRATIONS[slideId] ?? GaslessIllustration

  return (
    <motion.div className={cn('relative w-full', className)}>
      <Comp reduced={reduced} />
    </motion.div>
  )
}
