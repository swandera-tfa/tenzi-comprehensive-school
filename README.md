# Tenzi Comprehensive School — demo site

A static replica of the Tenzi Comprehensive School concept site, with a TFA Learning demo layer woven through it. Pure HTML/CSS — no build step, no JavaScript framework. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages included).

**Build source (homepage copy):** the Claude artifact capture confirmed authoritative by Silas on Nov 28, 2026 —
`~/workspace/your_files/claude-artifacts/Tenzi-Comprehensive-School-artifact-capture-Nov-28-2026.md`.
Every homepage string (headline, facts, competencies, founder quote, news dates, footer, disclaimer) matches that capture exactly — with one directed exception, below. A second, conflicting capture exists (`…-capture2-…md`) and was ruled against — do not build from it.

## Directed change — three curricula (Silas, Nov 28, 2026)

Silas directed that the school has **three** curricula, not the artifact's two. The U.S. curriculum — **Common Core, following Pennsylvania state standards** — was added everywhere the site names the curricula, intentionally departing from the artifact text on this point only:

- Facts strip: "3" / "Curricula — CBE, Cambridge & U.S."
- Hero subtext and footer intro (all pages) name CBE, Cambridge and U.S. Common Core.
- Feature card 1 retitled "Three pathways, one school", with the U.S. Common Core pathway as the third Grade 10 route.
- LMS page: learning areas/content map to CBE competencies, Cambridge and U.S. Common Core (Pennsylvania) standards; its pathways row covers all three curricula.

Everything else from the confirmed capture stays verbatim.

## Directed additions — Resources page & portal login (Silas, Nov 28, 2026)

Two further Silas-directed additions, neither of which is in the artifact:

- **Resource Library (`resources.html`):** the artifact's site had no resources page; Silas directed adding one for the school community, in three groups — "For school leaders", "For educators", "For parents" — each with resource cards (title, one-line description, Download/Read link; sample items use `href="#"` placeholders). One real item is seeded under "For educators": **"10 Power Prompts for Educators"**, TFA Learning's educator guide; the other cards are generic sample slots in keeping with the site's concept nature. Per standing rule it is a **Resource Library** — resources are never described as "free". A "Resources" link was added to the header menu of every page.
- **Portal login button:** every page's header now carries a prominent solid gold pill button, **"Log in to the Portal"**, beside the Menu. It is the door to **TFA OneAPP** — the one sign-in that gives access to all TFA solutions (SOS, LMS, Assessment). The real OneAPP single-sign-on integration comes later: for now the button points at `platform.html` (the OneAPP overview), and an HTML comment in the header markup of every page marks it as the OneAPP SSO link whose `href` is to be swapped to the live portal URL at integration time. The same gold CTA also appears in the `platform.html` hero.

## Files

| File | What it is |
|---|---|
| `index.html` | The school homepage — a faithful replica of the artifact: hero, 5-fact strip, "The Tenzi graduate" profile, 3 feature cards, "A term at Tenzi" gallery, founder quote, CBE Ignited partnership, news, footer. |
| `platform.html` | **Demo layer:** TFA OneAPP overview — one sign-in, six doors (Director & Principal, Bursar, Teacher, Learner, Parent, Deputy (Academics)), the three services, full-suite pricing. |
| `sos.html` | **Demo layer:** TFAL SOS, the school ERP — Plan & Connect (PCTF). Problem → how SOS answers it → who sees what. |
| `lms.html` | **Demo layer:** TFAL LMS (Tenzi), the digital classroom — Teach (PCTF). Same problem → answer → who shape. |
| `assessment.html` | **Demo layer:** TFAL Assessment — Feedback (PCTF). Same shape; AI-assisted marking with teacher confirmation, parent portal. |
| `resources.html` | **Resource Library** (Silas-directed addition): resource cards for school leaders, educators and parents; seeded with the real "10 Power Prompts for Educators" guide under "For educators". Carries the school menu (with "Resources" active) and standard school-site chrome. |
| `style.css` | The single shared stylesheet for all pages (dark teal / cream / pale sage / warm gold; serif display + sans body). |
| `README.md` | This file. |

Images are inline SVG illustrated panels (lake, papyrus, fishing boat motifs) standing in for the artifact's illustrations, carrying the captured alt texts.

## How the demo layer links together

- **Homepage → demo layer:** the hero's "See how we teach" button leads to `lms.html`; the "Three pathways, one school" card's "Learn more →" leads to `lms.html`; "The TFA Learning Platform" card's "Learn more →" leads to `platform.html`.
- **Demo pages** share a demo navigation in the header menu (Home · The TFA Learning Platform · TFAL SOS · TFAL LMS · TFAL Assessment) and breadcrumb trails (`Home · The TFA Learning Platform · …`).
- **`platform.html`** is the hub: its three service cards link onward to `sos.html`, `lms.html` and `assessment.html`.
- **Service pages** chain forward with "Next:" buttons (SOS → LMS → Assessment → back to the OneAPP overview) and each carries a "Back to TFA OneAPP" link.
- **School-site chrome** (header brand, footer columns, contact details, disclaimer) is identical on every page and matches the confirmed capture; demo pages differ only in their header menu, which carries the demo-layer links.
- **Every header menu** (school menu on `index.html`/`resources.html`, demo menu on the demo pages) ends with a **"Resources"** link to `resources.html`; `resources.html` cross-links back the same way, and its closing buttons lead to `platform.html` and `index.html`.
- **Every header** also carries the gold **"Log in to the Portal"** button (the TFA OneAPP door), pointing at `platform.html` until the live SSO URL replaces it — see the directed additions above.
- Placeholder links (`href="#"`) mirror the artifact, whose About / Admissions / story links have no pages yet.

## Facts used on the demo pages (established TFAL facts — do not improvise beyond these)

- PCTF: Plan, Connect, Teach, Feedback — SOS = Plan & Connect, LMS = Teach, Assessment = Feedback.
- Pricing: KES 1,000 per learner per month per service; full three-service suite KES 3,000 per learner per month; own-instance option USD 30,000 one-time. All-three-services schools get a school website built and hosted free for year one.
- SOS: M-Pesa billing, same-day attendance, admissions pipeline, timetabling, works offline with sync, Kenya Data Protection Act 2019, school owns its data.
- LMS: learning areas mapped to CBE competencies, works offline between sync windows; Tenzi also carries TFA Learning's wider course catalogue.
- Assessment: captured as it happens, AI-assisted marking with teacher confirmation, parent portal with real-time progress.
- No KEMIS/KNEC direct-sync promises anywhere — deliberately absent.
