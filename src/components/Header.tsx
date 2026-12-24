'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import ContactModal from './ContactModal'

const NAV_ITEMS = [
  { href: '/', label: 'ГЛАВНАЯ' },
  { href: '/hub', label: 'HUB' },
  { href: '/lab', label: 'LAB' },
  { href: '/consulting', label: 'КОНСАЛТИНГ' },
  { href: '/pricing', label: 'ЦЕНЫ' },
  { href: '/blog', label: 'БЛОГ' },
  { href: '/faq', label: 'FAQ' },
  { href: '/#contact', label: 'КОНТАКТЫ' },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    const openContact = () => setIsContactOpen(true)
    window.addEventListener('open-contact', openContact)
    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('open-contact', openContact)
    }
  }, [])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-white border-b border-gray-200 shadow-sm transition-all duration-500">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/logo.png?v=2" 
                alt="AIzi" 
                width={36} 
                height={36}
                className="rounded-lg"
              />
              <span className="text-lg font-bold tracking-tight text-black">
                AIzi
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? item.href === '/agents' || item.href === '/bots'
                        ? 'text-ORANGE-500'
                        : 'text-black'
                      : 'text-gray-500 hover:text-black'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsContactOpen(true)}
                className="hidden sm:inline-flex items-center bg-ORANGE-500 text-white text-sm font-medium px-6 py-2.5 rounded-full hover:bg-ORANGE-600 transition-all"
              >
                Связаться
              </button>

              <button 
                className="lg:hidden p-2 text-gray-600"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200">
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium py-2 ${
                    isActive(item.href) ? 'text-black' : 'text-gray-500'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
              <button 
                onClick={() => {
                  setIsContactOpen(true)
                  setIsMenuOpen(false)
                }}
                className="mt-4 bg-ORANGE-500 text-white px-6 py-3 rounded-full text-sm font-medium text-left"
              >
                Связаться
              </button>
            </nav>
          </div>
        )}
      </header>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  )
}
