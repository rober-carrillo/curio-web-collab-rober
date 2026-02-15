# Next tasks and tests

This doc organizes: (1) tests you should run now, (2) making “simple project” use your simulator and save code, and (3) tutor vs student roles as in [ARCHITECTURE_AND_NEXT_STEPS.md](../../ARCHITECTURE_AND_NEXT_STEPS.md).

---

## Current behavior (quick recap)

- **Dashboard** (“Available Projects”) shows **lesson projects** from static data (`PROJECTS`). “Learn more” → `/projects/[slug]` (project detail with lessons; that flow may use Wokwi or other embeds).
- **Projects** page has one link: **“Simulator projects (circuit simulator)”** → `/projects/circuit-simulator`. From that page you can **list/create** projects that use **your** simulator (curio-circuit-sim). Opening a project → `/projects/simulator/[projectId]` → **your** simulator in an iframe; diagram + code are **saved via the simulator API** (Vercel Blob).

So: **simulator projects** already use your simulator and save files. **Lesson projects** (`/projects/[slug]`) are a different list and may still use Wokwi elsewhere in the lesson flow.

---

## Phase 1 – Testing (do first)

Use these to confirm everything works before adding features.

| # | Task | How to test |
|---|------|-------------|
| 1 | **Sign-in** | Open deployed app → Sign up / Sign in → confirm redirect and no “domain not allowed”. |
| 2 | **Simulator project flow** | Projects → “Simulator projects (circuit simulator)” → **New project** (e.g. “My first circuit”) → open it → in the **embed** change diagram or code → **Save** → reload page and confirm changes persist. |
| 3 | **Per-user isolation** | With two accounts: create a simulator project in each; confirm each user only sees their own list. |

If any of these fail, fix env (Clerk, `NEXT_PUBLIC_SIMULATOR_*`) or API before Phase 2.

---

## Phase 2 – “Simple project” using your simulator and saving code

**Goal:** A clear way to create/open a project that uses **your** simulator (not Wokwi) and **saves** diagram + code.

**Options:**

| Option | Description | Effort |
|--------|-------------|--------|
| **A. Dashboard CTA** | On the dashboard, add a card or button: e.g. **“New circuit project”** or **“Start with Simple project”** that creates a simulator project (optionally from a template like simple-test) and opens `/projects/simulator/[projectId]` (your simulator embed). | Small |
| **B. “Simple project” template** | On `/projects/simulator`, add **“Create from template: Simple project”** that creates a new simulator project with diagram/code copied from the avr8js **simple-test** (or a fixed default). Clicking it opens your simulator with that content; all saves go to the API. | Small |
| **C. Lesson projects → your simulator** | For lesson projects (`/projects/[slug]`), add a way to “Open in circuit simulator” that creates/opens a simulator project and opens your embed instead of Wokwi. Requires deciding which lessons use your simulator. | Medium |

**Recommendation:** Do **Phase 1 tests**, then implement **A** and **B** so users can create a “simple” simulator project from the dashboard or from the simulator list and have it always use your simulator and save code.

---

## Phase 3 – Tutor vs student (roles)

**Goal:** Students see only their own projects; tutors can see (and optionally manage) their students’ projects, as considered in ARCHITECTURE_AND_NEXT_STEPS.

**Current state:**

- **Prisma:** `User` has `role` enum: `ADMIN` | `STUDENT` (no `TUTOR` yet).
- **Simulator API:** No role checks; it keys by `userId` and trusts the frontend to send the signed-in user’s id. So “only own projects” is enforced by the UI (only sending current user’s id).

**Tasks:**

| # | Task | Notes |
|---|------|--------|
| 1 | **Role model** | Keep or extend Prisma: e.g. add `TUTOR` to `Role`, or treat `ADMIN` as tutor. Add a way to link tutors to students (e.g. same Clerk org, or a `TutorStudent` table). |
| 2 | **Sync Clerk → DB** | Ensure signed-in users get a `User` row with the correct `role` (e.g. webhook or on first load). |
| 3 | **Student UI** | Restrict “Simulator projects” (and any project list) to **current user only** when role is STUDENT. (Already the case if you only ever send `auth().userId`.) |
| 4 | **Tutor UI** | For TUTOR/ADMIN: add a view like “Students’ projects” that lists simulator projects by **student** (e.g. call simulator API per student id, or add an API that returns projects for a list of student ids). |
| 5 | **Simulator API (optional)** | Later: allow requests with a “view as student” token so only tutors can pass a different `userId`; students cannot. |

Do **Phase 1** and **Phase 2** first; then add Phase 3 once you’re ready to introduce tutor/student semantics in the DB and UI.

---

## Summary

- **Now:** Run **Phase 1** tests (sign-in, simulator create/open/save, two-account isolation).
- **Next:** Implement **Phase 2** (dashboard or simulator-list “simple project” that uses your simulator and saves code).
- **After that:** Implement **Phase 3** (roles: student = own projects only, tutor = can see students’ projects).
