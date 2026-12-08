import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image 
              src="/logo.png" 
              alt="Aizi" 
              width={28} 
              height={28}
              className="rounded-lg"
            />
            <span className="text-lg font-bold text-slate-900 dark:text-white">Aizi</span>
          </div>

          <nav className="flex flex-wrap justify-center gap-4 text-sm text-slate-600 dark:text-slate-400">
            <Link href="/hub" className="hover:text-slate-900 dark:hover:text-white">Aizi Hub</Link>
            <Link href="/lab" className="hover:text-slate-900 dark:hover:text-white">Aizi Lab</Link>
            <Link href="/pricing" className="hover:text-slate-900 dark:hover:text-white">Цены</Link>
            <Link href="/blog" className="hover:text-slate-900 dark:hover:text-white">Блог</Link>
            <Link href="/faq" className="hover:text-slate-900 dark:hover:text-white">FAQ</Link>
          </nav>

          <a 
            href="https://t.me/AI_on_easy" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
          >
            Telegram
          </a>
        </div>

        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-500 dark:text-slate-400">
          © 2024 Aizi. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
