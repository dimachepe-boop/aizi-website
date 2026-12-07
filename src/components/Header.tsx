'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import ContactModal from './ContactModal'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
        <nav className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Image 
                src="/logo.png" 
                alt="Aizi Logo" 
                width={40} 
                height={40}
                className="rounded-xl"
              />
              <span className="text-2xl font-bold text-white">Aizi</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link 
                href="/hub" 
                className="text-slate-300 hover:text-white transition-colors"
              >
                Aizi Hub
              </Link>
              <Link 
                href="/lab" 
                className="text-slate-300 hover:text-white transition-colors"
              >
                Aizi Lab
              </Link>
              <ThemeToggle />
              <button 
                onClick={() => setIsContactOpen(true)}
                className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg transition-colors text-white"
              >
                Связаться
              </button>
            </div>

            <div className="md:hidden flex items-center gap-4">
              <ThemeToggle />
              <button 
                className="text-slate-300"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>

          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
              <Link href="/hub" className="text-slate-300 hover:text-white">Aizi Hub</Link>
              <Link href="/lab" className="text-slate-300 hover:text-white">Aizi Lab</Link>
              <button 
                onClick={() => {
                  setIsContactOpen(true)
                  setIsMenuOpen(false)
                }}
                className="text-blue-400 text-left"
              >
                Связаться
              </button>
            </div>
          )}
        </nav>
      </header>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
    </>
  )
}
