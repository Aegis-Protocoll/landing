"use client"

import ScrollReveal from "./ScrollReveal"

const layers = [
  {
    num: "L1",
    title: "Attribution",
    desc: "Known clean addresses are instantly whitelisted with score 1. Prevents false positives on verified infrastructure.",
    action: "Score 1, STOP",
    color: "border-green-500/30 hover:border-green-500/50",
    badge: "bg-green-500/10 text-green-400",
    dot: "bg-green-500",
  },
  {
    num: "L2",
    title: "Sanctions",
    desc: "Real-time OFAC SDN screening. Any match = immediate score 10 CRITICAL. No override possible.",
    action: "Score 10, STOP",
    color: "border-red-500/30 hover:border-red-500/50",
    badge: "bg-red-500/10 text-red-400",
    dot: "bg-red-500",
  },
  {
    num: "L3",
    title: "Graph Analysis",
    desc: "Traces hop distance to known malicious actors. 1 hop = HIGH risk, 4+ hops = LOW risk. Last 2000 blocks.",
    action: "Base score",
    color: "border-yellow-500/30 hover:border-yellow-500/50",
    badge: "bg-yellow-400/10 text-yellow-400",
    dot: "bg-yellow-400",
  },
  {
    num: "L4",
    title: "AI Enhancement",
    desc: "LLM detects behavioral patterns: rapid movement, dormant activation, clustering. Adjusts score ±2 points.",
    action: "Adjust ±2",
    color: "border-violet-500/30 hover:border-violet-500/50",
    badge: "bg-violet-500/10 text-violet-400",
    dot: "bg-violet-500",
  },
]

export default function Pipeline() {
  return (
    <section id="pipeline" className="relative py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-mint">Scoring Pipeline</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
            4 layers of AI-powered risk analysis
          </h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">
            Each wallet passes through 4 sequential layers. Early layers can short-circuit — sanctioned wallets never reach the AI layer.
          </p>
        </ScrollReveal>
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-green-500/40 via-yellow-500/40 to-violet-500/40 -translate-y-1/2" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {layers.map((l, i) => (
              <ScrollReveal key={i} delay={i + 1}>
                <div className="relative">
                  <div className="hidden lg:flex absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <div className={`w-6 h-6 rounded-full ${l.dot} ring-4 ring-black`} />
                  </div>
                  <div className={`h-full p-5 pt-8 rounded-xl border ${l.color} bg-surface-dark/50 transition-all duration-300`}>
                    <div className="flex items-center gap-2 mb-3">
                      <span className={`px-2 py-0.5 rounded-md text-xs font-bold ${l.badge}`}>{l.num}</span>
                      <h3 className="font-display font-semibold text-white text-base">{l.title}</h3>
                    </div>
                    <p className="text-gray-400 font-light text-sm leading-relaxed mb-4">{l.desc}</p>
                    <div className="mt-auto">
                      <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Result</p>
                      <p className="text-sm text-mint font-medium">{l.action}</p>
                    </div>
                  </div>
                  {i < 3 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 -translate-y-1/2 z-10">
                      <svg className="w-6 h-6 text-mint/30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
        <ScrollReveal delay={5}>
          <div className="mt-10 mx-auto max-w-md text-center p-5 rounded-xl border border-mint/30 bg-mint/5">
            <span className="px-2 py-0.5 rounded-md text-xs font-bold bg-mint/20 text-mint">Final Score</span>
            <div className="code-block inline-block px-4 py-2 mt-3">
              <code className="text-sm text-mint font-mono">
                final = (graph × 0.6) + (AI × 0.4)
              </code>
            </div>
            <p className="text-gray-400 font-light text-xs mt-3">
              Clamped 1-10, written on-chain to AegisRiskScore.sol
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
