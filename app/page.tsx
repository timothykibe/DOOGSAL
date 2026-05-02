'use client'

import { AppProvider, useApp } from './context'
import { HomePage } from '@/components/home-page'
import { AmountPage } from '@/components/amount-page'
import { CardPage } from '@/components/card-page'
import { SuccessPage } from '@/components/success-page'
import { TransactionsPage } from '@/components/transactions-page'

function PageContent() {
  const { currentPage } = useApp()

  return (
    <>
      {currentPage === 'home' && <HomePage />}
      {currentPage === 'amount' && <AmountPage />}
      {currentPage === 'card' && <CardPage />}
      {currentPage === 'success' && <SuccessPage />}
      {currentPage === 'transactions' && <TransactionsPage />}
    </>
  )
}

export default function Home() {
  return (
    <AppProvider>
      <PageContent />
    </AppProvider>
  )
}
