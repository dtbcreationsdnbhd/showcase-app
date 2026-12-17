# showcase-app

Next.js monorepo (web + admin)

pnpm + Turborepo monorepo:

| App | Path | Role | Local |
|---|---|---|---|
| **web** | `apps/web` | Landing page (Next.js + MUI + Supabase client) | http://localhost:3000 |
| **admin** | `apps/admin` | Back office (username + password login) | http://localhost:3001 |

**Stack:** Next.js on **Vercel** · backend on **Supabase** (one project for both apps).

## Prerequisites

- Node.js 20+
- [pnpm](https://pnpm.io/) 12+
- Accounts: [GitHub](https://github.com), [Vercel](https://vercel.com), [Supabase](https://supabase.com)

## Local setup

```bash
pnpm install
cp apps/web/.env.example apps/web/.env
# Edit apps/web/.env with your Supabase URL + publishable key

pnpm dev          # web on :3000
pnpm dev:admin    # admin on :3001
```

Admin uses the same two Supabase variables. Copy them into `apps/admin/.env` (see `apps/admin/.env.example`). Do not commit `.env`.

Other scripts:

```bash
pnpm build        # build all apps
pnpm lint
pnpm --filter web build
pnpm --filter admin build
```

### Supabase env (web)

| Variable | Where to find |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase → Project Settings → API → Project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase → Project Settings → API → publishable key |
| `NEXT_PUBLIC_INQUIRY_TABLE` | `staging_inquiries` locally and on Vercel Preview; `production_inquiries` on Vercel Production |
| `NEXT_PUBLIC_PROJECT_TABLE` | `staging_projects` locally and on Vercel Preview; `production_projects` on Vercel Production |

Use **one** Supabase project for `web` and `admin`. Do not commit `.env`.

Browser client helper: `apps/web/lib/supabase/client.ts` (`createBrowserClient()`).

### Admin login

The admin login form asks for a **username** and password. Supabase Auth has no username field, so the app signs in as `username@internal.invalid`. The `.invalid` domain does not receive mail. There is no signup page. The password stays in the Supabase dashboard and is not stored in this repo.

Create the first account once:

1. Supabase → **Authentication** → **Users** → **Add user**.
2. Email: `admin@internal.invalid`
3. Password: set it only in this dashboard.
4. Turn on **Auto Confirm** (this address cannot receive a confirmation email).
5. **Authentication** → **Providers** → **Email**: turn off public sign-ups so visitors cannot register.

To add someone later, sign in to the admin site and open **Users**. Choose Admin (a username for this site) or User (an email for the website). That page calls Supabase with the service role key, which only the admin server should have:

```
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

Put it in `apps/admin/.env` and in the admin Vercel project's environment variables. Do not prefix it with `NEXT_PUBLIC_`. Leave public sign-ups turned off.

### Database

One script creates the project, inquiry, and contact-link tables. Each has a staging copy and a production copy.

1. Open the Supabase project → **SQL Editor** → New query.
2. Paste and run [apps/web/supabase/schema.sql](apps/web/supabase/schema.sql).
3. Table Editor should list `staging_projects`, `production_projects`, `staging_inquiries`, `production_inquiries`, `staging_contact_links`, and `production_contact_links`. Storage should list a public bucket named `project-images`.

Visitors can read projects and contact links, and can insert an inquiry. They cannot read other people's inquiries. Only a signed-in admin user can change projects, contact links, or upload an image. Set `NEXT_PUBLIC_PROJECT_TABLE` to `staging_projects` locally and on Vercel Preview, and `production_projects` on Vercel Production. Use the same value in `web` and `admin`. Inquiry tables follow the same split through `NEXT_PUBLIC_INQUIRY_TABLE`.

## Production: Vercel (web)

1. Push this repo to GitHub.
2. Vercel → **Add New Project** → import the repo.
3. Set **Root Directory** to `apps/web` (important for monorepo).
4. Framework Preset: Next.js (auto).
5. Install / build (defaults usually work with pnpm). If needed:
   - Install Command: `pnpm install`
   - Build Command: `cd ../.. && pnpm turbo build --filter=web`  
     or leave Vercel’s detected Next.js build for `apps/web`.
6. Environment Variables:
   - Production and Preview: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - Production only: `NEXT_PUBLIC_INQUIRY_TABLE` = `production_inquiries`, `NEXT_PUBLIC_PROJECT_TABLE` = `production_projects`
   - Preview: `NEXT_PUBLIC_INQUIRY_TABLE` = `staging_inquiries`, `NEXT_PUBLIC_PROJECT_TABLE` = `staging_projects`
7. Deploy → open `*.vercel.app`.

### First deploy checklist

- [ ] GitHub repo created and code pushed
- [ ] Supabase project created; URL + anon key copied
- [ ] Vercel project Root Directory = `apps/web`
- [ ] Supabase URL, publishable key, and `NEXT_PUBLIC_INQUIRY_TABLE` set in Vercel (Preview = staging, Production = production)
- [ ] Deploy succeeds; homepage loads (MUI button visible)
- [ ] (Optional) Custom domain later in Vercel

### Admin on Vercel

Create a **second** Vercel project from the same repo:

- Root Directory: `apps/admin`
- Environment variables (Production and Preview): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (same values as web), and `SUPABASE_SERVICE_ROLE_KEY` (server only, for creating accounts)
- `NEXT_PUBLIC_PROJECT_TABLE`: `production_projects` on Production, `staging_projects` on Preview

## Repo layout

```text
/
├── apps/
│   ├── web/       # landing (MUI + Supabase scaffold)
│   └── admin/     # admin login
├── pnpm-workspace.yaml
├── turbo.json
└── package.json
```
