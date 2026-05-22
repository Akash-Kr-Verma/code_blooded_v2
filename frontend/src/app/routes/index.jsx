import { Suspense, useState, useEffect } from 'react'
import { Route, Routes, Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { AppShell } from '@/components/layout/AppShell'
import { PageLoader } from '@/components/layout/PageLoader'
import { ROUTES } from '@/app/routes/paths'
import {
  AddFundsPage,
  AiChatPage,
  AnalyticsPage,
  OnboardingPage,
  CrossChainTransferPage,
  DashboardPage,
  HistoryPage,
  MerchantQrPage,
  NftReceiptPage,
  PaymentSuccessPage,
  ProfilePage,
  ReceiptsHubPage,
  RechargeBillsPage,
  RecurringPaymentPage,
  RequestMoneyPage,
  ScanPage,
  SecurityCenterPage,
  SendMoneyPage,
} from '@/app/routes/lazyPages'

function LazyPage({ children }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>
}

function RequireAuth({ children }) {
  const { user, loading: authLoading, syncing } = useAuth()
  const location = useLocation()

  if (authLoading || syncing) {
    return <PageLoader message={syncing ? 'Verifying account...' : 'Loading...'} />
  }

  if (!user) {
    return <Navigate to={ROUTES.onboarding} state={{ from: location }} replace />
  }

  return children
}

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path={ROUTES.onboarding}
        element={
          <LazyPage>
            <OnboardingPage />
          </LazyPage>
        }
      />
      <Route element={<RequireAuth><AppShell /></RequireAuth>}>
        <Route
          path={ROUTES.home}
          element={
            <LazyPage>
              <DashboardPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.history}
          element={
            <LazyPage>
              <HistoryPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.scan}
          element={
            <LazyPage>
              <ScanPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.send}
          element={
            <LazyPage>
              <SendMoneyPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.recharge}
          element={
            <LazyPage>
              <RechargeBillsPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.request}
          element={
            <LazyPage>
              <RequestMoneyPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.merchantQr}
          element={
            <LazyPage>
              <MerchantQrPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.paymentSuccess}
          element={
            <LazyPage>
              <PaymentSuccessPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.ai}
          element={
            <LazyPage>
              <AiChatPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.receipts}
          element={
            <LazyPage>
              <ReceiptsHubPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.nftReceipt}
          element={
            <LazyPage>
              <NftReceiptPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.profile}
          element={
            <LazyPage>
              <ProfilePage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.addFunds}
          element={
            <LazyPage>
              <AddFundsPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.crossChain}
          element={
            <LazyPage>
              <CrossChainTransferPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.recurring}
          element={
            <LazyPage>
              <RecurringPaymentPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.analytics}
          element={
            <LazyPage>
              <AnalyticsPage />
            </LazyPage>
          }
        />
        <Route
          path={ROUTES.security}
          element={
            <LazyPage>
              <SecurityCenterPage />
            </LazyPage>
          }
        />
      </Route>
    </Routes>
  )
}
