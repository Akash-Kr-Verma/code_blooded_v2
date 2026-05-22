import { useCallback, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { GradientButton } from '@/components/ui/GradientButton'
import { OnboardingIllustration } from '@/features/onboarding/components/OnboardingIllustrations'
import { onboardingSlides } from '@/features/onboarding/data/slides'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/cn'
import { easeCinematic, easeOut } from '@/lib/motion'

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: easeCinematic },
  },
  exit: (direction) => ({
    x: direction > 0 ? -60 : 60,
    opacity: 0,
    scale: 0.98,
    transition: { duration: 0.32, ease: easeOut },
  }),
}

const textVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: (delay) => ({
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.4, ease: easeOut },
  }),
}

export function OnboardingCarousel({ onComplete, onSkip, className }) {
  const reduced = useReducedMotion()
  const [[index, direction], setIndex] = useState([0, 0])
  const slide = onboardingSlides[index]
  const isLast = index === onboardingSlides.length - 1
  const isFirst = index === 0

  const paginate = useCallback((newDirection) => {
    setIndex(([i]) => {
      const next = i + newDirection
      if (next < 0 || next >= onboardingSlides.length) return [i, newDirection]
      return [next, newDirection]
    })
  }, [])

  const goNext = () => {
    if (isLast) {
      onComplete?.()
      return
    }
    paginate(1)
  }

  const goPrev = () => {
    if (!isFirst) paginate(-1)
  }

  const handleDragEnd = (_, info) => {
    const threshold = 60
    if (info.offset.x < -threshold || info.velocity.x < -400) {
      if (!isLast) paginate(1)
      else onComplete?.()
    } else if (info.offset.x > threshold || info.velocity.x > 400) {
      if (!isFirst) paginate(-1)
    }
  }

  return (
    <div className={cn('flex min-h-dvh flex-col', className)}>
      <header className="relative z-10 flex shrink-0 items-center justify-between px-5 pt-[max(1rem,env(safe-area-inset-top))]">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="flex size-9 items-center justify-center rounded-xl gradient-primary text-sm font-bold text-white shadow-neon-purple">
            W3
          </span>
          <span className="text-sm font-semibold tracking-tight text-white">Web3 Pay</span>
        </motion.div>
        <motion.button
          type="button"
          onClick={onSkip ?? onComplete}
          className="rounded-full px-3 py-2 text-sm font-semibold text-muted transition-colors hover:text-white"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Skip
        </motion.button>
      </header>

      <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide.id}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            drag={reduced ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
            className="flex min-h-0 flex-1 flex-col px-5"
          >
            <div
              aria-hidden
              className={cn(
                'pointer-events-none absolute inset-x-0 top-0 h-[55%] bg-gradient-to-b opacity-60',
                slide.accent,
              )}
            />

            <motion.div
              className="relative flex min-h-[42vh] flex-1 items-center justify-center py-4 sm:min-h-[44vh]"
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={0.05}
            >
              <OnboardingIllustration slideId={slide.id} />
            </motion.div>

            <motion.div
              className="relative z-10 shrink-0 pb-2 pt-2 text-center"
              variants={textVariants}
              initial="hidden"
              animate="visible"
              custom={0.15}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-neon-purple">
                {slide.eyebrow}
              </p>
              <h1 className="title-page mt-2 text-[1.75rem] sm:text-3xl">{slide.title}</h1>
              <p className="subtitle-page mx-auto mt-3 max-w-[320px]">{slide.description}</p>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <footer className="relative z-10 shrink-0 space-y-5 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-2">
        <motion.div
          className="flex items-center justify-center gap-2"
          layout
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25 }}
        >
          {onboardingSlides.map((s, i) => (
            <motion.button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}: ${s.title}`}
              aria-current={i === index ? 'step' : undefined}
              onClick={() => setIndex([i, i > index ? 1 : -1])}
              className="relative flex h-2 items-center justify-center p-1"
            >
              <span
                className={cn(
                  'block h-2 rounded-full transition-all duration-300',
                  i === index
                    ? 'w-7 gradient-primary shadow-neon-purple'
                    : 'w-2 bg-white/20 hover:bg-white/35',
                )}
              />
            </motion.button>
          ))}
        </motion.div>

        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <GradientButton
            type="button"
            variant="glass"
            size="lg"
            className="size-12 shrink-0 px-0"
            disabled={isFirst}
            onClick={goPrev}
            aria-label="Previous slide"
          >
            <ChevronLeft className="size-5" />
          </GradientButton>
          <GradientButton
            type="button"
            size="lg"
            className={cn('flex-1 gap-2 shadow-neon-purple', slide.glow)}
            onClick={goNext}
          >
            {isLast ? 'Get started' : 'Continue'}
            {!isLast ? <ChevronRight className="size-5" /> : null}
          </GradientButton>
        </motion.div>
      </footer>
    </div>
  )
}
