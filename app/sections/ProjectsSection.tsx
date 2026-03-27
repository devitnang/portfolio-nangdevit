'use client'

import { useEffect, useRef } from 'react'

const projects = [
  {
    title: 'Project Alpha',
    desc: 'A full-stack SaaS built from scratch — authentication, payments, dashboards, all shipped in 7 days with vibe coding.',
    tags: ['Next.js', 'TypeScript', 'Prisma', 'Stripe'],
    status: 'Live',
    color: '#7c3aed',
    icon: '🚀',
    link: '#',
  },
  {
    title: 'Vibe Dashboard',
    desc: 'Real-time analytics dashboard with beautiful charts and AI-powered insights. Built for non-technical founders.',
    tags: ['React', 'Chart.js', 'OpenAI', 'Node.js'],
    status: 'Live',
    color: '#06b6d4',
    icon: '📊',
    link: '#',
  },
  {
    title: 'TeleBot Assistant',
    desc: 'Automated Telegram bot that handles customer support, notifications, and integrations for small businesses.',
    tags: ['Node.js', 'Telegram API', 'MongoDB'],
    status: 'Live',
    color: '#a78bfa',
    icon: '🤖',
    link: '#',
  },
  {
    title: 'Portfolio v1',
    desc: 'This very portfolio — designed and shipped in one day using vibe coding principles and Next.js.',
    tags: ['Next.js', 'Tailwind', 'Vercel'],
    status: 'This Site',
    color: '#22d3ee',
    icon: '✨',
    link: '#',
  },
]

export default function ProjectsSection() {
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
    <section id="projects" ref={ref} className="py-28 px-6 relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="section-fade mb-16 text-center">
          <span className="font-mono text-xs text-accent tracking-widest">// SECTION 03</span>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold mt-2 gradient-text">Projects</h2>
          <div className="w-16 h-px bg-gradient-to-r from-accent to-accent-2 mx-auto mt-4" />
          <p className="text-muted text-sm mt-4">Things I've shipped</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.title}
              className="section-fade group bg-surface border border-border rounded-2xl p-6 card-hover relative overflow-hidden"
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Corner glow on hover */}
              <div
                className="absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                style={{ background: project.color, transform: 'translate(30%, -30%)' }}
              />

              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{project.icon}</span>
                  <div>
                    <h3 className="font-display font-bold text-foreground group-hover:text-neon transition-colors">
                      {project.title}
                    </h3>
                  </div>
                </div>
                <span
                  className="font-mono text-[10px] tracking-widest px-2 py-1 rounded-full border"
                  style={{ color: project.color, borderColor: `${project.color}44`, background: `${project.color}11` }}
                >
                  {project.status}
                </span>
              </div>

              {/* Description */}
              <p className="text-muted text-sm leading-relaxed mb-5">{project.desc}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {project.tags.map(tag => (
                  <span key={tag} className="font-mono text-[10px] px-2 py-1 bg-border/50 rounded text-muted tracking-wide">
                    {tag}
                  </span>
                ))}
              </div>

              {/* Link */}
              <a
                href={project.link}
                className="inline-flex items-center gap-2 font-mono text-xs tracking-widest hover:gap-3 transition-all"
                style={{ color: project.color }}
              >
                VIEW PROJECT <span>→</span>
              </a>

              {/* Bottom border accent */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
              />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="section-fade text-center mt-10">
          <p className="text-muted text-sm mb-4">Want to see more?</p>
          <a
            href="https://github.com/devitnang"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-border text-foreground font-mono text-xs tracking-widest rounded-lg hover:border-accent/50 hover:text-neon transition-all"
          >
            🐙 VIEW GITHUB
          </a>
        </div>
      </div>
    </section>
  )
}
