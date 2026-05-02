'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export interface Transaction {
  id: string
  amount: number
  cardLast4: string
  cardNetwork: string
  timestamp: Date
  status: 'success' | 'failed'
}

interface AppContextType {
  transactions: Transaction[]
  addTransaction: (transaction: Omit<Transaction, 'id' | 'timestamp'>) => void
  currentPage: 'home' | 'amount' | 'card' | 'success' | 'transactions'
  setCurrentPage: (page: 'home' | 'amount' | 'card' | 'success' | 'transactions') => void
  pendingAmount: number
  setPendingAmount: (amount: number) => void
  pendingCard: { last4: string; network: string } | null
  setPendingCard: (card: { last4: string; network: string } | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [currentPage, setCurrentPage] = useState<'home' | 'amount' | 'card' | 'success' | 'transactions'>('home')
  const [pendingAmount, setPendingAmount] = useState(0)
  const [pendingCard, setPendingCard] = useState<{ last4: string; network: string } | null>(null)

  const addTransaction = (transaction: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date(),
    }
    setTransactions(prev => [newTransaction, ...prev])
  }

  return (
    <AppContext.Provider
      value={{
        transactions,
        addTransaction,
        currentPage,
        setCurrentPage,
        pendingAmount,
        setPendingAmount,
        pendingCard,
        setPendingCard,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
