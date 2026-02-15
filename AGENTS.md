# AGENTS.md — Ombase

## Project Overview
Ombase is a real estate portfolio intelligence platform that combines Bloomberg Terminal's financial data depth with Palantir Foundry's ontological data modeling. It is designed for independent, middle-market real estate investors managing 1-100 units (multifamily, commercial, and Section 8/HUD housing). The platform democratizes institutional-grade analytics with a consumer-friendly UX.

## Tech Stack
- **Framework**: Next.js 15 (App Router) with TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui
- **Database**: Supabase (PostgreSQL with Row-Level Security)
- **Auth**: Supabase Auth (Google, GitHub, Email)
- **State**: Zustand + React Query (TanStack Query)
- **Charts**: Recharts + D3.js for Bloomberg-style financial visualizations
- **Real-time**: Supabase Realtime subscriptions
- **File Storage**: Supabase Storage (leases, inspection photos, compliance docs)
- **Deployment**: Vercel
- **External APIs**: FRED API (macro indicators), HUD APIs (FMR/SAFMR), Rentcast/Mashvisor (rental comps)

## Code Conventions
- TypeScript strict mode enabled
- Use `app/` directory with App Router (not Pages Router)
- Components: PascalCase filenames, default exports
- Utilities: camelCase filenames in `lib/`
- Database types auto-generated from Supabase schema in `types/database.ts`
- API routes in `app/api/` follow RESTful conventions
- Use server components by default, `'use client'` only when needed
- Prefer server actions for mutations

## Project Structure
```
├── app/
│   ├── (auth)/          # Login, signup, callback routes
│   ├── (dashboard)/     # Protected routes (main app)
│   │   ├── portfolio/   # Portfolio overview
│   │   ├── properties/  # Property CRUD
│   │   ├── tenants/     # Tenant management
│   │   ├── financials/  # Analytics & reports
│   │   ├── compliance/  # Section 8 / HUD
│   │   ├── market/      # Bloomberg-style market data
│   │   └── settings/    # User preferences
│   ├── api/             # API routes
│   └── layout.tsx       # Root layout
├── components/
│   ├── ui/              # Shadcn/ui components
│   ├── dashboard/       # Dashboard-specific components
│   ├── charts/          # Financial chart components
│   └── shared/          # Reusable components
├── lib/
│   ├── supabase/        # Supabase client helpers
│   ├── calculations/    # Financial formulas (NOI, Cap Rate, DSCR, etc.)
│   ├── hud/             # HUD/Section 8 utilities
│   └── market/          # Market data fetching
├── types/               # TypeScript interfaces & database types
├── hooks/               # Custom React hooks
└── public/              # Static assets
```

## Database Schema (Ontology-Inspired)
Core tables with RLS policies isolating data per investor:
- `investors` — Multi-tenant root (auth.uid() links)
- `portfolios` — Logical property groupings
- `assets` — Physical properties
- `units` — Individual rentable spaces
- `tenants` — Occupants with credit/HUD status
- `leases` — Contracts binding tenants to units
- `transactions` — All financial flows (rent, expenses, capex)
- `loans` — Debt instruments
- `hud_compliance` — Section 8 tracking (HQS, HAP, inspections)
- `maintenance` — Work orders
- `valuations` — Time-series property values
- `tax_events` — 1031 exchanges, depreciation schedules
- `market_data` — Cached Bloomberg-style indicators

## Key Financial Calculations
All financial formulas live in `lib/calculations/`. Implement these precisely:
- **NOI** = Gross Rental Income - Operating Expenses
- **Cap Rate** = NOI / Property Value
- **Cash-on-Cash Return** = Annual Pre-Tax Cash Flow / Total Cash Invested
- **DSCR** = NOI / Total Debt Service
- **GRM** = Property Price / Gross Annual Rent
- **IRR** = Internal rate of return over hold period
- **Cap Rate Spread** = Property Cap Rate - 10Y Treasury Yield

## UX Principles
- **Progressive Disclosure**: Start simple (total value, monthly cash flow), reveal depth on demand
- **Contextual Education**: Every financial term has a tooltip with plain-English explanation
- **Mobile Responsive**: Dashboard must work on mobile
- **Dark Mode**: Support both light and dark themes
- **Accessibility**: All components must be keyboard navigable

## Development Workflow
- Branch naming: `feature/[name]`, `fix/[name]`, `chore/[name]`
- Commit messages: Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`)
- PR requirements: TypeScript must compile, lint must pass

## Testing
- Test command: `npm test`
- Test location: `__tests__/`
- Use Vitest for unit testing
- Financial calculation functions MUST have test coverage

## Environment
- Setup: `npm install`
- Dev server: `npm run dev`
- Build: `npm run build`
- Required env vars:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `FRED_API_KEY`
