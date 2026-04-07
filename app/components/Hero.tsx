"use client"

export default function Hero() {
  const demoUrl = process.env.NEXT_PUBLIC_DEMO_URL || "https://aegis-protocol-demo.vercel.app"
  const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Aegis-Protocoll"

  return (
    <section className="relative min-h-screen flex items-center gradient-hero grid-bg pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center relative z-10">
        <div className="animate-fade-up">
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-mint/10 text-mint border border-mint/20">
              HashKey Chain Testnet
            </span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] tracking-tight mb-6">
            The AI-Powered Risk &{" "}
            <span className="text-mint">Compliance Layer</span>{" "}
            for HashKey Chain
          </h1>
          <p className="text-lg text-gray-400 font-light leading-relaxed max-w-xl mb-10">
            4-layer AI scoring pipeline. On-chain enforcement. Any DeFi protocol integrates in 2 lines of Solidity.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href={demoUrl}
              target="_blank"
              className="inline-flex items-center px-6 py-3 rounded-full bg-mint text-mint-dark font-medium glow-mint glow-mint-hover transition-all hover:scale-105"
            >
              Try Live Demo
              <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href={githubUrl}
              target="_blank"
              className="inline-flex items-center px-6 py-3 rounded-full border border-gray-700 text-gray-300 font-medium hover:border-gray-500 hover:text-white transition-all"
            >
              View on GitHub
            </a>
          </div>
        </div>
        <div className="hidden lg:block animate-slide-left">
          <div className="relative">
            <div className="absolute -inset-4 bg-mint/5 rounded-2xl blur-3xl" />
            <div className="relative code-block p-6 animate-float">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-gray-600">API Response</span>
              </div>
              <pre className="text-sm leading-relaxed">
<span className="text-gray-500">{"// GET /v1/risk/0x2222...2222"}</span>
{"\n"}<span className="text-gray-500">{"{"}</span>
{"\n"}  <span className="text-mint/70">{'"wallet"'}</span>: <span className="text-mint">{'"0x2222...2222"'}</span>,
{"\n"}  <span className="text-mint/70">{'"score"'}</span>: <span className="text-red-400">8</span>,
{"\n"}  <span className="text-mint/70">{'"level"'}</span>: <span className="text-red-400">{'"HIGH"'}</span>,
{"\n"}  <span className="text-mint/70">{'"flags"'}</span>: [<span className="text-yellow-400">{'"mixer_exposure"'}</span>],
{"\n"}  <span className="text-mint/70">{'"isCompliant"'}</span>: <span className="text-red-400">false</span>,
{"\n"}  <span className="text-mint/70">{'"hopDistance"'}</span>: <span className="text-white">1</span>,
{"\n"}  <span className="text-mint/70">{'"reasoning"'}</span>: <span className="text-yellow-400">{'"Direct mixer contact"'}</span>
{"\n"}<span className="text-gray-500">{"}"}</span>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
