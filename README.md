# Add Bounty Wizard – React + TypeScript

A beautiful, fully type-safe, production-ready 3-step bounty creation wizard built with **React 18 + TypeScript + Vite** (no Tailwind, no external UI libraries).

Live Demo: [https://add-bounty-wizard.vercel.app](https://6925dc4b93be192459c9ac2b--clinquant-souffle-8e7427.netlify.app/)

## Features

- 3-step wizard with sidebar navigation
- Full form validation (per-step blocking)
- Conditional fields (Physical mode → Location, Backer → details, Impact Certificate → brief)
- Reusable typed components (`Input`, `Select`, `Toggle`, `Button`, `Sidebar`)
- Zero `any`, zero unused imports, zero TypeScript warnings
- Clean folder structure & modern TypeScript practices (`verbatimModuleSyntax`, type-only imports)
- Simulated submission with final JSON payload display
- Fully responsive & polished UI using only plain CSS

## Tech Stack

| Category           | Technology                     |
|--------------------|--------------------------------|
| Framework          | React 18 + TypeScript          |
| Bundler            | Vite (latest)                  |
| Styling            | Plain CSS                      |
| State Management   | React hooks only               |
| Deployment         | Netlify ready                  |

## Project Structure

```
src/
├── components/          → Reusable UI components
│   ├── Button.tsx
│   ├── Input.tsx
│   ├── Select.tsx
│   ├── Toggle.tsx
│   └── Sidebar.tsx
├── steps/               → One file per wizard step
│   ├── Step1Basics.tsx
│   ├── Step2RewardsTimeline.tsx
│   └── Step3BackerTerms.tsx
├── utils/
│   └── validation.ts    → Centralized validation logic
├── types.ts             → Shared TypeScript interfaces
├── App.tsx
├── App.css
└── main.tsx
```

## Setup & Run Instructions

```bash
# 1. Clone or download
git clone https://github.com/ShikhaGond/add-my-bounty-app.git
cd add-my-bounty-app

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
```

Open http://localhost:5173

## Build & Deploy

```bash
# Build for production
npm run build

# Preview locally
npm run preview
```

Deploy instantly to Vercel (recommended):

1. Push to GitHub
2. Go to netlify.com → Import Project → Deploy

Or drag & drop the `dist/` folder into Netlify.

## Important Notes (2025+ TypeScript)

- Use **type-only imports**: `import type { FormData } from './types.ts';`
- **Never** import `React` in `.tsx` files (new JSX transform)
- Always use `.tsx` extensions in imports (Vite + TypeScript requirement)
- All relative paths are correct (especially `../types.ts` from `utils/` folder)

## Assumptions & Limitations

| Feature                  | Status / Note                                      |
|--------------------------|----------------------------------------------------|
| Rich Text Editor         | Replaced with `<textarea>` for simplicity          |
| File Upload (Logo)       | URL input only (common in MVP flows)               |
| SDG Multi-Select         | Omitted to keep scope focused                      |
| Authentication           | Not included (assumes logged-in user)              |
| Real API                 | Simulated with `setTimeout`                        |
| Mobile Responsiveness    | Fully responsive (sidebar collapses on small screens) |

## Final Payload Example

```json
{
  "title": "Design a climate logo",
  "description": "Create a powerful visual identity...",
  "type": "Design",
  "dominant_core": "Earth",
  "mode": "digital",
  "reward": { "currency": "USD", "amount": 1000, "winners": 1 },
  "timeline": {
    "expiration_date": "2025-12-31T23:59:59.000Z",
    "estimated_completion": { "days": 14, "hours": 0, "minutes": 0 }
  },
  "hasImpactCertificate": true,
  "impactBriefMessage": "This will plant 1000 trees...",
  "has_backer": true,
  "backer": {
    "name": "EcoFoundation",
    "logo": "https://example.com/logo.png",
    "message": "Proud to support climate action!"
  },
  "terms_accepted": true
}
```

Enjoy building bounties!

Made with love by a frontend perfectionist.
