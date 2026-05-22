import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { ScreenHeader } from '@/components/layout/ScreenHeader'
import { StickyActionBar } from '@/components/ui/StickyActionBar'
import { useGoBack } from '@/hooks/useGoBack'
import { cn } from '@/lib/cn'

export function FeaturePage({
  title,
  subtitle,
  onBack,
  backFallback,
  headerClassName,
  customHeader,
  footer,
  action,
  stickyAction,
  stagger = false,
  className,
  children,
}) {
  const goBack = useGoBack(backFallback)
  const handleBack = onBack ?? goBack
  const { pageTransition: pageMotion, staggerContainer: staggerVariants, fadeUp: fade } =
    useMotion()

  const body = stagger ? (
    <motion.div
      variants={staggerVariants}
      initial="hidden"
      animate="visible"
      className="section-stack min-h-0 flex-1"
    >
      {children}
    </motion.div>
  ) : (
    <div className="section-stack min-h-0 flex-1">{children}</div>
  )

  return (
    <motion.div
      {...pageMotion}
      className={cn('flex min-h-0 flex-1 flex-col gap-1', className)}
    >
      {customHeader ?? (
        <ScreenHeader
          title={title}
          onBack={handleBack}
          rightAction={action?.headerAction}
          className={headerClassName}
        />
      )}

      {subtitle ? (
        <motion.p
          variants={fade}
          initial="hidden"
          animate="visible"
          custom={0}
          className="-mt-1 mb-1 px-1 text-center text-sm leading-relaxed text-muted"
        >
          {subtitle}
        </motion.p>
      ) : null}

      {body}

      {stickyAction ? (
        <StickyActionBar
          label={stickyAction.label}
          icon={stickyAction.icon}
          onClick={stickyAction.onClick}
          disabled={stickyAction.disabled}
          footer={stickyAction.footer ?? footer}
          variant={stickyAction.variant}
          className={stickyAction.className}
        />
      ) : footer && !stickyAction ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.25, duration: 0.3 }}
          className="mt-2 px-2 pb-1 text-center text-[11px] leading-relaxed text-muted-dim"
        >
          {footer}
        </motion.p>
      ) : null}
    </motion.div>
  )
}
