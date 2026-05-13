import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'CineSearch — Galería de Películas y Series',
  description: 'Busca y descubre películas y series usando la API de OMDb',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-zinc-950 text-white">
        <Navbar />
        <main>{children}</main>
      </body>
    </html>
  )
}
