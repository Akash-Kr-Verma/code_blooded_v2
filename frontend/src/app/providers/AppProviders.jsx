import { MotionConfig } from 'framer-motion'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '@/app/providers/ThemeProvider'
import { AuthProvider } from '@/context/AuthContext'

export function AppProviders({ children }) {
  return (
    <AuthProvider>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <BrowserRouter>{children}</BrowserRouter>
        </ThemeProvider>
      </MotionConfig>
    </AuthProvider>
  )
}
