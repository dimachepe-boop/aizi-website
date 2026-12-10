import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#1a1a1a] py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Логотип */}
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="AIzi" width={32} height={32} className="rounded-lg" />
            <span className="text-xl font-bold text-white">AIzi</span>
          </div>

          {/* Навигация */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <Link href="/hub" className="hover:text-white transition-colors">Hub</Link>
            <Link href="/lab" className="hover:text-white transition-colors">Lab</Link>
            <Link href="/pricing" className="hover:text-white transition-colors">Цены</Link>
            <Link href="/blog" className="hover:text-white transition-colors">Блог</Link>
            <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
          </nav>

          {/* Соцсети */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600">Соцсети:</span>
            <a 
              href="https://t.me/AI_on_easy" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-10 h-10 bg-[#1a1a1a] rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-[#252525] transition-all"
              aria-label="Telegram"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1a1a1a] text-center text-sm text-gray-600">
          © 2024 AIzi. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
