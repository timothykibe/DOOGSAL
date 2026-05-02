'use client'

import { useApp } from '@/app/context'
import { ArrowLeft, CreditCard } from 'lucide-react'

export function TransactionsPage() {
  const { setCurrentPage, transactions } = useApp()

  const getCardIcon = (network: string) => {
    switch (network) {
      case 'Visa':
        return (
          <div className="text-xs font-bold text-blue-600">VISA</div>
        )
      case 'Mastercard':
        return (
          <div className="flex gap-1">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          </div>
        )
      case 'Amex':
        return (
          <div className="text-xs font-bold text-blue-700">AMEX</div>
        )
      default:
        return <CreditCard className="w-4 h-4 text-muted-foreground" />
    }
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-orange-600 text-white p-6 pt-8">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setCurrentPage('home')}
            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-2xl font-bold">Transactions</h1>
            <p className="text-sm text-white/80">{transactions.length} total transactions</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">No Transactions</h3>
              <p className="text-muted-foreground mb-6">You haven&apos;t made any transactions yet</p>
              <button
                onClick={() => setCurrentPage('home')}
                className="btn-primary px-6 py-3 rounded-lg"
              >
                Make Your First Sale
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {/* Summary */}
            <div className="card-custom p-4 mb-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Total Revenue</p>
                  <p className="text-2xl font-bold text-primary">
                    ${transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Total Transactions</p>
                  <p className="text-2xl font-bold text-foreground">{transactions.length}</p>
                </div>
              </div>
            </div>

            {/* Transactions List */}
            <div className="space-y-2">
              {transactions.map((transaction) => (
                <div
                  key={transaction.id}
                  className="card-custom p-4 flex items-center justify-between hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-4 flex-1">
                    {/* Card Icon */}
                    <div className="p-3 bg-secondary rounded-lg">
                      {getCardIcon(transaction.cardNetwork)}
                    </div>

                    {/* Transaction Info */}
                    <div className="flex-1">
                      <div className="flex items-baseline gap-2">
                        <p className="font-semibold text-foreground">{transaction.cardNetwork}</p>
                        <p className="text-sm text-muted-foreground">•••• {transaction.cardLast4}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(transaction.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">
                      ${transaction.amount.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-1 mt-1 justify-end">
                      <div className="w-2 h-2 rounded-full bg-success"></div>
                      <p className="text-xs text-success font-semibold">Completed</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
