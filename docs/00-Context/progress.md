# Progress Log: Shiran Gilad Architecture & Interior Design

## History & Milestones
- **Monorepo Setup:** Complete — NPM Workspaces with `client`, `server`, and `shared`.
- **Backend Architecture:** Complete — Express + TypeScript; Controller-Service-Repository pattern; Prisma ORM with PostgreSQL; JWT + Bcrypt for authentication; `express-async-errors` and `winston` logger.
- **Frontend Architecture:** Complete — React 18 + Vite 7 + Tailwind 3; RTL (Hebrew) support with "Assistant" font; Motion animations; `client/src/components/ui/` primitive library.
- **Shared Logic:** Complete — `@shirans/shared` for Zod schemas and cross-stack types.
- **Projects & Categories CRUD:** Complete — Full management of architectural projects, including main images, plans, and category tagging.
- **Testimonials & Contacts:** Complete — Published testimonials management and contact form submission tracking.
- **Cost Calculator:** Complete — Lead generation and configuration management for interior design cost estimation.
- **Calculator Enhancements (Mar 2025):** Configurable built area range (100–500) from admin; empty initial form with validation-gated results; icon-enhanced dropdowns; "not fully entered" design state; SSOT config from DB.
- **Admin Dashboard:** Complete — Unified dashboard for managing projects, categories, testimonials, contacts, users, and calculator leads. Bulk actions (select multiple, change status, delete) on leads, contacts, and testimonials.
- **Calculator Lead Email:** Complete — EmailJS notification sent to admin when a new lead is submitted from the calculator page.
- **Authentication:** Complete — Login/Register with JWT, refresh tokens, and role-based access control (ADMIN/USER).
- **Testing Suite:** Complete — Playwright E2E tests for admin dashboard, auth, projects, calculator, data state, and TanStack Query smoke (`e2e/react-query-smoke.spec.ts`). Server integration tests for calculator routes.
- **Client-Side Caching:** Complete — TanStack Query for projects, categories, testimonials, calculator config, and admin data. Defaults: 5 min stale time; admin queries: 1 min stale time with invalidation on mutations.
- **Admin ProjectsManagement refactor (Mar 2026):** Split [`ProjectsManagement`](../../client/src/pages/Admin/ProjectsManagement.tsx) into `ProjectFormFields`, smart `ProjectFormModal` (internal hooks), and `getProjectColumns` for readability.
- **CLS / initial load (Mar 2026):** Public [`Layout`](../../client/src/components/Layout/Layout.tsx) is imported eagerly in [`App.tsx`](../../client/src/App.tsx) so the navbar mounts with the router instead of after a `Suspense` fallback (`Loader` only). Route-level code-splitting remains for pages.
- **Project images (Mar 2026):** Admin uploads go through **sharp** (resize/WebP) on the server, then **Cloudinary**; multipart API; partial-upload cleanup; `ProjectImage.publicId` for deletes. Vitest coverage for service, integration, and `imageProcessing`; Playwright `e2e/admin-projects.spec.ts` (CRUD; full upload when `E2E_CLOUDINARY_UPLOAD=1`).
- **Project media model (May 2026):** `ProjectResponse.media[]` replaces flattened `mainImage` / `images` / `plans` / `videos` globally (admin + public). Shared helpers in `@shirans/shared` (`getMainImageUrl`, `getMediaUrlsByType`, `buildFullReorderIds`). Admin media modal: delete all types, reorder IMAGE/PLAN, per-row loading on favourite/completed toggles.
- **Project create API (Mar 2026):** JSON `POST /api/projects` no longer accepts `images`; image rows are created only via multipart upload flows. Shared `updateProjectSchema` is derived from `createProjectSchema` (with `id` + optional `categoryIds` override for PATCH).
- **Design system (Sep 2026):** Token layer in `client/src/styles/tokens.css`; Tailwind replaces (not extends) its defaults so off-system classes do nothing; `npm run lint:design` rejects hard-coded values. Palette cut to navy and cream — six colours and a hairline. See [brand guide](../05-Design/brand-guide.md).
- **Redesign, Shiran's review (Sep 2026):** Two rounds of client fixes on the redesign preview — palette, square photos, the zero-height mobile menu, the blurry process photo, five services in one row, the contact page and band, the calculator and result pages. Record: [08-Feedback](../08-Feedback/2026-09-shiran-review.md).
- **Service pages (Sep 2026):** Five pages from Shiran's designs at their own URLs, rendered by one template from `client/src/data/service-pages.ts`; service cards link to them.
- **Knowledge centre (Sep 2026):** `Article` model and `/api/articles` (merged to `main` in PR #79, deployed to Railway); `/blog`, `/blog/:slug` and `/admin/articles` with a TipTap editor on the redesign branch. Hebrew slugs, server-side HTML sanitisation, Article/BreadcrumbList/FAQPage JSON-LD, a static share page per article.
- **SEO brief (Sep 2026):** Titles, descriptions and H1s per [the brief](../03-PRDs/seo-brief.md); service pages and articles in the sitemap.
- **SEO and tracking checklist (Dec 2026):** `robots.txt` no longer blocks `/assets` (Google needs the JS/CSS to render); `llms.txt` for AI assistants, rebuilt each build by `client/scripts/generate-llms.mjs`; one listener in `lib/analytics.ts` sends `contact_click` for every WhatsApp, phone and email link; Font Awesome loads in the admin only. GTM/GA4 still off until `VITE_GTM_ID` is set in Netlify.
- **Search and AI visibility (Dec 2026):** Found that every article published after the last deploy was served the home page's HTML with a canonical tag pointing at the home page, and was missing from the sitemap, so Google and ChatGPT search never indexed it. `netlify/functions/page-fallback.mjs` now renders an article or project without a build file on request (same code as the build, `client/scripts/page-html.mjs`) and gives unknown slugs a real 404; `netlify/functions/sitemap.mjs` serves `/sitemap.xml` live (`client/scripts/sitemap-core.mjs`). Prerendered articles carry Article/FAQPage JSON-LD; `areaServed` names Harish, the Sharon and Emek Hefer before the whole country; crawlers skip entrance animations; the server pings IndexNow (Bing, hence ChatGPT search) on publish. Still needed: `NETLIFY_BUILD_HOOK_URL` on Railway so publishing also rebuilds the blog index.
- **Calculator result page (Dec 2026):** Rebuilt after Shiran found it plain: full-bleed hero with the estimate counting up, a live "מה אם…?" panel (area, floors, finish, pool) that reruns `calculateCost`, favourite projects, the process stepper, an about block with counting stats, one testimonial at a time, a full-bleed closing invitation. She rejected showing a price breakdown. Record: [08-Feedback](../08-Feedback/2026-12-calculator-result.md).
- **Plan check landing page (Dec 2026):** `/plan-check` sells "בדיקת תוכנית לפני שמאשרים" (790 ₪, Shiran's terms) from `client/src/data/plan-check.ts`. At its centre is a 3D model of a sample house with five deliberate mistakes: the plan rises into the house in the hero, dots zoom into each mistake, and a slider moves the kitchen island. The house is no client's; its renders come from `client/scripts/plan-check-model.py` (Blender), and `PlanDrawing.tsx` is the same plan in SVG. Orders go to WhatsApp or phone, so the page skips the contact form band. Not in the menu; it is listed as a service (`PLAN_CHECK_SERVICE` in `constants/services.ts`).
- **Plot guide landing page (Dec 2026):** `/plot-guide` sells Shiran's paid PDF guide "מה לבדוק לפני חתימה על מגרש" (149 ₪) from `client/src/data/plot-guide.ts`. The PDF is not in the repo or on the site: buyers get it by email. The page previews show five of its pages (`client/src/assets/plot-guide`). Pieces shared with `/plan-check` moved to `client/src/components/Campaign/`. Shiran wants it apart from the site: no menu, no footer links, not among the services (`StandaloneFrame`). It is reached by a direct link and by search. Buyers pay on a fixed-amount page at Grow, her clearing company (`Campaign/PaySteps`), which requires name, phone and email; an order form on our side asked for the same details twice and was removed. A script in her Google account then emails the files. The price is set in Grow as well as in the data file. Refund terms (Shiran's choice): no cancellation once the file is sent, a fix or a full refund if it never arrived, won't open or was charged twice. A tap on the payment button sends `begin_checkout`.
- **Plan checklist landing page (Dec 2026):** `/checklist` sells Shiran's paid PDF checklist "מה לבדוק בתוכנית לפני שמאשרים" (99 ₪, 9 pages) from `client/src/data/plan-checklist.ts`. Same frame, ordering and rules as `/plot-guide`; the hero and the payment steps are shared (`Campaign/GuideHero`, `Campaign/PaySteps`). Only three inside pages are shown.

## Current Focus
- **Redesign awaiting go-live:** PR [#78](https://github.com/NetanelSegal/shirans/pull/78) (`redesign/design-language`) holds the redesign, the service pages and the knowledge-centre client. It is reviewed on its deploy preview, `deploy-preview-78--shirans.netlify.app`, and **not merged to `main`**. Open items from Shiran are listed at the end of [the review](../08-Feedback/2026-09-shiran-review.md#still-open).
- **🔴 Intermittent Netlify 500s (open):** Every deploy of this site, production included, fails a share of requests at Netlify's edge — not in this code. Needs a Netlify support ticket. [netlify-500s-2026-09-23.md](netlify-500s-2026-09-23.md).
- **`NETLIFY_BUILD_HOOK_URL` not yet set** on the Railway service, so publishing an article does not yet refresh the static share pages.
- **Production backend (resolved):** The Railway and Supabase outage of 2026-09-17 is over — `/api/health` and `/api/articles/published` answer 200. History: [production-incident-2026-09-17.md](production-incident-2026-09-17.md).

## Tech Stack
- **Frontend:** React 18.3.1, Vite 7.3.1, Tailwind 3.4.14, Motion 12.29.2, React Hook Form, Zod, TanStack Query, TipTap (article editor).
- **Backend:** Node.js, Express 4.21.1, Prisma 7.4.0, PostgreSQL, JWT, Bcrypt.
- **Testing:** Playwright 1.58.1, Vitest 4.0.18.
- **Shared:** @shirans/shared (Zod, Types).

## Architecture
```
shirans/
├── client/          # Vite + React (UI, Pages, Services, Hooks, Contexts)
├── server/          # Express + Prisma (Controllers, Services, Repositories, Routes)
├── shared/          # Shared Zod Schemas & Types
└── e2e/             # Playwright Test Suite
```
