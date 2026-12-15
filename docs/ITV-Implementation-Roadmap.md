# IDEA TO VALUE — Implementation Roadmap
v1.0 | 2026-12-15 | ITV11 delivery plan
Status: planning baseline; no code, deployment, paid services, external outreach or tests have been executed. All estimates and thresholds below are proposals, not commitments. Owner approves each risk/cost/release gate. See Master PRD and Decision Register.

## 1. Release strategy / dependency order
| Release | Priority modules | Outcome |
|---|---|---|
| R0 design | Brand, tokens, wireframes, clickable prototype, content samples, architecture/specs | Approved UX before repository changes |
| R1 free pilot | M01 Public website; M02 Auth/consent; M03 assessment builder; M04 scoring; M05 results; M06 dashboard; M07 foundation challenge; M08 admin | Free discovery and 7-day journey |
| R2 paid pilot | M09 AI coach; M10 premium reports; M11 payments/entitlements; M12 30-day; M13 project workspace; M14 certificate/portfolio | Evidence-based practice, controlled sandbox and separate live pilot approval |
| R3 expansion | M15 90-day; M16 financial tracker; M17 membership; M18 community; M19 marketing analytics (minimum analytics at R1) | Ongoing transformation, measured economics |
| R4 scale | M20 sponsor/scholarship; M21 controlled affiliate; M22 marketplace/institution support | Governed expansion, only after demand/economics evidence |
Staging progression does not permit bypassing feature authorization. AI baseline can begin with curated non-AI content before a provider is selected; minimal accessibility, privacy, analytics, and portfolio evidence from R1.

## 2. Brand/UX design gates before S1
| Stage | Deliverable | Owner decision |
|---|---|---|
| B01 | Symbol + wordmark concepts, identity rationale | Select/revise direction, no final asset assumption |
| B02 | Exact symbols, palette, typography, light/dark, accessible tokens, iconography, layout system | Approve brand system |
| B03 | IA, mobile/desktop wireframes: home, assessment, results, dashboard, challenge, workspace, coach, pricing | Approve navigation and flows |
| B04 | Clickable responsive preview with representative content, loading/empty/error/offline/payment mock states | Test and approve prototype |
| B05 | Component specification, screen acceptance checklist, design handoff | Authorize engineering and repo |
Preview private/controlled, no real data, login or payments; no copied proprietary UI. No design is final until sign-off.

## 3. Development sprints (sequence, not calendar promises)
| Sprint | Work | Main exit evidence |
|---|---|---|
| S1 Foundation | New protected repo after approval, Next.js/Supabase architecture, env separation, secrets, CI, auth/consent, role model, schema/migrations, seed fixtures | Reproducible local/staging build; negative ownership/RLS tests; approved schema and ADRs |
| S2 Assessment | Public pages, guest claim, question/version builder, branches/scoring, free results, recommendation and research validation harness | Version fixtures; submit/resume/claim E2E; accessibility and fairness review; event baseline |
| S3 Foundation challenge | 7-day full content, task/rubric/evidence, adaptive pace, moderation, recovery, notification opt-in, certificate/admin | Full journey E2E and content approval; competency + privacy tests; free pilot candidate |
| S4 AI | Provider adapter, curated KB, modular coaches, memory controls, planning, evidence feedback, risk escalation, usage control | Safety/eval suite, audit, human fallback, cost simulation and owner provider decision |
| S5 Revenue & 30-day | Price catalog, sandbox checkout/webhooks/reconciliation/refunds/entitlement, report, full 30-day content, project workspace and portfolio | Sandbox golden and negative cases; no client-controlled paid status; complete program E2E; live pilot separately authorized |
| S6 90-day & growth | Full 90-day curriculum, tracks/reassessment/reviews, financial records, membership, consented automation and community | Multi-track E2E, review/portfolio, cancellation and renewal tests, financial privacy, moderation |
| S7 Acquisition & expansion | Consent CRM/notifications, marketing analytics/attribution, sponsor/scholarship, controlled affiliate, ops/admin; marketplace discovery only where approved | Verified-sale attribution, opt-out, no sensitive analytics, sponsor aggregate access; pilot economics |
| S8 Launch hardening | Full regression, performance/accessibility/security/AI/payment QA, controlled pilot cohort, remediation, restore/rollback drills, docs and handover | Gate checklist with evidence, no open critical/blocker, owner GO/NO-GO |
R1 free pilot may run following S3 if its own full applicable release gates passed; R2/R3 require new acceptance. R4 implementation staged, not necessarily all in S7. Iterative regression each sprint, not only S8. Plan sprint duration after capacity, content and budgets approved; suggested 1–2 week cadence is nonbinding. Pause for feedback at each gate.

## 4. Content production (critical path)
- C1: complete assessment bank in Swahili and English, scoring rubrics, explanations, versioned samples and safe opportunity examples; specialist review and pilot revise before making validity claims.
- C2: 7 days: each with objective, lesson text, multimedia script + accessible alternative, core/adaptive action, evidence rubric, low/no-cost option, safety note and recovery.
- C3: 30 days: same structure across 5 pathways, reusable exercises, realistic examples and market consent, artifact checklist and portfolio rubric.
- C4: 90 days: same across 5 tracks and 8 systems; reviewed money literacy examples, weekly/monthly review, safe goals and growth plan.
- C5: knowledge base, prompt versions and citations, evaluation examples, FAQ/support/terms, multilingual review. Verify media rights, no copied materials without permission.
- C6: admin editorial permissions, draft/review/publish/retire, manual version freeze; release content only after owner sign-off.
No section of PRD is a substitute for finished lesson content or validated assessment items. Content sprints can prepare in parallel with engineering after approval.

## 5. Test matrix and gates
| Gate | Required coverage | Approver |
|---|---|---|
| G01 PRD | 203 choices traceable; unknowns logged; scope/budget boundaries | Owner |
| G02 design | B01–B05, representative phone/desktop journey, accessibility checks, approval screenshots | Owner |
| G03 foundation | CI PR, schema review, isolated env, secrets and RBAC/RLS tests; backup design | Owner/technical reviewer |
| G04 core | unit, integration, E2E, version fixtures, full content, UX/device tests, regression for release scope | Owner/test reviewer |
| G05 safety | security threat model and authorization, storage, privacy/consent/export/delete, dependency scan, accessibility, AI risk/eval and abuse tests | Owner with qualified review where necessary |
| G06 payments | sandbox signature/replay/idempotency, wrong amount/currency, mismatched user/order, cancellation/expired/pending, duplicate/out-of-order and refund/reversal; settlement reconciliation | Owner; payment operator |
| G07 pilot | consented recruitment, metrics denominators, feedback, issue register and fixes, support, cost ceilings, separate explicit live-payment gate if applicable | Owner |
| G08 launch | accepted release checklist, legal/terms review, monitoring, backup/restore and rollback rehearsal, production change list, owner explicit GO | Owner |
Test strategy: unit (scoring, branching, entitlements, rubrics); integration (DB/RLS, API, auth, storage, AI and sandbox adapter); E2E (guest→result→claim→challenge→certificate, approved paid flow); mobile/desktop/slow-network/keyboard/screen reader/light-dark; localization; security abuse; performance/load; backup restore. Track each requirement with test ID, expected/actual, result, artifact and issue link. Never report pass unless executed. CI mandatory; critical routes negative-tested for every role. No open critical/blocker; all critical tests passing and owner sign-off; lower risks explicitly accepted or fixed. Define quantitative performance and AI safety targets before implementation acceptance rather than fabricate.

## 6. Pilot and feedback
Proposed Tanzania/Swahili initial organic cohort. Interview and recruit with permission, avoid promises/financial pressure. Candidate targets: 100 completed assessments; 50 challenge enrollments; 25 competency completions; 10 paying participants ONLY if a separate controlled live checkout approval passes. No production payment merely because sandbox succeeded. Capture participant comprehension, evidence quality, usefulness, completion, cost-to-serve, complaint/safety and drop-off. Distinguish verified vs self-reported. A/B test approved variants, record source/denominators; no sensitive targeting. Targets are planning hypotheses, not statistical proof or guaranteed outcomes.
Pilot issue register severity: P0 safety/security/data/payment/system failure (stop affected flow); P1 major journey blocker (fix before launch); P2 moderate; P3 polish. Escalate, triage, fix on branch, regression, review; owner decides continuation. Define pilot duration, cohorts, support resources, stop conditions and spend cap at G07.

## 7. Governance and budget
Protected main; work in feature branches; PR with linked requirement, test results, change scope, migration impact, rollback and cost. Owner approves scope expansion, irreversible/data-affecting migration, spend, paid integrations, live payments, outbound publishing, production release. No secrets in repo/chat; use approved environment secret stores. No unreviewed AI-generated changes to payment/scoring/security. Role-based access, least privilege, audited overrides. Draft PR can be approved for merge separately. 
Budget record: estimated vs actual infra, database/storage, AI calls/tokens, payment fees/refunds, email/WhatsApp, content production, support and acquisition. No provider costs assumed free/unlimited. Set per-env/per-user ceilings, circuit breakers and approval thresholds; report each sprint. Owner authorizes before any charge. 
Sprint report template: sprint, scope/ITV refs, completed vs planned, PR and preview, test cases and defects, accessibility/security, content coverage, actual/estimated cost, blockers, next actions, decision requests, GO/NO-GO. Evidence links only after actual artifacts exist.

## 8. Production rollback, monitoring, operations
Separate data and environment credentials; deploy staged approved release, smoke-check, progressively increase access; do not use personal assessment data in staging. Backup before destructive migration, prefer expand/contract-compatible migration, rehearse restore; define RPO/RTO and alert thresholds before live. Keep previous known-good artifact and schema compatibility plan. If severe regression/security/privacy/payment mismatch: disable affected feature, pause new charges/outbound AI actions, alert owner/support, preserve verified payment/order evidence and audit, return to approved stable version, reconcile payment and entitlement events, verify recovery and communicate as appropriate. Restore data only with impact review and explicit authorization; avoid losing valid post-backup transactions. Record incident/lessons and approval before re-opening.
Monitor availability/error rates, auth failures, DB performance, webhook failures/lag/duplicates, entitlement mismatches, task submission errors, AI errors/token budgets/safety escalations, notifications/unsubscribes, accessibility and support signals. Logs minimize PII. On-call owner/contacts, alert routes and thresholds TBD. Review daily during pilot and per sprint after stabilization.

## 9. Handover checklist
- Approved PRD, decision/change registers, roadmap, screen specs/tokens/asset rights, research and content/rubric versions.
- Repo ownership/access, protected branches/CI, build/test instructions, dependency licenses, architecture/ADRs, database diagram/migrations/RLS/API contract, seed fixtures.
- Env inventory, secret rotation/ownership (no secret values in docs), service accounts/domains, cost limits, payment sandbox/prod operating procedures.
- AI prompts/KB/eval results, safety escalation/contact paths, analytics event dictionary/consent, privacy/export/deletion procedures.
- Acceptance matrix, actual runnable test reports, open issues and approved exceptions, deployment/rollback/restore drill, monitoring/runbooks, pilot results and operational support handoff.
- Owner signs release/handover. No claim of 100% software completion until evidence and signoff.

## 10. Immediate next action
B01 — Manual brand concept review: choose a symbol metaphor (direction/path, seed/growth, or modular I/V monogram), keeping independent IDEA TO VALUE wordmark and navy direction. No repository or deployment until B05/G02 and relevant owner approvals.
