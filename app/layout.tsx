import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = { title: 'VeriFind', description: 'AI-поиск с опорой на авторитетные источники' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ru"><body className="antialiased">{children}</body></html>
}
