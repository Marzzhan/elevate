# ELEVATE — Digital Social Lift

**A decision engine for Kazakhstani students — urban and rural — that pulls real cost data, real grants, and your real story into one application dossier.**

Built for the Social Lift Hackathon. Ships against three criteria: **Choice**, **Finance**, and **Packaging**.

---

## The mission

A 17-year-old in Almaty and a 17-year-old in an auyl outside Kyzylorda are looking at the same future, but they don't have the same map. ELEVATE is the map.

- We pull live-tier monthly cost numbers for 11 cities across 6 countries.
- We match a student against 6 funded scholarships, including the **Сельская квота** that's specifically for rural applicants.
- We translate non-academic experience — farming, sibling-care, bazaar selling, volunteering — into the soft-skill language that DAAD, Bolashak, and Chevening reviewers actually read.
- We package all of it into a one-page printable portfolio.
- We ship a **Low-Data Village Mode** that strips animations and leads with text, so the app works on a 2G connection in a village school computer lab.

---

## Hackathon criteria coverage

### 1. Choice — `Analytics` screen

Hard data, monthly USD, student tier, sourced against Numbeo Q1 2025, DAAD 2025, Bolashak Center, KOSIS, TÜİK:

| City        | Country      | Rent  | Food | Transport | Health | Total |
|-------------|--------------|------:|-----:|----------:|-------:|------:|
| Almaty      | 🇰🇿 KZ        |  $280 | $180 | $25       | $20    | $505  |
| Astana      | 🇰🇿 KZ        |  $340 | $200 | $25       | $20    | $585  |
| Berlin      | 🇩🇪 Germany   |  $680 | $280 | $49       | $130   | $1,139|
| Munich      | 🇩🇪 Germany   |  $880 | $320 | $65       | $130   | $1,395|
| London      | 🇬🇧 UK        | $1,380| $380 | $200      | $60    | $2,020|
| Manchester  | 🇬🇧 UK        |  $720 | $320 | $90       | $60    | $1,190|
| New York    | 🇺🇸 USA       | $1,450| $480 | $132      | $220   | $2,282|
| Boston      | 🇺🇸 USA       | $1,300| $450 | $90       | $200   | $2,040|
| Seoul       | 🇰🇷 Korea     |  $560 | $320 | $55       | $50    | $985  |
| Istanbul    | 🇹🇷 Turkey    |  $380 | $220 | $35       | $25    | $660  |
| Ankara      | 🇹🇷 Turkey    |  $280 | $200 | $30       | $25    | $535  |

The verdict engine compares any city against an **Almaty baseline** and labels it Reachable / Stretch / Premium based on the multiplier.

### 2. Finance — `Funding` screen

Six funded programs with origin-weighted matching:

- **Bolashak** (KZ → worldwide) — full Master/PhD, $1,100/mo stipend
- **Сельская квота / Rural Quota** (inside KZ) — full Bachelor, +50 rural bonus to match score
- **DAAD Study Scholarship** (Germany) — full Master/PhD, €920 (~$992)/mo
- **GKS — Korean Government Scholarship** — full Bachelor/Master/PhD, ~$900/mo
- **Türkiye Bursları** — full at every level, ~$200/mo
- **Chevening** (UK) — full Master, $1,500/mo

Match score combines origin (rural bonus +5…+50 depending on grant), grade level, and goal alignment.

### 3. Packaging — `Shadow CV` + `Portfolio` screens

The signature feature. A rural student adds an experience like *"farming, 6–24 months, large scale"* and gets:

- **Soft skills surfaced:** Discipline, Stewardship, Physical Endurance, Risk Management, Resource Management
- **Reviewer-ready proof line:** *"Managed daily livestock and crop cycles across {large}; weather-driven decisions for {6–24 months}."*
- All of it is then stitched into a one-page printable dossier with profile, target city, top 3 matched grants, soft-skill chips, and the ask.

### 4. Rural Inclusivity — Village Mode toggle

Top-right of every screen. When ON:

- Strips all animations and chart bars
- Switches to plain-text rendering
- Surfaces the Сельская квота checklist first
- Reduces shadows so the page renders fast on weak GPUs / low-end Android browsers

---

## Tech stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS + custom neo-brutalism design tokens (Yellow `#FACC15`, Purple `#A855F7`, 4 px borders, 8 px hard shadows)
- **Animation:** Framer Motion
- **Icons:** lucide-react
- **i18n:** Custom dot-path resolver with EN fallback — **EN / RU / KZ** fully supported
- **Demo build:** A single self-contained `elevate.html` that uses CDN imports, so judges can preview without a toolchain

---

## Files in this repo

| File             | What it does                                                                 |
|------------------|------------------------------------------------------------------------------|
| `App.jsx`        | Root React app — Onboarding, Analytics, Finance, Shadow CV, Portfolio        |
| `Translations.js`| EN / RU / KZ dictionary, soft-skill names, proof-line templates              |
| `index.css`      | Tailwind directives + neo-brutalism components + Village Mode CSS fallback   |
| `elevate.html`   | Single-file demo — open in any browser, no install required                  |

---

## Quick preview (no install)

Open `elevate.html` in any modern browser. That's it.

## Full Vite setup

```bash
npm create vite@latest elevate -- --template react
cd elevate
npm install framer-motion lucide-react
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p
```

Then drop `App.jsx`, `Translations.js`, and `index.css` into `src/`, set Tailwind's `content` to `./src/**/*.{js,jsx}`, and run `npm run dev`.

---

## Data sources

- **Numbeo** — Q1 2025 cost-of-living index for rent, food, transport
- **DAAD** — 2025 study scholarship rate (€934/mo)
- **Bolashak Center** — 2025 stipend table and eligible university list
- **KOSIS** — Korean student housing & living-cost averages
- **TÜİK** — Turkish national statistics on student costs
- **MoES KZ** — published Сельская квота rules and priority specialty list

All numbers rounded to the nearest dollar for display.

---

## Mission statement

We're not building a search engine. We're building the lift that takes a kid from a 2G connection in a village to a Berlin lecture hall — without losing what made them strong on the way up.

— Built with care for the Social Lift Hackathon, 2026.
