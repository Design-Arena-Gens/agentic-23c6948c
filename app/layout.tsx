import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Romantic Embrace',
  description: 'A beautiful romantic scene of freedom and happiness',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
