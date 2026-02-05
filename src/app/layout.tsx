import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Nadeem Fruit | Premium Apples from Kashmir Valley',
  description: 'Premium apples sourced directly from Kashmir Valley farmers. The soul of Kashmir in every bite.',
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>{children}</body>
    </html>
  )
}
