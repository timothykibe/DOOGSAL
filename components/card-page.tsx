'use client'

import { useState } from 'react'
import { useApp } from '@/app/context'
import { ArrowLeft } from 'lucide-react'

export function CardPage() {
  const { setCurrentPage, pendingAmount, setPendingCard } = useApp()
  const [cardNumber, setCardNumber] = useState('')
  const [cardHolder, setCardHolder] = useState('')
  const [expiryMonth, setExpiryMonth] = useState('')
  const [expiryYear, setExpiryYear] = useState('')
  const [cvv, setCvv] = useState('')

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const formatted = cleaned.match(/.{1,4}/g)?.join(' ') || cleaned
    return formatted
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '')
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(formatCardNumber(value))
    }
  }

  const getCardNetwork = (cardNum: string) => {
    const num = cardNum.replace(/\s/g, '')
    if (num.startsWith('4')) return 'Visa'
    if (num.startsWith('5')) return 'Mastercard'
    if (num.startsWith('3')) return 'Amex'
    return 'Card'
  }

  const handleSubmit = () => {
    const cardNum = cardNumber.replace(/\s/g, '')
    if (cardNum.length === 16 && cardHolder && expiryMonth && expiryYear && cvv.length >= 3) {
      setPendingCard({
        last4: cardNum.slice(-4),
        network: getCardNetwork(cardNumber),
      })
      setCurrentPage('success')
    }
  }

  const cardNetwork = getCardNetwork(cardNumber)
  const last4 = cardNumber.replace(/\s/g, '').slice(-4)
  const isValid = cardNumber.replace(/\s/g, '').length === 16 && cardHolder && expiryMonth && expiryYear && cvv.length >= 3

  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-orange-600 text-white p-6 pt-8">
        <div className="mb-4">
          <h1 className="text-2xl font-bold">Secure Card Payment</h1>
          <p className="text-sm text-white/80">Amount: <span className="font-semibold">${pendingAmount.toFixed(2)}</span></p>
        </div>
        <div className="bg-white/20 backdrop-blur-sm rounded-lg px-3 py-2">
          <p className="text-xs font-semibold text-white">🔒 Secured by CyberSource</p>
          <p className="text-xs text-white/80">Your payment information is encrypted and secure</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col overflow-y-auto">
        {/* Card Preview */}
        <div className="mb-8 slide-animation">
          <div className="relative bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-2xl p-6 h-48 text-white shadow-xl border border-slate-700 overflow-hidden">
            {/* Card Background Design */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
            </div>

            <div className="relative flex flex-col justify-between h-full">
              {/* Card Network Logo */}
              <div className="flex items-center justify-between">
                <div className="text-2xl font-bold">◉</div>
                <div className="text-right">
                  {cardNetwork === 'Visa' && (
                    <div className="text-xl font-bold tracking-wider">VISA</div>
                  )}
                  {cardNetwork === 'Mastercard' && (
                    <div className="flex gap-1">
                      <div className="w-6 h-6 rounded-full bg-red-500"></div>
                      <div className="w-6 h-6 rounded-full bg-yellow-500"></div>
                    </div>
                  )}
                  {cardNetwork === 'Amex' && (
                    <div className="text-sm font-bold">AMEX</div>
                  )}
                </div>
              </div>

              {/* Card Number */}
              <div>
                <p className="text-xs text-gray-400 mb-1">CARD NUMBER</p>
                <p className="text-xl font-mono tracking-widest">{cardNumber || '•••• •••• •••• ••••'}</p>
              </div>

              {/* Card Holder & Expiry */}
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs text-gray-400">CARDHOLDER</p>
                  <p className="font-semibold text-sm">{cardHolder.toUpperCase() || 'YOUR NAME'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-gray-400">EXPIRES</p>
                  <p className="font-semibold text-sm">{expiryMonth && expiryYear ? `${expiryMonth}/${expiryYear}` : 'MM/YY'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Form Fields */}
        <div className="space-y-4 flex-1">
          {/* Card Number */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Card Number</label>
            <input
              type="text"
              value={cardNumber}
              onChange={handleCardNumberChange}
              placeholder="1234 5678 9012 3456"
              className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary bg-white text-foreground placeholder:text-muted-foreground font-mono"
            />
          </div>

          {/* Card Holder */}
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Cardholder Name</label>
            <input
              type="text"
              value={cardHolder}
              onChange={(e) => setCardHolder(e.target.value)}
              placeholder="John Doe"
              className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary bg-white text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Expiry & CVV */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Month</label>
              <input
                type="text"
                value={expiryMonth}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '')
                  if (val.length <= 2) setExpiryMonth(val)
                }}
                placeholder="MM"
                maxLength={2}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary bg-white text-foreground text-center font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">Year</label>
              <input
                type="text"
                value={expiryYear}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '')
                  if (val.length <= 2) setExpiryYear(val)
                }}
                placeholder="YY"
                maxLength={2}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary bg-white text-foreground text-center font-mono"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">CVV</label>
              <input
                type="text"
                value={cvv}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, '')
                  if (val.length <= 4) setCvv(val)
                }}
                placeholder="123"
                maxLength={4}
                className="w-full px-4 py-3 border-2 border-border rounded-lg focus:outline-none focus:border-primary bg-white text-foreground text-center font-mono"
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-6 border-t border-border mt-6">
          <button
            onClick={() => setCurrentPage('amount')}
            className="btn-secondary flex items-center justify-center gap-2 py-4"
          >
            <ArrowLeft className="w-5 h-5" />
            Back
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isValid}
            className={`btn-primary py-4 disabled:opacity-50 disabled:cursor-not-allowed font-semibold`}
          >
            Complete Payment
          </button>
        </div>
      </div>
    </div>
  )
}
