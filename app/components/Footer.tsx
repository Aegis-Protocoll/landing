"use client"

export default function Footer() {
  const aegisAddress = process.env.NEXT_PUBLIC_AEGIS_ADDRESS || "0x4299b716F33Be7F43D0Ebf0c1F4863D3fC4b37ec"
  const defiAddress = process.env.NEXT_PUBLIC_DEFI_ADDRESS || "0xE633d2bBb9D610A3dA777a651C1497257a159557"
  const explorerAegis = process.env.NEXT_PUBLIC_EXPLORER_AEGIS || "https://testnet-explorer.hsk.xyz/address/0x4299b716F33Be7F43D0Ebf0c1F4863D3fC4b37ec"
  const explorerDefi = process.env.NEXT_PUBLIC_EXPLORER_DEFI || "https://testnet-explorer.hsk.xyz/address/0xE633d2bBb9D610A3dA777a651C1497257a159557"
  const githubUrl = process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Aegis-Protocoll"
  const demoUrl = process.env.NEXT_PUBLIC_DEMO_URL || "https://aegis-protocol-demo.vercel.app"
  const dorahacksUrl = process.env.NEXT_PUBLIC_DORAHACKS_URL || "https://dorahacks.io/hackathon/2045"

  return (
    <footer className="relative bg-black border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src="/logo.png" alt="Aegis Protocol" className="w-8 h-8" />
              <span className="font-display font-semibold text-lg text-white">Aegis Protocol</span>
            </div>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              AI-powered on-chain risk & compliance layer for HashKey Chain.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-mint mb-4">Contracts</h4>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">AegisRiskScore</p>
                <a href={explorerAegis} target="_blank" className="text-sm text-gray-400 hover:text-mint transition-colors font-mono break-all">
                  {aegisAddress}
                </a>
              </div>
              <div>
                <p className="text-xs text-gray-500 mb-1">MockDeFiProtocol</p>
                <a href={explorerDefi} target="_blank" className="text-sm text-gray-400 hover:text-mint transition-colors font-mono break-all">
                  {defiAddress}
                </a>
              </div>
            </div>
          </div>
          <div>
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-mint mb-4">Links</h4>
            <div className="space-y-2">
              <a href={demoUrl} target="_blank" className="block text-sm text-gray-400 hover:text-white transition-colors">Live Demo</a>
              <a href={githubUrl} target="_blank" className="block text-sm text-gray-400 hover:text-white transition-colors">GitHub</a>
              <a href={dorahacksUrl} target="_blank" className="block text-sm text-gray-400 hover:text-white transition-colors">DoraHacks</a>
              <a href={explorerAegis} target="_blank" className="block text-sm text-gray-400 hover:text-white transition-colors">Explorer</a>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            HashKey Chain Horizon Hackathon 2026 &middot; AI + DeFi Tracks
          </p>
          <p className="text-xs text-gray-600">
            Built on HashKey Chain Testnet (ID: 133)
          </p>
        </div>
      </div>
    </footer>
  )
}
