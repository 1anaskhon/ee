# Swallow — Phase 01

A mobile-first React + TypeScript + Tailwind CSS foundation for the Swallow programming-learning app.

## Included in Phase 01

- Four-step onboarding: interface language, course, experience level, daily goal.
- Uzbek (Latin), Russian and English UI dictionaries.
- Original, inline SVG Qaldirg‘och mascot with six expression states.
- Responsive desktop sidebar and mobile bottom navigation.
- Learn, Practice, Leaderboard, Shop and Profile screens.
- Light/dark theme toggle and local preference persistence.
- Course selector for Python, HTML & CSS, JavaScript, Java, C# and C++.
- Initial PWA manifest, app icon and service-worker shell caching.
- Draft Supabase schema and row-level security policies in `supabase/schema.sql` for Phase 03.

This phase intentionally does not include lesson playback, exercise checking, authentication, cloud sync, real league ranking, purchases or code execution. Those belong to later phases.

## Requirements

- Node.js 20.19+ or 22.12+
- npm 10+

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
swallow-phase1/
├── public/
│   ├── manifest.webmanifest
│   ├── swallow-icon.svg
│   └── sw.js
├── src/
│   ├── components/
│   │   ├── Mascot.tsx
│   │   ├── Onboarding.tsx
│   │   ├── Sidebar.tsx
│   │   └── TopBar.tsx
│   ├── data/
│   │   ├── courses.ts
│   │   └── translations.ts
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── types.ts
├── supabase/schema.sql
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

## Supabase plan

Phase 03 will connect Supabase Auth and use the schema in `supabase/schema.sql`. Tables are separated into `profiles`, `user_stats`, `course_progress`, `lesson_progress`, `daily_activity`, `user_inventory` and `league_memberships`. Private user tables have row-level security policies. Public leaderboard aggregation will be designed separately so private profile and lesson data are not exposed.

No Supabase credentials are required for Phase 01. Do not commit secret service-role keys to the browser app.
