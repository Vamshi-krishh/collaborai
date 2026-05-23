# CollaborAI — Frontend

AI-powered capability discovery and B2B partnership matchmaking platform.

CollaborAI helps companies discover what systems they've built, find gaps in their capabilities, and match with complementary partners. This repository is the web frontend. The analysis engine (Python/FastAPI) lives in `collaborai-backend/`.

---

## What this frontend does

| Page | Purpose |
|---|---|
| `/` | Landing page |
| `/companies` | Browse and search all registered companies |
| `/companies/[id]` | Individual company profile |
| `/matchmaking` | View AI-suggested partner matches for your company |
| `/onboarding/profile` | Set up your company profile (needs, offerings) |
| `/profile/edit` | Edit your profile |
| `/settings` | Account settings |
| `/about` | About CollaborAI |

API routes under `src/app/api/` handle auth, company CRUD, matchmaking logic, and profile management.

---

## Tech stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15.5.3 (App Router) |
| Language | TypeScript 5 |
| UI | Chakra UI 2.10.9 |
| Styling | Emotion (CSS-in-JS) |
| Animation | Framer Motion 10 |
| Icons | Lucide React, React Icons |
| Build | Turbopack |
| Linting | ESLint 9 |

---

## Getting started

### Prerequisites

- Node.js 18+
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Other commands

```bash
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

---

## Project structure

```
src/
├── app/
│   ├── api/               # Next.js API route handlers
│   │   ├── auth/          # Login, signup
│   │   ├── companies/     # Company CRUD
│   │   ├── matchmaking/   # Partner matching
│   │   └── profile/       # User profile
│   ├── companies/         # Browse companies + detail page
│   ├── matchmaking/       # Suggested partners view
│   ├── onboarding/        # Company profile setup
│   ├── profile/           # Profile editing
│   ├── settings/          # Account settings
│   └── about/             # About page
├── components/            # Shared UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── FormField.tsx
│   └── NeedsOfferingsModal.tsx
└── lib/
    ├── auth.ts            # Auth utilities
    ├── db.ts              # Database client
    └── schema.ts          # Data schemas (Users, CompanyProfiles, NeedsOfferings)
```

---

## Related

- **Analysis backend:** `collaborai-backend/` — Python/FastAPI pipeline that discovers capabilities in Java microservices and generates architectural decisions using Claude (Anthropic).

---

## Status

Active development — MVP stage.
