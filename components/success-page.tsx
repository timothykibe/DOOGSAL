'use client'

import { useEffect, useState } from 'react'
import { useApp } from '@/app/context'
import { CheckCircle2, Home, FileText, Printer } from 'lucide-react'

export function SuccessPage() {
  const { setCurrentPage, pendingAmount, pendingCard, addTransaction } = useApp()
  const [showReceipt, setShowReceipt] = useState(false)
  const [isPrinting, setIsPrinting] = useState(false)

  useEffect(() => {
    // Record the transaction
    if (pendingAmount && pendingCard) {
      addTransaction({
        amount: pendingAmount,
        cardLast4: pendingCard.last4,
        cardNetwork: pendingCard.network,
        status: 'success',
      })
    }
    // Show receipt after animation
    const timer = setTimeout(() => setShowReceipt(true), 500)
    return () => clearTimeout(timer)
  }, [pendingAmount, pendingCard, addTransaction])

  const handlePrintReceipt = () => {
    setIsPrinting(true)
    // Simulate printing animation
    setTimeout(() => {
      setIsPrinting(false)
    }, 1500)
  }

  return (
    <div className="page-container bg-gradient-to-b from-accent/5 to-background">
      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col items-center justify-center">
        {/* Success Animation */}
        <div className="mb-8">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 bg-accent/20 rounded-full animate-pulse"></div>
            <div className="absolute inset-2 bg-accent/10 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="flex items-center justify-center h-full">
              <CheckCircle2 className="w-16 h-16 text-accent" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {/* Success Message */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Payment Successful!</h1>
          <p className="text-muted-foreground">Your transaction has been processed</p>
        </div>

        {/* Receipt Printing Animation */}
        {showReceipt && (
          <div className={`mb-8 transition-all duration-500 ${isPrinting ? 'scale-95 opacity-50' : 'scale-100 opacity-100'}`}>
            <div className="inline-block">
              <Printer className={`w-12 h-12 text-primary ${isPrinting ? 'animate-bounce' : ''}`} />
            </div>
            {isPrinting && <p className="text-sm text-muted-foreground mt-2">Printing receipt...</p>}
          </div>
        )}

        {/* Transaction Details Card */}
        <div className="card-custom p-6 w-full max-w-sm mb-8 space-y-4">
          {/* Amount */}
          <div className="border-b border-border pb-4">
            <p className="text-sm text-muted-foreground mb-1">Amount</p>
            <p className="text-4xl font-bold text-primary">${pendingAmount.toFixed(2)}</p>
          </div>

          {/* Card Details */}
          <div className="space-y-3">
            <div>
              <p className="text-sm text-muted-foreground">Card</p>
              <div className="flex items-center gap-2 mt-1">
                <div>
                  {pendingCard?.network === 'Visa' && (
                    <div className="text-sm font-bold">VISA</div>
                  )}
                  {pendingCard?.network === 'Mastercard' && (
                    <div className="flex gap-1">
                      <div className="w-4 h-4 rounded-full bg-red-500"></div>
                      <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                    </div>
                  )}
                  {pendingCard?.network === 'Amex' && (
                    <div className="text-sm font-bold">AMEX</div>
                  )}
                </div>
                <p className="font-semibold">•••• {pendingCard?.last4}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Date & Time</p>
              <p className="font-semibold mt-1">{new Date().toLocaleString()}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Status</p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 rounded-full bg-accent"></div>
                <p className="font-semibold text-accent">Completed</p>
              </div>
            </div>
          </div>
        </div>

        {/* Confetti-like decoration */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-primary rounded-full opacity-0 animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${i * 0.15}s`,
              }}
            ></div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 w-full max-w-sm">
          <button
            onClick={handlePrintReceipt}
            disabled={isPrinting}
            className="btn-secondary w-full flex items-center justify-center gap-2 py-4 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Printer className="w-5 h-5" />
            {isPrinting ? 'Printing...' : 'Print Receipt'}
          </button>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => {
                setCurrentPage('home')
              }}
              className="btn-secondary flex items-center justify-center gap-2 py-4 rounded-xl"
            >
              <Home className="w-5 h-5" />
              Home
            </button>
            <button
              onClick={() => {
                setCurrentPage('transactions')
              }}
              className="btn-primary flex items-center justify-center gap-2 py-4 rounded-xl"
            >
              <FileText className="w-5 h-5" />
              History
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
