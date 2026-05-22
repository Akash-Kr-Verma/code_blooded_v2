import { Children, cloneElement, isValidElement } from 'react'
import { motion } from 'framer-motion'
import { useMotion } from '@/hooks/useMotion'
import { cn } from '@/lib/cn'
import { SectionTitle } from '@/components/ui/SectionTitle'

export function GlassSection({ title, action, children, className, animate = true }) {
  const { staggerContainer } = useMotion()
  const Wrapper = animate ? motion.section : 'section'
  const wrapperProps = animate
    ? { variants: staggerContainer, initial: 'hidden', animate: 'visible' }
    : {}

  const rows = Children.map(children, (child, index) =>
    isValidElement(child) ? cloneElement(child, { index, key: child.key ?? index }) : child,
  )

  return (
    <Wrapper {...wrapperProps} className={cn('mb-5 last:mb-0', className)}>
      {title ? (
        <SectionTitle action={action} animate={animate}>
          {title}
        </SectionTitle>
      ) : null}
      <div className="surface-card divide-y divide-white/[0.08] overflow-hidden">
        {rows}
      </div>
    </Wrapper>
  )
}
