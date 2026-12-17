# Fisch Wish Atlas

A fan-made Next.js web app for browsing, comparing, and building enchants for fishing rods in Roblox Fisch.

## Features

- **Rod database (`/rods` & `/rods/[slug]`)**: Covers 16 endgame and progression rods with stats, passive notes, gameplay clips, and stat/tag filters.
- **Wish tier list (`/tier-list`)**: S+ to D ranking using a weighted score breakdown, plus unlock requirements and notes for each rod.
- **Comparison (`/compare`)**: Side-by-side stat table for up to 4 rods.
- **Enchant builder (`/enchants`)**: Reference list and calculator for Dual-Slot and Keeperbound/Sovereign setups, flagging stat-cap waste and conflicting mutations.
- **Sources (`/sources`)**: Links to references and notes on discrepancies or mechanics that still need in-game testing.

Built with Next.js 15, TypeScript, Tailwind CSS v4, and Zod.

## Local setup

Requires Node.js 20+ and npm 10+.

```bash
npm install
cp .env.example .env.local   # optional
npm run validate:data
npm run typecheck
npm run dev
```

Production build:

```bash
npm run build
npm run start
```

## Notes

Data is primarily sourced from [Fischipedia](https://fischipedia.org) (CC BY-SA 4.0) and gameplay testing. Unconfirmed mechanics are marked as needing in-game testing. This is an unofficial fan project and is not affiliated with Roblox or the Fisch developers.
