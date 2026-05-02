'use client'

import { useEffect, useState } from 'react'

interface SplashScreenProps {
  onComplete: () => void
}

export function SplashScreen({ onComplete }: SplashScreenProps) {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(false)
      onComplete()
    }, 2500)

    return () => clearTimeout(timer)
  }, [onComplete])

  if (!show) return null

  return (
    <div className="splash-container">
      <div className="text-center">
        <div className="splash-logo">
          ◉
        </div>
        <h1 className="text-4xl font-bold text-white mt-6">Rigel</h1>
        <p className="splash-text">Smart POS</p>
        <div className="mt-8 flex justify-center gap-2">
          <div className="h-2 w-2 rounded-full bg-white/60 animate-pulse"></div>
          <div className="h-2 w-2 rounded-full bg-white/60 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="h-2 w-2 rounded-full bg-white/60 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    </div>
  )
}
