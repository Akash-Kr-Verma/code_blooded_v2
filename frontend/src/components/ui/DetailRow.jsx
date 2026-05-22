import { cn } from '@/lib/cn'

export function DetailRow({ label, value, mono = false, className }) {
  return (
    <div className={cn('flex items-start justify-between gap-4 py-3', className)}>
      <span className="shrink-0 text-sm text-muted">{label}</span>
      <span
        className={cn(
          'text-right text-sm font-medium text-white',
          mono && 'font-mono text-xs break-all',
          typeof value !== 'string' && 'inline-flex justify-end',
        )}
      >
        {value}
      </span>
    </div>
  )
}
