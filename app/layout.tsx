import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Devit Nang — Vibe Coder & Developer',
  description: 'Portfolio of a Vibe Coder & Technical Developer. Building with vibes, shipping with precision.',
  openGraph: {
    title: 'Devit Nang — Vibe Coder & Developer',
    description: 'Portfolio of a Vibe Coder & Technical Developer.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;1,9..40,300&family=Space+Mono:ital,wght@0,400;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-foreground font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
