import { cn } from '@/lib/cn'

export function InputField({
  label,
  icon: Icon,
  prefix,
  className,
  inputClassName,
  id,
  ...props
}) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className={cn('space-y-2', className)}>
      {label && (
        <label htmlFor={inputId} className="text-sm font-medium text-muted">
          {label}
        </label>
      )}
      <div className={cn('input-well flex items-center gap-3 px-4 py-3.5')}>
        {Icon && <Icon className="size-5 shrink-0 text-neon-purple" strokeWidth={1.75} />}
        {prefix && (
          <span className="shrink-0 border-r border-white/10 pr-3 text-sm font-medium text-white/80">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          className={cn(
            'min-w-0 flex-1 bg-transparent text-sm text-white outline-none',
            'placeholder:text-muted-dim',
            inputClassName,
          )}
          {...props}
        />
      </div>
    </div>
  )
}
