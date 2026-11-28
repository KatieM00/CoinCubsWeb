# CoinCubs

**Teaching real-world financial literacy through a classroom economy.**

CoinCubs is a classroom tool for UK primary schools. Pupils earn CubCoins for positive behaviour, contribute to a shared class fund, and spend on rewards, learning about earning, saving, spending and tax along the way. Parents get their own portal to follow their child's progress.

---

## Getting Started

Sign-in is currently bypassed so the app is easy to explore. Opening the app shows a single landing page: choose a view at the top, then scroll for what CoinCubs is, the problem it solves and how the 70/30 split works. (The same explainer is available inside the app via the **About** button.)

- **Teacher** – the full teacher dashboard
- **Parent** – the parent portal

Both views run on realistic in-memory demo data, so no setup is needed. Data resets when the page is refreshed. Use **Exit Demo** in the header to return to the chooser and switch role.

### Turning sign-in back on

Google sign-in (via Supabase Auth) is still in the codebase. To require it, set this environment variable and redeploy:

```
VITE_REQUIRE_AUTH=true
```

You will also need `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (see `.env.example`). Once enabled, users sign in with Google and choose a role. Teachers create a class and add students; parents link to a class using a class code.

---

## Features

### For teachers

**Award CubCoins**
- Choose a student and a reason (for example "Great work" or "Helped classmate")
- Pick an amount: 5, 10, 15, 20 or 25 CC
- Individual awards are split **70/30**: 70% to the class fund and 30% to the student's personal balance, which teaches community contribution
- **Whole Class** awards send 100% to the class fund

**Class Bank**
- Full transaction history, filterable by All Time, This Week or This Month
- Newest or oldest first, with income and expenses clearly marked
- Running balance

**Shop with VAT**
- Open from the Class Bank
- Choose a purchaser: the whole class (pizza party, movie afternoon) or an individual student (line leader, homework pass)
- Add items to a basket, review with a **20% VAT** calculation, then confirm

**Student management** (Settings)
- Add students manually or by CSV import
- See each student's personal balance and total class contribution
- Enter a student's bank to see their individual transactions

**Class Display**
- A view designed for classroom projection, showing the class fund balance and goals

**Lessons and curriculum**
- An 8-week financial literacy programme with 16 structured 30-minute lesson plans (a Monday and a Friday lesson each week)
- Weeks cover earning, needs and wants, saving and goals, tax and shared responsibility, budgeting, interest and borrowing, staying smart and safe, and sharing
- Every plan has a big question, objectives, key vocabulary, a timed four-stage structure, key questions with model answers, common misconceptions, support/core/challenge differentiation, assessment, a sensitivity note and indicative PSHE and Maths links
- Plans can be viewed or printed, and presented step by step on the Class Display
- Plans use only features the app really has; interest and borrowing are teacher-led simulations
- Teacher scripts, discussion questions and lesson notes
- Mark lessons as complete

### For parents

- **Learning Progress** – your child's positive contributions, curriculum progress and class achievements
- **Payments** – upcoming school expenses and payment history (secure payment setup coming soon)
- **Forms** – review permission slips and sign them digitally
- **Profile** – update contact details, add further children with class codes, and manage notification preferences

---

## Educational Value

CoinCubs introduces seven core ideas:

1. **Earning** – positive behaviours earn CubCoins
2. **Saving** – accumulate for bigger rewards
3. **Spending** – make purchasing decisions
4. **Taxation** – 20% VAT introduces tax concepts
5. **Community contribution** – the 70/30 split shows collective benefit
6. **Budgeting** – track balances and plan purchases
7. **Goal setting** – the class works towards shared goals

---

## Technical Overview

### Tech stack

**Frontend**
- React 18 with TypeScript
- Vite for builds and the dev server
- TanStack Router for routing
- TanStack Query for server state

**UI and styling**
- Tailwind CSS
- Radix UI primitives via shadcn/ui components
- Custom SVG icons and emoji (no lucide-react dependency)
- Sonner for toast notifications

**Backend and authentication**
- Supabase (PostgreSQL) for the database
- Supabase Auth with Google OAuth
- Row Level Security (RLS) policies for data protection

**Build and deployment**
- Netlify, with environment variables set in the Netlify dashboard
- Vite production builds with manual vendor chunks (`vendor-react`, `vendor-router`, `vendor-query`, `vendor-ui`)
- Minification is currently disabled to avoid temporal dead zone (TDZ) initialisation errors

### Key decisions

- **TanStack Router** – type-safe routing with full TypeScript support
- **TanStack Query** – caching, background refetching, optimistic updates and query invalidation without the boilerplate of a global store
- **Supabase** – PostgreSQL, built-in Google OAuth, Row Level Security and auto-generated REST APIs
- **No lucide-react** – direct SVG and emoji icons avoid bundle initialisation issues and reduce bundle size

### Security

- Row Level Security enforces access control in the database
- Google OAuth means the app never handles passwords
- Secrets are kept in environment variables, never in source code
- Demo mode uses fictional data only, so no real pupil data is exposed

### Design principles

- Mobile-first, responsive layouts
- 44px minimum touch targets
- British English throughout, with a UK primary school focus

---

## Repository Structure

```
CoinCubsWeb/
├── frontend/
│   └── src/
│       ├── assets/          # Logos, icons and bear illustrations
│       ├── components/      # UI components (including the About panel)
│       ├── contexts/        # React contexts (demo mode and demo data)
│       ├── hooks/           # Custom hooks (auth, queries)
│       ├── lib/             # Supabase client, auth config, utilities
│       ├── data/            # Curriculum content
│       ├── types/           # TypeScript definitions
│       └── pages/
│           ├── DemoRoleChooser.tsx   # Landing page with Teacher / Parent chooser
│           ├── LoginScreen.tsx       # Google sign-in (when enabled)
│           ├── QuickAwardPage.tsx    # Teacher dashboard
│           ├── ClassBankPage.tsx     # Transactions and shop
│           ├── ClassDisplayPage.tsx  # Classroom projection view
│           ├── SettingsPage.tsx      # Student management
│           ├── LessonsPage.tsx       # Curriculum
│           └── ParentPortalPage.tsx  # Parent view
├── netlify.toml
└── .env.example
```

---

## Local Development

```bash
git clone https://github.com/KatieM00/CoinCubsWeb.git
cd CoinCubsWeb/frontend

npm install
npm run dev     # Start the dev server
npm run build   # Type-check and build for production
```

To work with real data and sign-in, copy `.env.example` to `frontend/.env` and fill in your Supabase details.

---

## Roadmap

- Real-time transaction persistence
- Banking system with interest
- Achievement badges
- Parent-teacher messaging
- Class voting on purchases
- Admin reports and analytics
- Multi-language support

---

**CoinCubs – Growing Financial Literacy Together**

*Teaching children to earn, save and spend wisely, one CubCoin at a time.*
