import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { buildPaymentSuccessState } from '@/lib/payment'
import { ROUTES } from '@/app/routes/paths'

export function usePaymentNavigation() {
  const navigate = useNavigate()

  const navigateToSuccess = useCallback(
    (payload) => {
      navigate(ROUTES.paymentSuccess, { state: buildPaymentSuccessState(payload) })
    },
    [navigate],
  )

  return { navigateToSuccess }
}
