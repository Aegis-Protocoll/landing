"use client"

import ScrollReveal from "./ScrollReveal"

const steps = [
  {
    num: "01",
    title: "AI Scores Every Wallet",
    desc: "4-layer pipeline: Attribution override, OFAC sanctions screening, graph proximity analysis, and Groq AI behavioral enhancement.",
    color: "from-mint/20 to-mint/5",
  },
  {
    num: "02",
    title: "Score Written On-Chain",
    desc: "Risk score (1-10), flags, reasoning, and hop distance are written to AegisRiskScore.sol on HashKey Chain. Cached in Neon DB.",
    color: "from-cyan-500/20 to-cyan-500/5",
  },
  {
    num: "03",
    title: "Enforcement Is Automatic",
    desc: "DeFi protocols inherit AegisGuard. The onlyCompliant modifier blocks non-compliant wallets. No custom logic needed.",
    color: "from-violet-500/20 to-violet-500/5",
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 gradient-forest">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-mint">How It Works</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
            From wallet to enforcement in 3 steps
          </h2>
        </ScrollReveal>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <ScrollReveal key={i} delay={i + 1}>
              <div className="relative h-full">
                <div className={`absolute inset-0 rounded-xl bg-gradient-to-b ${s.color} opacity-50`} />
                <div className="relative p-8 rounded-xl border border-mint/10 h-full">
                  <span className="font-display text-5xl font-bold text-mint/20">{s.num}</span>
                  <h3 className="font-display font-semibold text-white text-xl mt-4 mb-3">{s.title}</h3>
                  <p className="text-gray-400 font-light text-sm leading-relaxed">{s.desc}</p>
                </div>
                {i < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <svg className="w-8 h-8 text-mint/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
