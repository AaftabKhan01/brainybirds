import React from "react"
import type { Metadata, Viewport } from 'next'
import { Nunito, Fredoka } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const nunito = Nunito({ subsets: ["latin"], variable: '--font-nunito' });
const fredoka = Fredoka({ subsets: ["latin"], variable: '--font-fredoka' });

export const metadata: Metadata = {
  title: 'Brainy Birds School - Nurturing Bright Minds | Play Group to 8th Class',
  description: 'Brainy Birds School in Shivpuri (M.P) offers quality education from Play Group to 8th Class. Safe environment, smart digital classrooms, robotics & science activities. Call: 9827356188',
  generator: 'v0.app',
  icons: {
    icon: '/brainy-birds-logo.png',
    apple: '/brainy-birds-logo.png',
  },
}

export const viewport: Viewport = {
  themeColor: '#1e3a5f',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <body className={`${nunito.variable} ${fredoka.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
