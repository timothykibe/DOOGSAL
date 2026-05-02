'use client'

import { Delete, ArrowLeft } from 'lucide-react'

interface CustomKeypadProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onCancel: () => void
}

export function CustomKeypad({ value, onChange, onSubmit, onCancel }: CustomKeypadProps) {
  const handleKeyPress = (key: string) => {
    if (key === 'backspace') {
      onChange(value.slice(0, -1))
    } else if (key === '.') {
      if (!value.includes('.')) {
        onChange(value + '.')
      }
    } else {
      // Limit to 2 decimal places
      if (value.includes('.')) {
        const [whole, decimals] = value.split('.')
        if (decimals.length < 2) {
          onChange(value + key)
        }
      } else {
        onChange(value + key)
      }
    }
  }

  const keypadButtons = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', 'backspace'],
  ]

  return (
    <div className="space-y-4">
      {/* Display */}
      <div className="bg-white rounded-xl p-6 border-2 border-primary">
        <p className="text-sm text-muted-foreground mb-2">Amount</p>
        <div className="flex items-baseline gap-1">
          <span className="text-4xl font-bold text-primary">$</span>
          <input
            type="text"
            value={value || '0'}
            readOnly
            className="text-5xl font-bold text-foreground bg-transparent outline-none flex-1"
          />
        </div>
      </div>

      {/* Keypad Grid */}
      <div className="space-y-3">
        {keypadButtons.map((row, rowIdx) => (
          <div key={rowIdx} className="grid grid-cols-3 gap-3">
            {row.map((key) => (
              <button
                key={key}
                onClick={() => handleKeyPress(key)}
                className={`keypad-btn h-16 flex items-center justify-center text-2xl ${
                  key === 'backspace' ? 'col-span-1' : ''
                }`}
              >
                {key === 'backspace' ? <Delete className="w-6 h-6" /> : key}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 pt-4">
        <button
          onClick={onCancel}
          className="btn-secondary flex items-center justify-center gap-2 py-4"
        >
          <ArrowLeft className="w-5 h-5" />
          Cancel
        </button>
        <button
          onClick={onSubmit}
          disabled={!value || parseFloat(value) <= 0}
          className={`btn-primary flex items-center justify-center gap-2 py-4 disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          Continue
        </button>
      </div>
    </div>
  )
}
