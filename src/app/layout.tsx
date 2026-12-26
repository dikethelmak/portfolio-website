import type { Metadata } from 'next'
import Navigation from '@/components/Navigation'
import SiteFooter from '@/components/SiteFooter'
import { ImageModalProvider } from '@/components/ImageModal'
import CustomCursor from '@/components/CustomCursor'
import './globals.css'

export const metadata: Metadata = {
  title: 'Thelma Dike | MBA Candidate (AMBS) · Fintech & AI Product & GTM',
  description:
    'Thelma Dike — MBA Candidate at Alliance Manchester Business School with 8+ years scaling financial infrastructure ($9B+ GTV across 14 African markets) and enterprise AI systems for Apple and Verizon/NVIDIA.',
  icons: { icon: '/assets/favicon.svg' },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-bg text-text antialiased">
        <a
          href="#main-content"
          className="absolute -top-full left-4 z-[9999] px-4 py-2 bg-bright text-bg text-sm font-bold rounded focus:top-2 transition-[top] duration-150"
        >
          Skip to content
        </a>
        <CustomCursor />
        <ImageModalProvider>
          <div className="min-h-screen flex flex-col">
            <Navigation />
            <div className="flex-1 pb-8">
              {children}
            </div>
            <SiteFooter />
            <div className="pb-24" />
          </div>
        </ImageModalProvider>
      </body>
    </html>
  )
}
