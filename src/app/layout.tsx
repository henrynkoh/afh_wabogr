import type { Metadata } from 'next'
import './globals.css'
import { Nav } from '@/components/Nav'

export const metadata: Metadata = {
  title: 'AFH WABO-Ready | Property to Initial Inspection',
  description: 'Find single-family homes in Lewis, Thurston, Pierce WA and prepare for WABO/DSHS AFH initial inspection using AI agents.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <Nav />
        <main className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
