import { useCallback, useState } from 'react'

export function useAmountField(initial = '') {
  const [amount, setAmount] = useState(initial)

  const onAmountChange = useCallback((e) => {
    const raw = e.target.value.replace(/[^\d.]/g, '')
    setAmount(raw)
  }, [])

  const numericAmount = Number(amount) || 0
  const isValid = numericAmount > 0

  return {
    amount,
    setAmount,
    onAmountChange,
    numericAmount,
    isValid,
  }
}
