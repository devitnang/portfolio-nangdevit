'use client'

import { useEffect, useRef } from 'react'

const vibeSkills = [
  { name: 'Vibe Coding', level: 99, icon: '⚡', color: '#7c3aed' },
  { name: 'AI-Assisted Dev', level: 95, icon: '🤖', color: '#a78bfa' },
  { name: 'Rapid Prototyping', level: 92, icon: '🚀', color: '#06b6d4' },
  { name: 'Idea → Product', level: 88, icon: '💡', color: '#22d3ee' },
]

const techSkills = [
  { name: 'SA', level: 75, icon: '🔷', color: '#a78bfa' },
  { name: 'Node.js', level: 20, icon: '🟢', color: '#06b6d4' },
  { name: 'JAVA', level: 50, icon: '🎨', color: '#22d3ee' },
  { name: 'C#', level: 80, icon: '🎯', color: '#f43f5e' },
  { name: 'MySQL', level: 95, icon: '🐘', color: '#7c3aed' },
  { name: 'MongoDB', level: 90, icon: '🍃', color: '#a78bfa' },
  { name: 'Oracle', level: 68, icon: '🐳', color: '#a78bfa' },
]

const techStack = [
  'Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind', 'Prisma',
  'PostgreSQL', 'MongoDB', 'Vercel', 'Docker', 'Git', 'Figma',
  'OpenAI API', 'Telegram API', 'REST API', 'GraphQL',
]

function SkillBar({ name, level, icon, color }: { name: string; level: number; icon: string; color: string }) {
  const barRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = barRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting) {
          el.style.width = `${level}%`
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [level])

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-base">{icon}</span>
          <span className="font-mono text-xs text-foreground tracking-wide">{name}</span>
        </div>
        <span className="font-mono text-xs text-muted">{level}%</span>
      </div>
      <div className="h-1.5 bg-border rounded-full overflow-hidden">
        <div
          ref={barRef}
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ width: '0%', background: `linear-gradient(90deg, ${color}, ${color}99)` }}
        />
      </div>
    </div>
  )
}

export default function SkillsSection() {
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
    <section id="skills" ref={ref} className="py-28 px-6 bg-surface/30 relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-2/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="section-fade mb-16 text-center">
          <span className="font-mono text-xs text-accent tracking-widest">// SECTION 02</span>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold mt-2 gradient-text">Skills</h2>
          <div className="w-16 h-px bg-gradient-to-r from-accent to-accent-2 mx-auto mt-4" />
          <p className="text-muted text-sm mt-4 font-mono">// Two modes: vibe & technical</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 mb-16">
          {/* Vibe Skills */}
          <div className="section-fade bg-surface border border-border rounded-2xl p-6 card-hover">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">⚡</span>
              <div>
                <h3 className="font-display font-bold text-foreground">Vibe Coding</h3>
                <p className="font-mono text-[10px] text-muted tracking-widest">CREATIVE FORCE</p>
              </div>
            </div>
            <div className="space-y-5">
              {vibeSkills.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>

          {/* Technical Skills */}
          <div className="section-fade bg-surface border border-border rounded-2xl p-6 card-hover">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl">🔧</span>
              <div>
                <h3 className="font-display font-bold text-foreground">Technical</h3>
                <p className="font-mono text-[10px] text-muted tracking-widest">ENGINEERING DEPTH</p>
              </div>
            </div>
            <div className="space-y-5">
              {techSkills.map(s => <SkillBar key={s.name} {...s} />)}
            </div>
          </div>
        </div>

        {/* Tech stack pills */}
        <div className="section-fade">
          <h3 className="font-mono text-xs text-accent tracking-widest mb-6 text-center">// TECH STACK</h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {techStack.map(tech => (
              <span
                key={tech}
                className="px-3 py-1.5 bg-surface border border-border rounded-lg font-mono text-xs text-muted hover:text-neon hover:border-accent/50 transition-all cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
