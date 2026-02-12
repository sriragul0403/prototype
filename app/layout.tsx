import React from "react"
import type { Metadata } from 'next'
import { Nunito, Nunito_Sans } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import CivicsChatbot from '@/components/chatbot/civics-chatbot'
import './globals.css'

const nunito = Nunito({ subsets: ["latin"], variable: '--font-nunito' });
const nunitoSans = Nunito_Sans({ subsets: ["latin"], variable: '--font-nunito-sans' });

export const metadata: Metadata = {
  title: 'Civics for Young Citizens - Learn How Government Works!',
  description: 'An interactive educational platform for 6th-8th grade students to learn civics, understand government systems, and become responsible citizens.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${nunitoSans.variable} font-sans antialiased`}>
        {children}
        <CivicsChatbot />
        <Analytics />
      </body>
    </html>
  )
}
