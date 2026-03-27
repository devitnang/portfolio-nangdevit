export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-muted">
          <span className="text-neon">&gt;_</span> Built with vibes & Next.js
        </span>
        <span className="font-mono text-xs text-muted">
          © {year} <span className="gradient-text font-bold">Devit Nang</span>. All rights reserved.
        </span>
        <div className="flex items-center gap-4">
          <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          <span className="font-mono text-[10px] text-muted tracking-widest">DEPLOYED ON VERCEL</span>
        </div>
      </div>
    </footer>
  )
}
