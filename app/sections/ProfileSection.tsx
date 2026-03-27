'use client'

import { useEffect, useRef } from 'react'

const facts = [
  { icon: '📍', label: 'Location', value: 'Phnom Penh, Cambodia' },
  { icon: '💼', label: 'Role', value: 'Vibe Coder & Developer' },
  { icon: '🎓', label: 'Education', value: 'SETEC Institute' },
  { icon: '📧', label: 'Email', value: 'devit.nang@gmail.com' },
  { icon: '🐙', label: 'GitHub', value: '@devitnang' },
  { icon: '💬', label: 'Telegram', value: '@nangdevit' },
]

const timeline = [
  { year: '2024', title: 'Leveled Up', desc: 'Started vibe coding everything — AI-assisted, fast-shipped, production-grade.' },
  { year: '2023', title: 'First SaaS', desc: 'Built and launched a product from 0→1, learning the full dev stack.' },
  { year: '2022', title: 'First Code', desc: 'Wrote "Hello World" and immediately wanted to rebuild the web.' },
]

export default function ProfileSection() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.section-fade').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="profile" ref={ref} className="py-28 px-6 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="section-fade mb-16 text-center">
          <span className="font-mono text-xs text-accent tracking-widest">// SECTION 01</span>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold mt-2 gradient-text">Profile</h2>
          <div className="w-16 h-px bg-gradient-to-r from-accent to-accent-2 mx-auto mt-4" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Bio */}
          <div className="section-fade space-y-6">
            <div className="bg-surface border border-border rounded-2xl p-6 font-mono text-sm">
              <div className="flex items-center gap-2 mb-4 border-b border-border pb-3">
                <span className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-muted text-xs ml-2">profile.ts</span>
              </div>
              <div className="text-muted leading-7">
                <span className="text-accent">const</span>{' '}
                <span className="text-neon">developer</span>{' '}
                <span className="text-foreground">= {'{'}</span>
                <br />
                {'  '}<span className="text-accent-2">name</span>
                <span className="text-foreground">: </span>
                <span className="text-green-400">"Devit Nang"</span>
                <span className="text-foreground">,</span>
                <br />
                {'  '}<span className="text-accent-2">type</span>
                <span className="text-foreground">: </span>
                <span className="text-green-400">"Vibe Coder + Technical"</span>
                <span className="text-foreground">,</span>
                <br />
                {'  '}<span className="text-accent-2">philosophy</span>
                <span className="text-foreground">: </span>
                <span className="text-green-400">"Ship fast, iterate often"</span>
                <span className="text-foreground">,</span>
                <br />
                {'  '}<span className="text-accent-2">superpower</span>
                <span className="text-foreground">: </span>
                <span className="text-green-400">"Turning vibes into products"</span>
                <br />
                <span className="text-foreground">{'}'}</span>
              </div>
            </div>

            <p className="text-muted leading-relaxed text-sm">
              I'm a developer who rides the line between creative intuition and technical depth.
              I call it <span className="text-neon font-medium">vibe coding</span> — using AI-assisted tools,
              rapid prototyping, and full-stack skills to take ideas from concept to deployed product at lightning speed.
            </p>
            <p className="text-muted leading-relaxed text-sm">
              When I'm not building, I'm exploring new stacks, tinkering with automation, or learning
              what the next wave of dev tools looks like.
            </p>
          </div>

          {/* Right: Facts + Timeline */}
          <div className="space-y-6">
            {/* Quick facts */}
            <div className="section-fade">
              <h3 className="font-mono text-xs text-accent tracking-widest mb-4">// QUICK FACTS</h3>
              <div className="grid grid-cols-2 gap-3">
                {facts.map(f => (
                  <div key={f.label} className="bg-surface border border-border rounded-xl p-3 card-hover">
                    <span className="text-lg">{f.icon}</span>
                    <div className="font-mono text-[10px] text-muted tracking-widest mt-1">{f.label}</div>
                    <div className="text-xs text-foreground mt-0.5 font-medium truncate">{f.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="section-fade">
              <h3 className="font-mono text-xs text-accent tracking-widest mb-4">// TIMELINE</h3>
              <div className="relative pl-4 border-l border-border space-y-6">
                {timeline.map((item, i) => (
                  <div key={i} className="relative">
                    <div className="absolute -left-5 top-1 w-2 h-2 bg-accent rounded-full" />
                    <div className="font-mono text-[10px] text-accent tracking-widest">{item.year}</div>
                    <div className="font-display font-bold text-sm mt-1">{item.title}</div>
                    <div className="text-muted text-xs mt-1">{item.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
