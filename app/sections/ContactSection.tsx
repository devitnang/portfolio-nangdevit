'use client'

import { useEffect, useRef, useState } from 'react'

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => e.target.classList.toggle('visible', e.isIntersecting)),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('.section-fade').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) return

    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) throw new Error(data.error || 'Failed to send')

      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })

      setTimeout(() => setStatus('idle'), 5000)
    } catch (err: any) {
      setStatus('error')
      setErrorMsg(err.message)
    }
  }

  return (
    <section id="contact" ref={ref} className="py-28 px-6 bg-surface/30 relative overflow-hidden">
      <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="section-fade mb-16 text-center">
          <span className="font-mono text-xs text-accent tracking-widest">// SECTION 04</span>
          <h2 className="font-display text-4xl lg:text-5xl font-extrabold mt-2 gradient-text">Contact</h2>
          <div className="w-16 h-px bg-gradient-to-r from-accent to-accent-2 mx-auto mt-4" />
          <p className="text-muted text-sm mt-4">Let's build something together</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Info */}
          <div className="section-fade space-y-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-foreground mb-3">
                Got an idea?<br />
                <span className="gradient-text">Let's vibe.</span>
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                Whether you need a new product built fast, technical consulting, or just want to
                talk about cool dev stuff — I'm open to it all.
              </p>
            </div>

            {/* Response info */}
            <div className="bg-surface border border-border rounded-xl p-4 flex items-center gap-4">
              <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center text-xl">
                ✈️
              </div>
              <div>
                <div className="font-mono text-xs text-neon tracking-widest">POWERED BY TELEGRAM</div>
                <div className="text-muted text-xs mt-0.5">Messages delivered instantly to my phone</div>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { icon: '⚡', label: 'Response time', value: 'Within 24 hours' },
                { icon: '🌏', label: 'Timezone', value: 'Asia/Phnom_Penh (ICT)' },
                { icon: '💬', label: 'Preferred', value: 'Telegram / Email' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3">
                  <span className="text-base">{item.icon}</span>
                  <span className="font-mono text-xs text-muted tracking-wide">{item.label}:</span>
                  <span className="font-mono text-xs text-foreground">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <div className="section-fade">
            <form onSubmit={handleSubmit} className="bg-surface border border-border rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-border pb-3 mb-2">
                <span className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="text-muted font-mono text-xs ml-2">message.ts</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-mono text-[10px] text-muted tracking-widest block mb-1.5">NAME *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your name"
                    className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 font-mono text-xs text-foreground placeholder:text-muted/50 input-glow transition-all"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] text-muted tracking-widest block mb-1.5">EMAIL *</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@email.com"
                    className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 font-mono text-xs text-foreground placeholder:text-muted/50 input-glow transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="font-mono text-[10px] text-muted tracking-widest block mb-1.5">SUBJECT</label>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's it about?"
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 font-mono text-xs text-foreground placeholder:text-muted/50 input-glow transition-all"
                />
              </div>

              <div>
                <label className="font-mono text-[10px] text-muted tracking-widest block mb-1.5">MESSAGE *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project or idea..."
                  className="w-full bg-bg border border-border rounded-lg px-3 py-2.5 font-mono text-xs text-foreground placeholder:text-muted/50 input-glow transition-all resize-none"
                />
              </div>

              {/* Status messages */}
              {status === 'success' && (
                <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-lg px-3 py-2">
                  <span>✅</span>
                  <span className="font-mono text-xs text-green-400">Message sent! I'll reply soon.</span>
                </div>
              )}
              {status === 'error' && (
                <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-lg px-3 py-2">
                  <span>❌</span>
                  <span className="font-mono text-xs text-red-400">{errorMsg || 'Something went wrong. Try again.'}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full py-3 bg-accent text-white font-mono text-xs tracking-widest rounded-lg hover:bg-accent/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all glow-accent btn-shimmer flex items-center justify-center gap-2"
              >
                {status === 'loading' ? (
                  <>
                    <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    SENDING TO TELEGRAM...
                  </>
                ) : (
                  '✈️ SEND MESSAGE'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
