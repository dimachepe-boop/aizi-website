import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image 
                src="/logo.png" 
                alt="Aizi Logo" 
                width={32} 
                height={32}
                className="rounded-lg"
              />
              <span className="text-xl font-bold text-white">Aizi</span>
            </div>
            <p className="text-slate-400 text-sm">
              Искусственный интеллект для бизнеса и профессионалов
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Продукты</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/hub" className="hover:text-white">Aizi Hub</Link></li>
              <li><Link href="/lab" className="hover:text-white">Aizi Lab</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="https://t.me/AI_on_easy" className="hover:text-white">О нас</a></li>
              <li><a href="https://t.me/AI_on_easy" className="hover:text-white">Блог</a></li>
              <li><a href="https://t.me/AI_on_easy" className="hover:text-white">Карьера</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>hello@aizi.ru</li>
              <li><a href="https://t.me/AI_on_easy" className="hover:text-white">Telegram</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          © 2024 Aizi. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
