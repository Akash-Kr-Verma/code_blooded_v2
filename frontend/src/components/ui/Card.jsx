import { cn } from '@/lib/cn'

/** Static card shell — same chrome as primary surfaces. */
export function Card({ className, children, ...props }) {
  return (
    <div className={cn('surface-card p-4', className)} {...props}>
      {children}
    </div>
  )
}
