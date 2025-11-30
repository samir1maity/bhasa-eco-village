// app/layout.tsx
import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Bhasa Eco Village - Premium Plots at Joka Swaminarayan Temple',
  description: 'Premium real estate plots starting from ₹1,50,000. Instant registration, easy EMI options, and modern amenities. Located near Joka Swaminarayan Temple.',
  keywords: 'real estate, plots, Joka, Swaminarayan Temple, EMI, registration, mutation',
  icons: {
    icon: '/assests/logo.jpg',
    shortcut: '/assests/logo.jpg',
    apple: '/assests/logo.jpg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

