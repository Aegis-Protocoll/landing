"use client"

import ScrollReveal from "./ScrollReveal"

const features = [
  {
    title: "Wallet Risk Scoring",
    desc: "4-layer AI pipeline scores every wallet 1-10. Attribution, sanctions, graph analysis, and AI behavioral enhancement.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
  {
    title: "Sanctions Screening",
    desc: "Real-time OFAC SDN screening. Sanctioned addresses are instantly flagged as CRITICAL (score 10) and blocked.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
      </svg>
    ),
  },
  {
    title: "Payment Risk Assessment",
    desc: "End-to-end A-to-B payment risk checks. Both sender and receiver scored. Returns block, flag, or allow recommendation.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
  },
  {
    title: "On-Chain Enforcement",
    desc: "AegisGuard modifier blocks non-compliant wallets automatically. No off-chain middleware. Pure on-chain enforcement.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
  },
  {
    title: "Graph Proximity Analysis",
    desc: "Hop distance methodology traces connections to known malicious actors. 1 hop = HIGH risk, 4+ hops = LOW risk.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
  },
  {
    title: "Composable by Design",
    desc: "2 lines of Solidity to integrate. Inherit AegisGuard, add onlyCompliant modifier. Works with any DeFi protocol.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
  },
]

export default function Features() {
  return (
    <section id="features" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-mint">Features</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
            Everything you need to enforce compliance
          </h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">
            AI-powered risk scoring, on-chain enforcement, and composable integration — all built natively for HashKey Chain.
          </p>
        </ScrollReveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <ScrollReveal key={i} delay={Math.min(i + 1, 5)}>
              <div className="h-full p-6 rounded-xl border border-border-subtle bg-surface-dark/50 card-glow transition-all duration-300">
                <div className="w-10 h-10 rounded-lg bg-mint/10 border border-mint/20 flex items-center justify-center text-mint mb-4">
                  {f.icon}
                </div>
                <h3 className="font-display font-semibold text-white text-lg mb-2">{f.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">{f.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
