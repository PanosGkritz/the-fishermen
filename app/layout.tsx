
import type { Metadata } from 'next'
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from 'next/font/google'
import './globals.css'
import { home, siteUrl } from './lib/metadata'
import SiteHeader from './components/SiteHeader'
import SiteFooter from './components/SiteFooter'

const sofiaSans = Sofia_Sans({
  variable: '--font-sofia-sans',
  subsets: ['latin', 'greek'],
})

const sofiaCondensed = Sofia_Sans_Extra_Condensed({
  variable: '--font-sofia-condensed',
  subsets: ['latin', 'greek'],
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: home.title,
    template: '%s | THE FISHERMEN',
  },
  description: home.description,
  // Google Search Console. Αν σβηστεί, χάνεται η επαλήθευση.
  verification: { google: 'eoYVlnftJTa1x_93Hi183yQ288-K-OrPvVyQV97NCE4' },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="el"
      data-scroll-behavior="smooth"
      className={`${sofiaSans.variable} ${sofiaCondensed.variable} h-full motion-safe:scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </body>
    </html>
  )
}
