import { cn } from '@/lib/cn'

export function AmountInput({
  label = 'Amount',
  currency = 'USD',
  value,
  onChange,
  className,
  placeholder = '0.00',
  ...props
}) {
  return (
    <div className={cn('space-y-2', className)}>
      <label className="text-sm font-medium text-muted">{label}</label>
      <div className={cn('input-well flex items-center justify-center gap-2 px-3 py-5 sm:py-6')}>
        <span className="shrink-0 text-lg font-semibold text-muted sm:text-xl">{currency}</span>
        <input
          type="text"
          inputMode="decimal"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={cn(
            'min-w-0 flex-1 max-w-[200px] bg-transparent text-center font-mono font-bold tracking-tight text-white outline-none',
            'text-3xl sm:text-4xl',
            'placeholder:text-muted-dim/50',
          )}
          {...props}
        />
      </div>
    </div>
  )
}
