const STORAGE_KEY = 'web3-pay-onboarding-complete'

export function hasCompletedOnboarding() {
  if (typeof window === 'undefined') return true
  return localStorage.getItem(STORAGE_KEY) === 'true'
}

export function completeOnboarding() {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, 'true')
}

export function resetOnboarding() {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}
