import { cn } from '@/lib/cn'

export function MobileShell({ className, children }) {
  return (
    <div
      className={cn(
        'mx-auto flex min-h-dvh w-full max-w-md flex-col',
        'px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-[max(1rem,env(safe-area-inset-top))]',
        className,
      )}
    >
      {children}
    </div>
  )
}
