import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold gradient-text mb-4">Azi</h3>
            <p className="text-slate-400 text-sm">
              Искусственный интеллект для бизнеса и профессионалов
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Продукты</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><Link href="/hub" className="hover:text-white">Azi Hub</Link></li>
              <li><Link href="/lab" className="hover:text-white">Azi Lab</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Компания</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#" className="hover:text-white">О нас</a></li>
              <li><a href="#" className="hover:text-white">Блог</a></li>
              <li><a href="#" className="hover:text-white">Карьера</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Контакты</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>hello@azi.ru</li>
              <li><a href="#" className="hover:text-white">Telegram</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-800 text-center text-sm text-slate-500">
          © 2024 Azi. Все права защищены.
        </div>
      </div>
    </footer>
  )
}
