'use client'

import { useState } from 'react'
import { useApp } from '@/app/context'
import { CustomKeypad } from './custom-keypad'

export function AmountPage() {
  const { setCurrentPage, setPendingAmount } = useApp()
  const [amount, setAmount] = useState('')

  const handleSubmit = () => {
    if (amount && parseFloat(amount) > 0) {
      setPendingAmount(parseFloat(amount))
      setCurrentPage('card')
    }
  }

  const handleCancel = () => {
    setAmount('')
    setCurrentPage('home')
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-orange-600 text-white p-6 pt-8">
        <h1 className="text-2xl font-bold">Enter Sale Amount</h1>
        <p className="text-sm text-white/80">Securely process your payment</p>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col">
        <div className="flex-1 flex flex-col">
          <CustomKeypad
            value={amount}
            onChange={setAmount}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
          />
        </div>

        {/* Quick Amount Buttons */}
        <div className="mt-6 pt-6 border-t border-border">
          <p className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wide">Quick Amounts</p>
          <div className="grid grid-cols-4 gap-2">
            {['$10', '$25', '$50', '$100'].map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.slice(1))}
                className="btn-secondary py-2 text-sm"
              >
                {quickAmount}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
