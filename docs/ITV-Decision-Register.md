# IDEA TO VALUE — Decision Register
Version 1.0 | 2026-12-15 | Owner decision baseline | 203 choices

The JSON values below are the owner's exact decisions in the conversation. Interpretations in the PRD do not override these values. Any changes require a recorded change request (CR), scope/cost/risk impact, owner decision and version history. All ITV01–ITV11 and Foundation decisions are approved as supplied; detailed implementation acceptance remains open.

## ITV00 — Foundation (5)
```json
{"identity":"independent","focus":"both","entry":"both","duration":"progressive","delivery":"hybrid"}
```
## ITV01 — Audience & Transformation (10)
```json
{"audience":"all","age":"adult","experience":"adaptive","resources":"adaptive","income":"all","transformation":"holistic","outcomes":"evidence","journey":"hybrid","constraints":"adaptive","promise":"transformation"}
```
## ITV02 — Transformation Framework (12)
```json
{"framework":"acronym","systems":"integrated","progress":"adaptive","method":"hybrid","levels":"adaptive","duration":"hybrid","evidence":"hybrid","failure":"recovery","money":"adaptive","ethics":"strict","completion":"competency","growth":"adaptive"}
```
## ITV03 — Assessment (15)
```json
{"dimensions":"adaptive","entry":"quick","structure":"hybrid","formats":"all","scoring":"hybrid","weights":"adaptive","profiles":"adaptive","reports":"hybrid","recommendations":"hybrid","roadmap":"adaptive","reassessment":"adaptive","ranking":"optional","registration":"adaptive","privacy":"sharing","validation":"hybrid"}
```
## ITV04 — 7-Day Foundation (16)
```json
{"access":"free","curriculum":"hybrid","enrollment":"both","pace":"adaptive","time":"adaptive","content":"multimedia","coach":"hybrid","tasks":"adaptive","evidence":"multimedia","community":"optional","reminders":"adaptive","recovery":"flexible","gamification":"personal","completion":"competency","certificate":"both","next":"recommended"}
```
## ITV05 — 30-Day Value Creation (20)
```json
{"access":"hybrid","entry":"adaptive","pathways":"all","curriculum":"adaptive","projects":"adaptive","selection":"hybrid","budget":"adaptive","skills":"both","tools":"adaptive","time":"adaptive","coaching":"hybrid","milestones":"adaptive","market":"hybrid","sales":"experiment","ownership":"participant","community":"hybrid","completion":"competency","certificate":"portfolio","expenses":"approval","next":"recommended"}
```
## ITV06 — 90-Day Money & Transformation (20)
```json
{"access":"hybrid","duration":"adaptive","entry":"adaptive","tracks":"all","systems":"all","curriculum":"adaptive","tasks":"adaptive","time":"adaptive","goal":"adaptive","coaching":"hybrid","review":"both","accountability":"supportive","gamification":"hybrid","financial":"adaptive","automation":"adaptive","community":"hybrid","ownership":"participant","completion":"competency","certificate":"portfolio","growth":"adaptive"}
```
## ITV07 — AI Coaching & Accountability (20)
```json
{"architecture":"modular","personality":"adaptive","memory":"controlled","knowledge":"hybrid","planning":"hybrid","execution":"adaptive","assessment":"hybrid","accountability":"supportive","reminders":"adaptive","recovery":"hybrid","human":"adaptive","escalation":"risk","communication":"adaptive","language":"multilingual","privacy":"strict","approval":"risk","cost":"adaptive","progress":"both","audit":"full","safety":"strict"}
```
## ITV08 — Revenue (20)
```json
{"model":"hybrid","entry":"both","pricing":"adaptive","report":"3000","program30":"15000","program90":"30000","membership":"5000","renewal":"both","sponsorship":"full","scholarship":"governed","credit":"adaptive","payment":"adaptive","installment":"optional","currency":"adaptive","coach":"hybrid","marketplace":"progressive","affiliate":"controlled","refund":"adaptive","cost":"adaptive","launch":"staged"}
```
## ITV09 — Marketing (22)
```json
{"market":"progressive","channel":"hybrid","research":"hybrid","traffic":"progressive","content":"all","formats":"all","production":"hybrid","skills":"integrated","funnel":"full","landing":"adaptive","whatsapp":"consent","email":"adaptive","publishing":"hybrid","affiliate":"controlled","proof":"verified","analytics":"full","testing":"adaptive","retargeting":"controlled","partnership":"both","budget":"approval","ethics":"strict","launch":"pilot"}
```
## ITV10 — Brand, UI/UX & Architecture (25)
```json
{"brand":"navy","logo":"symbol","design":"hybrid","theme":"both","website":"full","assessment":"adaptive","navigation":"adaptive","dashboard":"unified","application":"pwa","roles":"adaptive","frontend":"next","database":"supabase","architecture":"modular","auth":"adaptive","ai":"adaptive","hosting":"vercel","payment":"adaptive","repository":"new","security":"strict","accessibility":"full","analytics":"full","testing":"full","environments":"separate","prototype":"preview","deployment":"gated"}
```
## ITV11 — Development, Testing & Launch (18)
```json
{"scope":"progressive","docs":"full","design":"approval","development":"sprints","repository":"protected","budget":"approval","content":"full","payment":"sandbox","ai":"adaptive","testing":"full","acceptance":"owner","pilot":"controlled","launch":"progressive","rollback":"full","monitoring":"adaptive","reporting":"sprint","authority":"bounded","handover":"full"}
```

## Inherited engine decisions (separate from 203)
- D001: C; hybrid commercial direction (consumer first, institutional expansion staged).
- D002: {"market":"progressive","language":"multilingual","currency":"adaptive"}
- D003: {"types":"all","architecture":"hybrid","questions":"all","production":"hybrid","flow":"both","scoring":"hybrid","timing":"configurable","identity":"configurable","results":"hybrid","reports":"hybrid","retakes":"configurable","ranking":"optional","verification":"risk","privacy":"consent","versions":"manual"}
- Niche: Personal Development; approved product IDEA TO VALUE — Money & Transformation. No invented D004 selections.

## Pending decisions / implementation parameters
| ID | Pending item | Dependency |
|---|---|---|
| B01 | Symbol direction and wordmark | Owner visual approval |
| B02 | Typography, contrast-tested token palette, iconography, spacing | B01 |
| B03 | Mobile/desktop navigation and screen wireframes | B02 |
| B04 | Interactive prototype and usability acceptance | B03 |
| P01 | Assessment item wording, baseline/scoring rubrics, weights, validity and fairness | Subject review and pilot |
| P02 | Exact lesson text, rubric, localization, media rights | Content review |
| P03 | Billing provider, fees, currency settlement, refunds, credits, installments, renewals | Sandbox + owner approval |
| P04 | AI provider, model selection, token budgets, human staffing and escalation SLA | Cost/safety review |
| P05 | Repo name/owner, domain, infrastructure accounts and paid budgets | Owner approval |
| P06 | Pilot size, recruitment, targets, timing and live-payment authorization | Owner pilot gate |
| P07 | Affiliate rates, sponsor terms, eligibility and payouts | Later-stage governance |
| P08 | Legal/privacy/consumer terms, retention and jurisdiction-specific obligations | Qualified review |
| P09 | Operational SLOs, capacity, retention, backup recovery objectives | Pre-launch planning |
| P10 | Certificate wording, verification and public-sharing consent | Content and privacy review |

## Change control
Record: CR-ID, affected ITV key(s), current value, proposed value, rationale, tradeoffs, cost, security/privacy impact, affected requirements/tests, owner approval, date and release. No silent alterations. No production deployment, paid service, external publication, or live payment activation under this register alone.
