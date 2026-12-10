import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { profile } from '@/lib/data'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })

export const metadata = {
  metadataBase: new URL('https://mide-gold.vercel.app'),
  title: { default: `${profile.name} · ${profile.role}`, template: `%s · ${profile.name}` },
  description: profile.intro,
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: profile.intro,
    images: ['/img/me/headshot.jpg'],
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang='en' className={sans.variable}>
      <body>
        <a href='#main' className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-gray-900 focus:px-4 focus:py-2 focus:text-white'>
          Skip to content
        </a>
        <Header />
        <main id='main'>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
