import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { BottomNav } from '@/components/layout/BottomNav'
import { cn } from '@/lib/cn'

const fullscreenRoutes = ['/scan', '/payment/success', '/ai', '/receipts/nft']

export function AppShell() {
  const location = useLocation()
  const isFullscreen = fullscreenRoutes.includes(location.pathname)

  return (
    <div className="relative mx-auto min-h-dvh w-full max-w-md overscroll-none">
      <div
        aria-hidden
        className={cn(
          'pointer-events-none fixed inset-0 mx-auto max-w-md',
          'bg-[radial-gradient(circle_at_20%_30%,rgb(124_58_237/0.15),transparent_45%)]',
          'bg-[radial-gradient(circle_at_80%_70%,rgb(59_130_246/0.1),transparent_40%)]',
        )}
      />

      <main
        className={cn(
          'relative flex min-h-dvh flex-col',
          !isFullscreen && 'page-padding pb-nav',
        )}
      >
        <AnimatePresence mode="wait">
          <Outlet key={location.pathname} />
        </AnimatePresence>
      </main>

      {!isFullscreen && <BottomNav />}
    </div>
  )
}
