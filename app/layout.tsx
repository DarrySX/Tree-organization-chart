import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Interactive Org Chart | Modern Organization Management',
  description: 'A beautiful, interactive organization chart built with Next.js and React Flow. Features CRUD operations, responsive design, and modern UI components.',
  generator: 'Next.js',
  keywords: 'organization chart, org chart, react flow, next.js, employee management, interactive diagram',
  authors: [{ name: 'Your Name' }],
  openGraph: {
    title: 'Interactive Org Chart',
    description: 'Modern organization chart with CRUD operations',
    type: 'website',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased bg-gradient-to-br from-slate-50 to-slate-100 min-h-screen">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
