import { lazy } from 'react'

export const OnboardingPage = lazy(() =>
  import('@/features/onboarding/OnboardingPage').then((m) => ({ default: m.OnboardingPage })),
)
export const DashboardPage = lazy(() =>
  import('@/features/dashboard/DashboardPage').then((m) => ({ default: m.DashboardPage })),
)
export const HistoryPage = lazy(() =>
  import('@/features/history/HistoryPage').then((m) => ({ default: m.HistoryPage })),
)
export const ScanPage = lazy(() =>
  import('@/features/scan/ScanPage').then((m) => ({ default: m.ScanPage })),
)
export const SendMoneyPage = lazy(() =>
  import('@/features/send/SendMoneyPage').then((m) => ({ default: m.SendMoneyPage })),
)
export const RechargeBillsPage = lazy(() =>
  import('@/features/recharge/RechargeBillsPage').then((m) => ({ default: m.RechargeBillsPage })),
)
export const RequestMoneyPage = lazy(() =>
  import('@/features/request/RequestMoneyPage').then((m) => ({ default: m.RequestMoneyPage })),
)
export const MerchantQrPage = lazy(() =>
  import('@/features/merchant/MerchantQrPage').then((m) => ({ default: m.MerchantQrPage })),
)
export const PaymentSuccessPage = lazy(() =>
  import('@/features/success/PaymentSuccessPage').then((m) => ({ default: m.PaymentSuccessPage })),
)
export const AiChatPage = lazy(() =>
  import('@/features/ai/AiChatPage').then((m) => ({ default: m.AiChatPage })),
)
export const ReceiptsHubPage = lazy(() =>
  import('@/features/receipts/ReceiptsHubPage').then((m) => ({ default: m.ReceiptsHubPage })),
)
export const NftReceiptPage = lazy(() =>
  import('@/features/receipts/NftReceiptPage').then((m) => ({ default: m.NftReceiptPage })),
)
export const ProfilePage = lazy(() =>
  import('@/features/profile/ProfilePage').then((m) => ({ default: m.ProfilePage })),
)
export const AddFundsPage = lazy(() =>
  import('@/features/add-funds/AddFundsPage').then((m) => ({ default: m.AddFundsPage })),
)
export const CrossChainTransferPage = lazy(() =>
  import('@/features/cross-chain/CrossChainTransferPage').then((m) => ({
    default: m.CrossChainTransferPage,
  })),
)
export const RecurringPaymentPage = lazy(() =>
  import('@/features/recurring/RecurringPaymentPage').then((m) => ({
    default: m.RecurringPaymentPage,
  })),
)
export const AnalyticsPage = lazy(() =>
  import('@/features/analytics/AnalyticsPage').then((m) => ({ default: m.AnalyticsPage })),
)
export const SecurityCenterPage = lazy(() =>
  import('@/features/security/SecurityCenterPage').then((m) => ({
    default: m.SecurityCenterPage,
  })),
)
