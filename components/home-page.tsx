'use client'

import { useApp } from '@/app/context'
import { CreditCard, History, Settings, HelpCircle } from 'lucide-react'

export function HomePage() {
  const { setCurrentPage, transactions } = useApp()

  const menuItems = [
    {
      id: 'sale',
      title: 'Sale',
      icon: CreditCard,
      color: 'from-primary to-orange-600',
      action: () => setCurrentPage('amount'),
    },
    {
      id: 'transactions',
      title: 'Transactions',
      icon: History,
      color: 'from-blue-500 to-cyan-500',
      action: () => setCurrentPage('transactions'),
    },
    {
      id: 'settings',
      title: 'Settings',
      icon: Settings,
      color: 'from-purple-500 to-pink-500',
      action: () => {},
    },
    {
      id: 'help',
      title: 'Help',
      icon: HelpCircle,
      color: 'from-green-500 to-emerald-500',
      action: () => {},
    },
  ]

  return (
    <div className="page-container">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-orange-600 text-white p-6 pt-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold">Rigel Smart POS</h1>
            <p className="text-sm text-white/80">Fast & Secure Payments</p>
          </div>
          <div className="text-4xl">◉</div>
        </div>
        <div className="pt-4 border-t border-white/20">
          <p className="text-lg font-semibold">DOOGSAL Enterprise</p>
          <p className="text-xs text-white/70">Your Trusted Payment Partner</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 flex flex-col">
        {/* Quick Stats */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wide">Today&apos;s Activity</h2>
          <div className="card-custom p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Transactions</p>
                <p className="text-2xl font-bold text-foreground">{transactions.length}</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Total Amount</p>
                <p className="text-2xl font-bold text-primary">
                  ${transactions.reduce((sum, t) => sum + t.amount, 0).toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 gap-4 flex-1">
          {menuItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.id}
                onClick={item.action}
                disabled={item.id === 'settings' || item.id === 'help'}
                className={`rounded-2xl p-6 flex flex-col items-center justify-center text-white font-semibold transition-all duration-200 ${
                  item.id === 'settings' || item.id === 'help'
                    ? 'opacity-50 cursor-not-allowed'
                    : 'active:scale-95 hover:shadow-lg'
                } bg-gradient-to-br ${item.color}`}
              >
                <Icon className="w-8 h-8 mb-3" />
                <span className="text-sm">{item.title}</span>
              </button>
            )
          })}
        </div>

        {/* Footer Info */}
        <div className="mt-8 text-center text-xs text-muted-foreground">
          <p>Version 1.0 • Powered by Rigel</p>
        </div>
      </div>
    </div>
  )
}
