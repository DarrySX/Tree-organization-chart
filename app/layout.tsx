import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/react'
import './globals.css'

export const metadata: Metadata = {
  title: 'Organigrama Interactivo | Gestión Moderna de Organizaciones',
  description: 'Un hermoso organigrama interactivo construido con Next.js y React Flow. Incluye operaciones CRUD, diseño responsive y componentes de UI modernos.',
  generator: 'Next.js',
  keywords: 'organigrama, organigrama interactivo, react flow, next.js, gestión de empleados, diagrama interactivo, jerarquía empresarial',
  authors: [{ name: 'Desarrollador' }],
  openGraph: {
    title: 'Organigrama Interactivo',
    description: 'Organigrama moderno con operaciones CRUD completas',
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
