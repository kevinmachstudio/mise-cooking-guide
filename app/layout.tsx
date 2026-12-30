import type { Metadata, Viewport } from 'next'
import './dining.css'

const base = process.env.NEXT_PUBLIC_BASE_PATH || ''

export const metadata: Metadata = {
  title: 'Bites & Detours',
  description: 'Places I recommend and places I want to try.',
  manifest: base + '/manifest.webmanifest',
  icons: {
    icon: [
      { url: base + '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: base + '/icon-compass.svg', type: 'image/svg+xml', sizes: 'any' },
    ],
    apple: base + '/icon-192.png',
  },
  appleWebApp: { capable:true, title:'Bites & Detours', statusBarStyle:'default' },
}
export const viewport: Viewport = { width:'device-width', initialScale:1, viewportFit:'cover', themeColor:'#ffffff' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" suppressHydrationWarning><body>{children}</body></html>
}
