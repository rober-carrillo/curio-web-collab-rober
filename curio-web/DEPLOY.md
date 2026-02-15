# Deploy Curio-web to Vercel

## 1. Create project and connect repo

1. Go to [vercel.com/new](https://vercel.com/new).
2. **Import** the GitHub repo that contains this app (e.g. [rober-carrillo/curio-web-collab-rober](https://github.com/rober-carrillo/curio-web-collab-rober) or the original CurioWebCollab).
3. **Important:** If the repo is **CurioWebCollab** (parent folder), you **must** set **Root Directory** to **`curio-web`**. The repo root is an Expo app; without this, Vercel builds the wrong app and you’ll see errors like “cannot GET /”.
4. Under **Build & Development Settings**, ensure **Framework Preset** is **Next.js** (not “Other” or “Node.js”). The `curio-web` folder has a `vercel.json` that sets `"framework": "nextjs"` to avoid “No entrypoint found” errors.
5. Create the project (you can add env vars in the next step).

### Deploying from a specific branch

If you use [rober-carrillo/curio-web-collab-rober](https://github.com/rober-carrillo/curio-web-collab-rober), the deploy branch **`deploy/curio-web-vercel`** is already pushed there. In Vercel: **Settings → Git → Production Branch** → set to **`deploy/curio-web-vercel`** or **`main`**. Deployments from that branch will be your production URL.

**If GitHub shows "585 commits ahead, 1 behind main":** sync `main` to the deploy branch so they match. From the repo root (CurioWebCollab):  
`git checkout main && git reset --hard deploy/curio-web-vercel && git push rober main --force`  
Then use **main** as the production branch in Vercel if you prefer.

## 2. Environment variables

In the Vercel project: **Settings → Environment variables**. Add:

| Name | Value | Notes |
|------|--------|--------|
| `NEXT_PUBLIC_SIMULATOR_API_URL` | `https://curio-circuit-sim.vercel.app/api` | Your simulator API base (adjust if your URL differs). |
| `NEXT_PUBLIC_SIMULATOR_ORIGIN` | `https://curio-circuit-sim.vercel.app` | Same origin for iframe embed. |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | (from Clerk Dashboard) | Clerk → API Keys. **Safe to share publicly** — it’s designed for client-side use. |
| `CLERK_SECRET_KEY` | (from Clerk Dashboard) | Clerk → API Keys. **Keep secret** — server-only, never expose in the browser. |
| `DATABASE_URL` | (see below) | See **Database (Prisma)** below. |

Optional (Clerk redirects):

- `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` = `/dashboard`
- `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` = `/dashboard`

### Database (Prisma)

The app already uses **Prisma** for **lesson progress** (and user records), not for simulator projects. Simulator projects are stored in the avr8js API (Vercel Blob), so they work without a database.

- **If you use lesson/progress features:** Set up a Postgres database (e.g. [Vercel Postgres](https://vercel.com/storage/postgres), [Neon](https://neon.tech), or [Supabase](https://supabase.com)), run `npx prisma migrate deploy` (or push your schema), and set `DATABASE_URL` to the connection string.
- **If you only need the simulator (list/create/embed projects):** You can set a **placeholder** so the build succeeds: e.g. `postgresql://user:pass@localhost:5432/dummy`. The app will build and the simulator flow will work. Any use of lesson progress (e.g. `/api/progress`) will fail until you add a real database.

You don’t have to “set up Prisma” from scratch — it’s already in the project; you only need to provide `DATABASE_URL` (real or placeholder) so `prisma generate` runs at install and the app can start.

## 3. Deploy

Trigger a deploy (push a commit or **Deployments → Redeploy**). After the build, note your app URL (e.g. `https://curio-web-xxx.vercel.app`).

## 4. Clerk and production

**Paths in Clerk** (Configure → Paths) is for choosing *where* sign-in/sign-up happen (Account Portal vs your own pages) and things like Home URL or fallback development host. It is **not** where you add your Vercel production domain. The URL like `charming-moth-56.clerk.accounts.dev` is Clerk’s Account Portal host — no need to change that.

**What to do:** Set the env vars in Vercel (Section 2), including `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL` and `NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL` if you use them. Then deploy. In many setups Clerk will redirect back to your Vercel app without any extra Clerk dashboard config. If after deploying you see a redirect or “domain not allowed” error when signing in, check Clerk’s docs or dashboard for “Allowed redirect URLs” (or similar) in your plan and add `https://your-app.vercel.app`.

## 5. Test

Open the deployed URL → sign in → **Projects** → **Simulator projects (Arduino cloud)** → create a project → open the simulator embed and confirm load/save works.

---

## Troubleshooting: "No entrypoint found"

If the build fails with **No entrypoint found** (Vercel looked for app.js, index.js, server.js), Vercel is not using the Next.js builder. Fix it in the project **Settings**:

1. **Root Directory** (under **General** or **Git**) must be **`curio-web`**. If it’s empty or wrong, the repo root (Expo app) is built instead.
2. **Framework Preset** (under **Build & Development Settings**) must be **Next.js**. If it’s "Other" or "Node.js", change it to **Next.js** and leave **Build Command** and **Output Directory** as default (or empty).
3. Save and **Redeploy**.

The repo root now has a `vercel.json` that sets `framework: nextjs` and runs install/build inside `curio-web` as a fallback; the reliable fix is still **Root Directory = curio-web** and **Framework = Next.js** in the dashboard.
