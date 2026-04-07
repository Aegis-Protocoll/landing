"use client"

export default function Nav() {
  const demoUrl = process.env.NEXT_PUBLIC_DEMO_URL || "https://aegis-protocol-demo.vercel.app"
  const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Aegis-Protocoll"

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <img src="/logo.png" alt="Aegis Protocol" className="w-8 h-8" />
          <span className="font-display font-semibold text-lg text-white tracking-tight">
            Aegis Protocol
          </span>
        </a>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm text-gray-400 hover:text-white transition-colors">How It Works</a>
          <a href="#pipeline" className="text-sm text-gray-400 hover:text-white transition-colors">Pipeline</a>
          <a href="#developers" className="text-sm text-gray-400 hover:text-white transition-colors">Developers</a>
          <a href="#scoring" className="text-sm text-gray-400 hover:text-white transition-colors">Scoring</a>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={githubUrl}
            target="_blank"
            className="hidden sm:inline-flex text-sm text-gray-400 hover:text-white transition-colors"
          >
            GitHub
          </a>
          <a
            href={demoUrl}
            target="_blank"
            className="inline-flex items-center px-4 py-2 rounded-full bg-mint text-mint-dark text-sm font-medium glow-mint glow-mint-hover transition-all"
          >
            Try Demo
          </a>
        </div>
      </div>
    </nav>
  )
}
