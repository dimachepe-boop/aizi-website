import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import TelegramWidget from '@/components/TelegramWidget'

const inter = Inter({ subsets: ['latin', 'cyrillic'] })

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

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
                  var theme = localStorage.getItem('theme') || 'light';
                  document.documentElement.setAttribute('data-theme', theme);
                } catch (e) {
                  document.documentElement.setAttribute('data-theme', 'light');
                }
              })();
            `,
          }}
        />

        {/* Yandex.Metrika counter */}
        <script type="text/javascript" dangerouslySetInnerHTML={{
          __html: `
            (function(m,e,t,r,i,k,a){
                m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                m[i].l=1*new Date();
                for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window, document,'script','https://mc.yandex.ru/metrika/tag.js', 'ym');

            ym(114994763, 'init', {ssr:true, webvisor:true, clickmap:true, trackLinks:true, accurateTrackBounce:true});
          `
        }} />
        <noscript><div><img src="https://mc.yandex.ru/watch/114994763" style={{position:'absolute', left:'-9999px'}} alt="" /></div></noscript>
        {/* /Yandex.Metrika counter */}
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
