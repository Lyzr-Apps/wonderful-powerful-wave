import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Aviation Underwriting Intelligence System',
  description: 'AI-powered aviation insurance underwriting platform with multi-dimensional risk analysis',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  )
}
