import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TelegramWidget from '@/components/TelegramWidget'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const metadata: Metadata = {
  title: 'AIzi — ИИ для бизнеса и обучение',
  description: 'Платформа искусственного интеллекта для компаний (AIzi Hub) и практическое обучение ИИ для профессионалов (AIzi Lab)',
  keywords: 'искусственный интеллект, ИИ для бизнеса, обучение ИИ, автоматизация, AI инструменты',
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.ico',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'AIzi — ИИ инфраструктура',
    description: 'Готовые ИИ-решения для бизнеса и образование для специалистов',
    type: 'website',
    locale: 'ru_RU',
    images: ['/logo.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
        <TelegramWidget />
      </body>
    </html>
  )
}
