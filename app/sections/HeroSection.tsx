'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const roles = ['Vibe Coder', 'Full-Stack Dev', 'UI Craftsman', 'Idea Shipper']

export default function HeroSection() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const particlesRef = useRef<HTMLDivElement>(null)

  // Typewriter effect
  useEffect(() => {
    const current = roles[roleIdx]
    let timeout: NodeJS.Timeout

    if (!isDeleting && displayText === current) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setRoleIdx(prev => (prev + 1) % roles.length)
    } else {
      const speed = isDeleting ? 50 : 100
      timeout = setTimeout(() => {
        setDisplayText(prev =>
          isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
        )
      }, speed)
    }
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, roleIdx])

  // Floating particles
  useEffect(() => {
    if (!particlesRef.current) return
    const container = particlesRef.current
    const count = 20

    for (let i = 0; i < count; i++) {
      const p = document.createElement('div')
      p.className = 'absolute w-0.5 h-0.5 rounded-full'
      p.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        background: ${Math.random() > 0.5 ? '#7c3aed' : '#06b6d4'};
        opacity: ${Math.random() * 0.5 + 0.1};
        animation: particle ${Math.random() * 10 + 10}s linear ${Math.random() * 10}s infinite;
      `
      container.appendChild(p)
    }
  }, [])

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      {/* Scan line */}
      <div className="scan-line" />

      {/* Particles */}
      <div ref={particlesRef} className="absolute inset-0 overflow-hidden pointer-events-none" />

      {/* Background orbs */}
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-2/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20 flex flex-col lg:flex-row items-center gap-16">
        {/* Text side */}
        <div className="flex-1 text-center lg:text-left">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-accent/30 bg-accent/5 rounded-full mb-6 font-mono text-xs text-neon tracking-widest">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
            AVAILABLE FOR WORK
          </div>

          {/* Name */}
          <h1 className="font-display text-5xl lg:text-7xl font-extrabold leading-none mb-4 tracking-tight">
            <span className="text-foreground block">I'M</span>
            <span className="gradient-text glow-text block">DEVIT</span>
          </h1>

          {/* Typewriter role */}
          <div className="font-mono text-lg lg:text-xl text-muted mb-6 h-8 flex items-center justify-center lg:justify-start gap-0">
            <span className="text-accent-2">&gt; </span>
            <span className="text-neon ml-2">{displayText}</span>
            <span className="cursor-blink" />
          </div>

          {/* Description */}
          <p className="text-muted leading-relaxed max-w-lg mx-auto lg:mx-0 mb-10 text-sm lg:text-base">
            Building software by vibe — shipping fast, iterating faster. I blend technical precision
            with creative intuition to craft products that feel alive.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
            <a
              href="#projects"
              className="group relative px-8 py-3 bg-accent text-white font-mono text-sm tracking-widest rounded-lg overflow-hidden glow-accent transition-all hover:scale-105 btn-shimmer"
            >
              VIEW PROJECTS
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border border-border text-foreground font-mono text-sm tracking-widest rounded-lg hover:border-accent/50 hover:text-neon transition-all"
            >
              CONTACT ME
            </a>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 justify-center lg:justify-start">
            {[
              { label: 'Projects', value: '20+' },
              { label: 'Vibes', value: '∞' },
              { label: 'POS', value: '☕' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="font-display text-2xl font-bold gradient-text">{stat.value}</div>
                <div className="font-mono text-xs text-muted tracking-widest mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Photo side */}
        <div className="flex-shrink-0 relative">
          {/* Decorative rings */}
          <div className="absolute inset-0 rounded-full border border-accent/20 scale-110 animate-ping" style={{ animationDuration: '3s' }} />
          <div className="absolute inset-0 rounded-full border border-accent-2/10 scale-125" />

          {/* Hexagon clip frame */}
          <div
            className="relative w-64 h-64 lg:w-80 lg:h-80 avatar-pulse rounded-full overflow-hidden border-2 border-accent/50"
            style={{ background: 'linear-gradient(135deg, #7c3aed22, #06b6d422)' }}
          >
            {/* Replace with your actual image: public/profile.jpg */}
            <div className="absolute inset-0">
              <Image src="/Devit.png" alt="DEVIT" fill className="object-cover" />
            </div>

            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent pointer-events-none" />
          </div>

          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 bg-surface border border-border rounded-xl px-3 py-2 flex items-center gap-2 shadow-xl">
            <span className="text-lg">⚡</span>
            <div>
              <div className="font-mono text-xs text-neon font-bold">VIBE CODER</div>
              <div className="font-mono text-[10px] text-muted">& Technical</div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted animate-bounce">
        <span className="font-mono text-[10px] tracking-widest">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent to-transparent" />
      </div>
    </section>
  )
}
