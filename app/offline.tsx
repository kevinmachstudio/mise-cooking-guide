'use client'

import { useEffect } from 'react'

export default function Offline() {
  useEffect(() => {
    if (process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
      const base = process.env.NEXT_PUBLIC_BASE_PATH || ''
      void navigator.serviceWorker.register(base + '/sw.js').catch(() => {})
    }
  }, [])
  return null
}
