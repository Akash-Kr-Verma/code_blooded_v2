import { AnimatePresence, motion } from 'framer-motion'
import { MiniAiAvatar } from '@/components/chat/MiniAiAvatar'
import { slideUpFade } from '@/lib/motion'
import { cn } from '@/lib/cn'

const DOTS = [0, 1, 2]

export function TypingIndicator({ visible, label = 'Nova is thinking', className }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          variants={slideUpFade}
          initial="hidden"
          animate="visible"
          exit="exit"
          role="status"
          aria-live="polite"
          className={cn('mb-2 flex items-end gap-2.5 px-0.5 sm:mb-3', className)}
        >
          <MiniAiAvatar />
          <div className="glass-premium rounded-2xl rounded-bl-md px-4 py-3 shadow-[0_4px_24px_-6px_rgb(168_85_247/0.4)]">
            <div className="flex items-center gap-3">
              <span className="flex gap-1" aria-hidden>
                {DOTS.map((i) => (
                  <motion.span
                    key={i}
                    className="size-2 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan"
                    animate={{ opacity: [0.25, 1, 0.25], y: [0, -5, 0] }}
                    transition={{
                      duration: 0.9,
                      repeat: Infinity,
                      delay: i * 0.12,
                      ease: 'easeInOut',
                    }}
                  />
                ))}
              </span>
              <span className="text-xs font-medium text-muted">{label}</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
