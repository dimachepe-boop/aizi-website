'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import ContactModal from './ContactModal'

const NAV_ITEMS = [
  { href: '/', label: 'Главная' },
  { href: '/hub', label: 'Hub' },
  { href: '/lab', label: 'Lab' },
  { href: '/pricing', label: 'Цены' },
  { href: '/blog', label: 'Блог' },
  { href: '/faq', label: 'FAQ' },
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
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/'
    return pathname.startsWith(href)
  }

  return (
    <>
      <header 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-white border-b border-gray-200 shadow-sm' 
            : 'bg-transparent'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="AIzi" 
                width={36} 
                height={36}
                className="rounded-lg"
              />
              <span className={`text-lg font-bold tracking-tight transition-colors ${isScrolled ? 'text-black' : 'text-white'}`}>
                AIzi
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors ${
                    isActive(item.href)
                      ? isScrolled ? 'text-black' : 'text-white'
                      : isScrolled ? 'text-gray-500 hover:text-black' : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setIsContactOpen(true)}
                className={`hidden sm:inline-flex items-center text-sm font-medium px-6 py-2.5 rounded-full transition-all ${
                  isScrolled 
                    ? 'bg-black text-white hover:bg-gray-800' 
                    : 'bg-white text-black hover:bg-gray-200'
                }`}
              >
                Связаться
              </button>

              <button 
                className={`lg:hidden p-2 transition-colors ${isScrolled ? 'text-gray-600' : 'text-gray-400'}`}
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
          <div className={`lg:hidden border-t ${isScrolled ? 'bg-white border-gray-200' : 'bg-[#0a0a0a] border-[#1a1a1a]'}`}>
            <nav className="container mx-auto px-6 py-6 flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-base font-medium py-2 ${
                    isActive(item.href) 
                      ? isScrolled ? 'text-black' : 'text-white'
                      : isScrolled ? 'text-gray-500' : 'text-gray-400'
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
                className={`mt-4 px-6 py-3 rounded-full text-sm font-medium text-left ${
                  isScrolled ? 'bg-black text-white' : 'bg-white text-black'
                }`}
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
