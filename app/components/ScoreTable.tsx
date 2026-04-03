"use client"

import ScrollReveal from "./ScrollReveal"

const rows = [
  { score: "10", level: "CRITICAL", color: "text-red-500", bg: "bg-red-500/10", compliant: "No", deposit: "Blocked", swap: "Blocked" },
  { score: "7 - 9", level: "HIGH", color: "text-red-400", bg: "bg-red-400/10", compliant: "No", deposit: "Blocked", swap: "Allowed" },
  { score: "4 - 6", level: "MEDIUM", color: "text-yellow-400", bg: "bg-yellow-400/10", compliant: "Yes", deposit: "Allowed", swap: "Allowed" },
  { score: "1 - 3", level: "LOW", color: "text-green-400", bg: "bg-green-400/10", compliant: "Yes", deposit: "Allowed", swap: "Allowed" },
]

export default function ScoreTable() {
  return (
    <section id="scoring" className="relative py-32 gradient-forest">
      <div className="max-w-4xl mx-auto px-6">
        <ScrollReveal className="text-center mb-12">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-mint">Score System</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
            Risk levels & enforcement
          </h2>
          <p className="text-gray-400 font-light max-w-xl mx-auto">
            Two enforcement levels: strict (onlyCompliant) blocks HIGH+, soft (onlyNotCritical) blocks CRITICAL only.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={1}>
          <div className="rounded-xl border border-mint/10 overflow-hidden">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-mint/10 bg-mint/5">
                  <th className="text-left px-6 py-4 font-semibold text-mint text-xs tracking-wider uppercase">Score</th>
                  <th className="text-left px-6 py-4 font-semibold text-mint text-xs tracking-wider uppercase">Level</th>
                  <th className="text-left px-6 py-4 font-semibold text-mint text-xs tracking-wider uppercase">Compliant</th>
                  <th className="text-left px-6 py-4 font-semibold text-mint text-xs tracking-wider uppercase">deposit()</th>
                  <th className="text-left px-6 py-4 font-semibold text-mint text-xs tracking-wider uppercase">swap()</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-b border-white/5 score-row transition-colors">
                    <td className="px-6 py-4 font-mono text-white font-medium">{r.score}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-md text-xs font-semibold ${r.color} ${r.bg}`}>
                        {r.level}
                      </span>
                    </td>
                    <td className={`px-6 py-4 ${r.compliant === "Yes" ? "text-green-400" : "text-red-400"}`}>
                      {r.compliant}
                    </td>
                    <td className={`px-6 py-4 ${r.deposit === "Allowed" ? "text-green-400" : "text-red-400"}`}>
                      {r.deposit}
                    </td>
                    <td className={`px-6 py-4 ${r.swap === "Allowed" ? "text-green-400" : "text-red-400"}`}>
                      {r.swap}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
