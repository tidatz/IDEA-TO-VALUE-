# IDEA TO VALUE
**Money & Transformation — Turn Ideas Into Value.**

Next.js application + Supabase candidate schema. Designed around the approved ITV00–ITV11 / B01–B03 decisions. This is a working **pilot implementation**, not a production-ready release.

## Run
Node 24. Install: `npm ci`. Test: `npm test`. Start: `npm run dev`. Production build: `npm run build && npm start`.
The public design review remains accessible at `/design-preview.html`.

With no environment variables, the app runs as a local in-memory demo. For an authorized isolated Supabase project, copy `.env.example` to `.env.local`, configure its URL and publishable key, and follow `supabase/README.md`. Do not use a production database or expose a secret/service key. Actual remote Auth, migrations, RLS advisors and browser-based UAT must be verified before access is expanded.

## Implemented
- Original responsive homepage and three intent routes; free guest assessment, versioned transparent self-report scoring and free recommendations.
- 7/30/90 curriculum outlines (127 lesson/task records), program selection and entitlement checks; free enrollment and participant evidence submission, project records, money records, progress and consent preferences.
- Supabase client account integration, SQL candidate schema, RLS policies (including reviewer assignments, paid entitlement and content draft restrictions), reviewer and creator/admin draft screens.
- Curated coach endpoint (not external AI); server-priced checkout quotations (no live charges or paid entitlements).
- CI, Node tests and isolated PostgreSQL RLS tests.
- Design prototype, PRD, decision register, roadmap, design addendum in docs.

## Release gates
See `docs/IMPLEMENTATION-STATUS.md`. No live AI, live payment, external marketing, migrations or production deployment. Never collect real participant data in the demo. Approve owner acceptance, validate content/scoring with participants and verify privacy/security before public production use.
