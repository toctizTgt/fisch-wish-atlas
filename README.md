# FISCH WISH ATLAS

> **Discover. Compare. Choose Your Next Rod.**  
> An independent Roblox Fisch fishing rod encyclopedia, Wish Tier List, side-by-side comparison tool, showcase gallery, and Dual-Slot / Keeperbound enchantment builder.

---

## Core Capabilities

- **Home — Discover Fisch Rods (`/`)**: Compact editorial Deep-Sea Field Journal masthead, instant rod search autocomplete, Role Leaders strip (*Strongest Overall* vs *Best to Wish* vs *Best Money EV* vs *Most Versatile*), Featured Rods showcase, Quick Navigation, and verified Fisch v2.0–v2.13 update logs.
- **Rod Database (`/rods`)**: Expandable schema-validated archive of **16 verified fishing rods** (all 10 core Endgame & Lv 0 Versatile rods plus 6 extended Wish-of-the-Sky & Progression benchmark rods). Features Grid/List view toggle, 11 primary filters, collapsible multi-stat threshold filters (Level, Wish Status, Luck, Control, Resilience, Lure Speed, Infinite Max Kg, Progress Speed, Mutation EV), and 7 sort modes.
- **Rod Detail Pages (`/rods/[slug]`)**: 7 structured sections per rod — Identity, Visual & Video Showcase (verified rod artwork, UI/passive animations, 3 lazy-loaded YouTube embeds per rod), Verified Rod Stats, Passive & Mutation Analysis (with explicit `[Needs In-game Testing]` tags & PDF-vs-Wiki discrepancy audits), 8-metric Performance & 7-criteria Weighted Wish Score breakdown, 5-tier Enchant Recommendations + Anti-Trap Box, and Final Verdict with Source Provenance.
- **Wish Tier List (`/tier-list`)**: Interactive S+ to D ranking built on a transparent 7-criteria weighted rubric (`Overall 25%`, `Passive 20%`, `Money 15%`, `Progress 15%`, `Versatility 10%`, `Long-Term 10%`, `Accessibility 5%`) with scope filters and a live Wish Detail Inspector showing NPCs, locations, costs, materials, pros/cons, and video guides.
- **Rod Comparison Tool (`/compare`)**: Side-by-side comparison of up to **4 rods** with horizontally scrollable mobile tables, subtle winner highlighting, and a goal-driven **"Which Rod Should You Choose?"** recommender.
- **Enchant Database & Builder (`/enchants`)**: Complete reference across Regular, Exalted, Cosmic, Twisted, Guaranteed/Quest, Sovereign, Affix, and Event enchants plus an interactive analyzer supporting both **Dual-Slot** and **Keeperbound / Sovereign** (with 0%–100% Power Level simulation, Hard Cap waste alerts, Mutation Priority conflict checks, Greed Lure-break bait alerts, and Cryogenic movement-slash warnings).
- **Sources & Data Disclaimer (`/sources`)**: Full provenance, audited PDF-vs-Wiki discrepancies (`Omniscient Spinecaster`, `Noiseform`, `Black Fairy`), and attribution standards.
- **Dedicated Media Archive (`media-archive/`)**: Organized repository directory containing all 16 verified Rod PNGs, 9 UI/Passive showcase GIFs/PNGs, 9 Relic icons, `manifest.json`, and 48 oEmbed-verified YouTube video references (`videos/catalog.json` & `videos/CATALOG.md`).

---

## Tech Stack

- **Framework**: Next.js 15 (App Router, static pre-rendering for all 16 rod routes)
- **Language**: TypeScript (`strict: true`)
- **Styling**: Tailwind CSS v4 (Deep-Sea Field Journal palette, Light Mode default + Deep Ocean Dark Mode)
- **Typography**: `Inter` + `Manrope` via `next/font/google` (full Vietnamese & Latin support)
- **Icons**: `lucide-react` (zero emoji icons)
- **Validation**: `zod` runtime schema & asset integrity checks (`scripts/validate-data.ts`)

---

## Project Structure

```text
fisch-wish-atlas/
├── media-archive/               # Dedicated image & video documentation archive
│   ├── README.md
│   ├── manifest.json
│   ├── images/{rods,showcase,relics}/
│   └── videos/{catalog.json,CATALOG.md}
├── public/images/               # Static verified media served by Next.js
├── scripts/
│   └── validate-data.ts         # Zod schema + local asset integrity validator
└── src/
    ├── app/                     # Next.js App Router pages (/, /rods, /rods/[slug], /tier-list, /compare, /enchants, /sources)
    ├── components/              # Header, Footer, ThemeProvider, VerificationBadge, YouTubeEmbed
    ├── data/                    # Structured TS data layer (rods-endgame, rods-versatile, rods-extended, enchants, updates)
    ├── features/                # Interactive client modules (HomeSearchBar, RodDatabaseClient, WishTierListClient, CompareClient, EnchantsClient)
    ├── lib/                     # Zod schema, 7-criteria scoring rubric, Dual-Slot/Keeperbound enchant engine
    └── types/                   # Strict TypeScript definitions
```

---

## Local Development

### Prerequisites
- Node.js 20+ (tested on Node 26)
- npm 10+

### Setup & Run

```bash
# 1. Install dependencies
npm install

# 2. Optional: copy environment example
cp .env.example .env.local

# 3. Validate all rod & enchant data schemas + verify image files exist
npm run validate:data

# 4. Run TypeScript check
npm run typecheck

# 5. Start development server (binds to 127.0.0.1:3000)
npm run dev
```

### Production Build

```bash
npm run build
npm run start
```

---

## Deployment (Vercel)

1. Import the GitHub repository (`fisch-wish-atlas`) into [Vercel](https://vercel.com).
2. Framework preset is auto-detected as **Next.js**.
3. Optional environment variables (see `.env.example`):
   - `NEXT_PUBLIC_SITE_URL`
   - `NEXT_PUBLIC_GITHUB_REPO_URL`
4. Deploy with default build command (`npm run build`).

---

## Data Verification & Disclaimer

- Primary community reference: [Official Fisch Wiki (Fischipedia)](https://fischipedia.org) (CC BY-SA 4.0) cross-checked against gameplay footage and v2.0–v2.13 update logs.
- Community wikis are cited explicitly and never mislabeled as official developer statements.
- Unconfirmed mechanics (e.g., Noiseform base Durability, Empyrean clone Souls triggers, True Progress Speed on Progress-Locked fish) are explicitly tagged **`Needs In-game Testing`**.
- **Disclaimer**: *Fisch Wish Atlas is an independent fan-made project and is not affiliated with Roblox or the Fisch development team.*
