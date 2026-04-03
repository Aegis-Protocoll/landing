"use client"

import ScrollReveal from "./ScrollReveal"

export default function ForDevelopers() {
  return (
    <section id="developers" className="relative py-32 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal className="text-center mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-mint">For Developers</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mt-4 mb-4">
            2 lines of Solidity. That&apos;s it.
          </h2>
          <p className="text-gray-400 font-light max-w-2xl mx-auto">
            Inherit AegisGuard and add the modifier. Your protocol now has AI-powered compliance enforcement.
          </p>
        </ScrollReveal>
        <div className="grid lg:grid-cols-2 gap-8">
          <ScrollReveal delay={1}>
            <div className="code-block p-6 h-full">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-gray-600">MyDEX.sol</span>
              </div>
              <pre className="text-sm leading-relaxed overflow-x-auto">
<span className="text-violet-400">import</span> <span className="text-mint">{'"./AegisGuard.sol"'}</span>;
{"\n"}
{"\n"}<span className="text-violet-400">contract</span> <span className="text-yellow-300">MyDEX</span> <span className="text-violet-400">is</span> <span className="text-cyan-300">AegisGuard</span> {"{"}
{"\n"}  <span className="text-violet-400">constructor</span>() <span className="text-cyan-300">AegisGuard</span>(<span className="text-mint">AEGIS_ADDRESS</span>) {"{}"}
{"\n"}
{"\n"}  <span className="text-violet-400">function</span> <span className="text-yellow-300">deposit</span>()
{"\n"}    <span className="text-violet-400">external payable</span>
{"\n"}    <span className="text-red-400">onlyCompliant</span>  <span className="text-gray-600">{"// <-- this is it"}</span>
{"\n"}  {"{"}
{"\n"}    <span className="text-gray-500">// your logic here</span>
{"\n"}  {"}"}
{"\n"}{"}"}
              </pre>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={2}>
            <div className="code-block p-6 h-full">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-xs text-gray-600">REST API</span>
              </div>
              <pre className="text-sm leading-relaxed overflow-x-auto">
<span className="text-gray-500">{"// Read risk profile"}</span>
{"\n"}<span className="text-yellow-300">GET</span> <span className="text-mint">/v1/risk/:wallet</span>
{"\n"}
{"\n"}<span className="text-gray-500">{"// Run full AI scoring pipeline"}</span>
{"\n"}<span className="text-yellow-300">POST</span> <span className="text-mint">/v1/risk/analyze</span>
{"\n"}<span className="text-gray-500">{"// body: { \"wallet\": \"0x...\" }"}</span>
{"\n"}
{"\n"}<span className="text-gray-500">{"// Payment risk A → B"}</span>
{"\n"}<span className="text-yellow-300">POST</span> <span className="text-mint">/v1/risk/payment</span>
{"\n"}<span className="text-gray-500">{"// body: { \"from\": \"0x...\", \"to\": \"0x...\" }"}</span>
{"\n"}
{"\n"}<span className="text-gray-500">{"// Scoring audit trail"}</span>
{"\n"}<span className="text-yellow-300">GET</span> <span className="text-mint">/v1/risk/:wallet/history</span>
              </pre>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
