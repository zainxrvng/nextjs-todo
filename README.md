# TodoApp

Full-stack todo application — Next.js 15, TypeScript, MongoDB, Better Auth, TanStack Query, Zustand, Shadcn UI, Zod, Sonner.

## Stack

- **Runtime**: Bun (mandatory)
- **Framework**: Next.js 15 (App Router, `src/` directory)
- **Language**: TypeScript (strict mode, no `any`)
- **DB**: MongoDB + Mongoose
- **Auth**: Better Auth
- **Data fetching**: TanStack Query
- **Client state**: Zustand
- **UI**: Shadcn UI + Tailwind CSS
- **Validation**: Zod
- **Toasts**: Sonner

## Setup

```bash
bun install
cp .env.example .env.local
# fill in .env.local
bun run dev
```

## Path aliases

With `src/` directory, `@/*` maps to `./src/*`. So:
- `@/components/...` → `src/components/...`
- `@/lib/...` → `src/lib/...`
- `@/actions/...` → `src/actions/...`

## Ownership

- **Hachiman** — architecture, backend, auth, DB, query layer, Zustand, Zod schemas
- **Buddy** — project init, UI/components, all pages, responsiveness

See `TodoApp_Project_Brief` PDF for the full task board.
