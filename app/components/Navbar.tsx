'use client'

import { useState, useEffect } from 'react'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Profile', href: '#profile' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = navItems.map(i => i.href.replace('#', ''))
      for (const section of sections.reverse()) {
        const el = document.getElementById(section)
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(section)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-bg/90 backdrop-blur-xl border-b border-border/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="font-mono text-sm text-neon tracking-widest hover:glow-text transition-all">
          <span className="text-muted">&gt;_</span>
          <span className="gradient-text font-bold">PORTFOLIO</span>
        </a>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {navItems.map(item => {
            const id = item.href.replace('#', '')
            const isActive = active === id
            return (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`relative px-4 py-2 font-mono text-xs tracking-widest uppercase transition-all duration-300 rounded ${
                    isActive
                      ? 'text-neon'
                      : 'text-muted hover:text-foreground'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-accent/10 border border-accent/30 rounded" />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* CTA */}
        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/30 text-neon font-mono text-xs tracking-widest rounded hover:bg-accent/20 hover:border-accent/60 transition-all btn-shimmer"
        >
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          HIRE ME
        </a>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-foreground p-2"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : '' }} />
          <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ opacity: menuOpen ? 0 : 1 }} />
          <div className="w-5 h-0.5 bg-current transition-all" style={{ transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : '' }} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-surface/95 backdrop-blur-xl border-b border-border">
          {navItems.map(item => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-3 font-mono text-xs tracking-widest text-muted hover:text-neon hover:bg-accent/5 transition-all uppercase"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  )
}
