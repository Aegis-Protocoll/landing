# Aegis Protocol — Landing Page

> Marketing site explaining Aegis Protocol's value proposition and technical capabilities.

**Hackathon:** HashKey Chain Horizon 2026 | **Tracks:** AI + DeFi | **Chain:** HashKey Chain Testnet (133)

[Docs](https://aegisprotocol-1.gitbook.io/aegisprotocol) | [Demo](https://aegis-protocol-demo.vercel.app) | [API](https://aegis-protocol-api.vercel.app)

---

## Live

https://aegis-protocol-landing.vercel.app

---

## Purpose

Static marketing page targeting DeFi developers and hackathon judges. Communicates what Aegis Protocol does, how the 4-layer pipeline works, and how easy integration is (2 lines of Solidity). No blockchain interaction — purely informational.

---

## Page Sections

| Section | Content |
|---|---|
| Hero | Headline, HashKey Chain badge, CTA to demo + GitHub |
| Features | 6 cards: scoring, sanctions, payment risk, on-chain enforcement, graph analysis, composable design |
| How It Works | 3 steps: AI scores wallet → score written on-chain → DeFi protocol enforces automatically |
| Scoring Pipeline | Horizontal 4-layer visualization (Attribution → Sanctions → Graph → AI) with formula |
| For Developers | Side-by-side: Solidity integration code + REST API example |
| Score Table | Color-coded 1-10 scale with enforcement behavior per level |
| Footer | Contract addresses, explorer links, hackathon info |

---

## Technical Details

- **Framework:** Next.js 15.3.9, React 19
- **Styling:** Tailwind CSS, custom dark theme with mint green (#4ADE80) accent
- **Animations:** IntersectionObserver-based scroll reveal, CSS keyframe animations (fadeUp, pulseGlow, float)
- **Static export:** No API calls, no blockchain interaction, no client-side data fetching
- **Deployment:** Vercel (static)

---

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev    # port 3001
```

## Deploy

```bash
vercel --prod
```
