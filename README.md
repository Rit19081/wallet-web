# Wallet Web

React web port of the Expo wallet app. Uses Vite, React Router, and Clerk for auth.

## Prerequisites
- Node 18+
- Clerk application with a Publishable Key

## Setup

1) Install dependencies:

```bash
cd web
npm install
```

2) Create env file and set Clerk key:

```bash
# Windows PowerShell
Copy-Item .env.example .env.local
# or bash
cp .env.example .env.local
# then edit .env.local and set VITE_CLERK_PUBLISHABLE_KEY
```

3) Start the app:

```bash
npm run dev
```

The backend API base URL is defined in `src/constants/api.ts`. It currently points to the hosted Render URL and can be switched to local.

## Scripts
- npm run dev – start dev server
- npm run build – type-check and build
- npm run preview – preview production build

## Structure
- `src/routes.tsx` – routes with auth guard
- `src/screens/*` – pages (`HomePage`, `CreatePage`, `SignInPage`, `SignUpPage`)
- `src/hooks/useTransactions.ts` – data fetching and actions
- `src/constants/api.ts` – API base URL
- `src/lib/utils.ts` – helpers
