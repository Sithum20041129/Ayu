# AYU — Round 2 Interactive WebApp Blueprint Guide

This blueprint provides a step-by-step guide to scaffolding, styling, and building the **AYU (The Freshness Window Food Rescue Network)** interactive prototype for **NEXUS 2026 Round 2**.

The app is designed as a lightweight, zero-login mobile web application (rendered inside a crisp **360×800 px** 5-inch Android frame on desktop, and full-screen on real mobile devices) with an external **Evaluator Demo Bar** for switching roles and triggering stress tests.

---

## 1. Tech Stack & Architecture

* **Framework:** React 19 + TypeScript + Vite
* **Styling:** Tailwind CSS v4 (high-contrast outdoor palette, 48 dp touch targets)
* **Icons & QR:** `lucide-react` (ISC) and `qrcode.react` (ISC)
* **State Management:** Single React Context (`AyuStore.tsx`) synced to `localStorage` so a donation posted by **Nimal** flows live to **Tharindu**, **Fathima**, and the **Impact Ledger** with zero backend overhead.
* **Hosting:** Static deployment on Cloudflare Pages (public, no-login `*.pages.dev` URL).

---

## 2. Project Setup

Run the following commands in PowerShell or your terminal to scaffold the project:

```powershell
npm create vite@latest ayu-prototype -- --template react-ts
cd ayu-prototype
npm install lucide-react qrcode.react
npm install -D tailwindcss @tailwindcss/vite
```

### Enable Tailwind CSS in `vite.config.ts`

```ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
});
```

---

## 3. Trilingual Typography & Design Tokens

### Add Google Fonts to `index.html`
Include **Inter** (with tabular numbers for live countdowns), **Noto Sans Sinhala**, and **Noto Sans Tamil** inside the `<head>` tag:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Sinhala:wght@400;600;700&family=Noto+Sans+Tamil:wght@400;600;700&display=swap"
  rel="stylesheet"
/>
```

### Configure Outdoor High-Contrast Tokens in `src/index.css`
These tokens ensure WCAG AA/AAA readability in bright outdoor daylight on 5-inch Android screens:

```css
@import "tailwindcss";

@theme {
  --color-safe: #14532D;        /* Deep Forest Green (9.2:1 on white) */
  --color-safe-soft: #ECFDF5;   /* Mint Surface */
  --color-warn: #B45309;        /* Warm Amber (<60 min) */
  --color-warn-soft: #FEF3C7;   /* Soft Amber Surface */
  --color-danger: #B91C1C;      /* Alert Red (<20 min / Unsafe) */
  --color-danger-soft: #FEF2F2; /* Soft Red Surface */
  --color-surface: #F8FAFC;     /* App Page Background */
  --color-ink: #0F172A;         /* Primary Text */
  --color-ink-muted: #475569;   /* Secondary Text */
  --color-offline: #334155;     /* Offline Sync Banner */
}

body {
  font-family: "Inter", "Noto Sans Sinhala", "Noto Sans Tamil", system-ui, sans-serif;
  background-color: #E2E8F0;
  color: #0F172A;
}

.countdown {
  font-variant-numeric: tabular-nums;
}
```

---

## 4. Recommended Folder Structure

Keep state, synthetic data, AI rules, and translations modular so all six screens stay clean and easy to iterate on after Stage 5 usability testing:

```text
src/
├── context/
│   └── AyuStore.tsx          # Shared state + localStorage sync + Stress Simulator toggles
├── data/
│   ├── corridorData.ts       # 100% synthetic Moratuwa–Nugegoda donors, rescues & kitchens
│   └── i18n.ts               # EN / සිං / தமி copy dictionary for core actions & labels
├── engine/
│   └── aiRules.ts            # Transparent AI-1 Freshness Window + AI-2 Ranking + Fuel Estimator
├── components/
│   ├── EvaluatorBar.tsx      # External top bar: Role Switcher + Stress Controls + Reset Demo
│   ├── PhoneFrame.tsx        # 360x800 frame on desktop; edge-to-edge full screen on mobile
│   └── OfflineBanner.tsx     # Persistent offline queue indicator & Sync Now action
└── screens/
    ├── Screen1DonorPost.tsx      # Guided 1-Tap Capture (AI-1 + AI-4 photo/voice presets)
    ├── Screen2WindowFeed.tsx     # Ranked Window Feed (AI-2 + M-2 Mission bar)
    ├── Screen3SoftClaim.tsx      # 10-min Soft-Claim, unlocked pickup brief & 4 checks
    ├── Screen4TrustHandoff.tsx   # 15s tray photo + QR / 4-digit PIN (works offline)
    ├── Screen5KitchenSms.tsx     # Partner Kitchen SMS/WhatsApp simulator ("YES 22")
    └── Screen6ImpactLedger.tsx   # M-1 Streak, M-3 Private Score, M-4 Verified Volunteer Hours
```

---

## 5. Synthetic Corridor Data (`src/data/corridorData.ts`)

All entities are **100% fictional** and scoped to the **Moratuwa–Nugegoda corridor** to keep travel distances realistic and protect privacy:

* **Donor (Primary):** *Nimal — Nugegoda Rice & Curry House*
  * Posts `9.2 kg` (~22 meals) cooked rice & dhal/chicken curry; held warm since `5:30 pm`; halal-certified; back service gate pickup; backup PIN `4821`.
* **Pre-loaded Corridor Listings (for immediate AI-2 ranking demo):**
  * *Kohuwala Bakery Co.* — `4.5 kg` baked buns, closes in `42 min`, `2.1 km` away.
  * *Dehiwala Canteen* — `6.0 kg` veg rice trays, closes in `95 min`, `3.4 km` away.
* **Volunteer (Primary):** *Tharindu — Scooter Rider, Moratuwa*
  * Starts with `14` completed rescues, `3-week` active streak, `96/100` private Reliability Score, `4.5 hrs` verified volunteer time this month.
* **Recipient Hub (Primary):** *Fathima — Dehiwala Community Meal Centre* (`1.8 km` from Nugegoda)
* **Fallback Hub (Stress Re-route):** *Ratmalana Elders' Kitchen* (`0.9 km` nearer, triggered automatically if a late pickup puts the Freshness Window at risk).

---

## 6. Transparent AI & Gamification Rules (`src/engine/aiRules.ts`)

### AI-1 · Freshness Window Estimation (Deterministic Rules)
1. **Base Safe Window:**
   * `Cooked Rice & Curry`: `240 min`
   * `Dairy / Coconut Sambol`: `150 min`
   * `Dry Bakery`: `480 min`
2. **Storage Multiplier:**
   * `Hot (>60°C)`: `1.0×`
   * `Chilled (<5°C)`: `1.4×`
   * `Ambient Room Temp (30°C Colombo)`: `0.65×`
3. **Safety Guardrail:** Subtract elapsed time since cooked. Clicking **"Not sure? Shorten window"** trims `30 min` off the clock. AI can **only shorten, never extend** a window. If remaining time reaches `0 min`, the listing automatically closes/blocks.

### AI-2 · Window-Aware Matching & Effort Estimator
* **Filter:** Exclude listings `>12 kg` (too heavy for a scooter) or `<20 min` remaining.
* **Score:** `urgencyScore = (1 / remainingMinutes) * 0.65 + (1 / distanceKm) * 0.35`
* **Plain Rationale:** Display a 1-line explanation (e.g., *"Closes soonest · 1.4 km · fits scooter"*) plus a rule-based round-trip time and fuel estimate (`~35 min · ~Rs. 120 fuel`).

### M-1 to M-4 · Fixed Gamification Rules (Never AI)
* **M-1 (Weekly Streak):** Increments when at least 1 in-window rescue is confirmed; includes a `1 Rest Week Available` toggle.
* **M-2 (Neighbourhood Mission):** Corridor progress bar (`240 / 300 meals`) increments **only** when Fathima replies `YES <count>` on Screen 5.
* **M-3 (Private Reliability Score):** Padlocked card visible only to the volunteer; unlocks cold-bag priority routes.
* **M-4 (Dignity-Safe Impact Ledger):** Updates live with Meals Confirmed, kg Rescued, Verified Volunteer Time (`40 mins`), Minutes Before Window Closed, and an opt-in text-only kitchen note (zero recipient photos).

---

## 7. Screen-by-Screen & Evaluator Bar Blueprint

### External Evaluator Demo Bar (`EvaluatorBar.tsx`)
Placed outside the 360×800 mobile frame so judges can test without logging in:
* **Role Switcher:** `1. Donor (Nimal)` | `2. Volunteer (Tharindu)` | `3. Kitchen (Fathima)`
* **Stress Test Toggles:**
  * `Drop Signal (Offline Mode)` — tests local caching & 4-digit PIN handoff on Screen 4.
  * `Flag Unsafe / Shorten Window` — tests AI-1 conservative cutoff on Screen 1.
  * `Fast-Forward Clock (+30m)` — tests late pickup auto re-routing to *Ratmalana Elders' Kitchen* or automatic expiry.
* **Reset Demo:** Clears `localStorage` back to the initial corridor state.

### Connected 6-Screen Flow
1. **Screen 1 · Guided 1-Tap Capture (Donor):** `EN / සිං / தமி` toggle, simulated photo & 5s voice presets (AI-4), mandatory donor-confirmed Halal/allergen checkboxes, live AI-1 Freshness Window bar with *"Not sure? Shorten window"*, and `Publish Window` CTA.
2. **Screen 2 · Ranked Window Feed (Volunteer):** Top M-2 Neighbourhood Mission banner + top 3 AI-2 ranked Window Cards showing countdown, weight, distance, cold-bag badge, and 1-line match reason.
3. **Screen 3 · Soft-Claim & Pickup Brief (Volunteer):** Live `10:00` soft-claim hold timer with penalty-free `Release Free` button, newly unlocked pickup door/contact, donor's 4 food-handling answers, and `Arrived at Pickup` CTA.
4. **Screen 4 · Trust-Chain QR Handoff (Donor & Volunteer):** 15s tray photo capture, 2-tap condition check (`Sealed?` / `Temp?`), scannable QR code + 4-digit backup PIN (`4821`), and an Offline Sync Status pill that saves locally when signal drops.
5. **Screen 5 · Partner Kitchen SMS / WhatsApp Kit (Fathima):** Standard chat UI (no app required) showing the 4:00 pm AI-3 *"Estimated"* forecast + voice note, the 7:15 pm confirmed dispatch alert, and an interactive input where replying `YES 22` unlocks verified impact credit.
6. **Screen 6 · Impact Ledger & Reliability Dashboard (Tharindu):** Displays updated M-1 Weekly Streak, M-3 Private Reliability Score, and M-4 Dignity-Safe Impact card (`22 Meals Confirmed`, `9.2 kg Rescued`, `40 mins Verified Volunteer Time`, `22m Before Window Closed`, and opt-in text-only kitchen note).

---

## 8. Deployment Checklist (Cloudflare Pages)

1. Push the `ayu-prototype` repository to GitHub.
2. Connect the repo in **Cloudflare Pages**:
   * **Build command:** `npm run build`
   * **Output directory:** `dist`
3. Verify the public `*.pages.dev` URL opens directly in an incognito browser with **no login required**.
4. Test on a real 5-inch Android phone (or Chrome DevTools 360×800) to confirm touch targets, Sinhala/Tamil rendering, and offline handoff syncing.
5. Paste the live URL into **Section 04** of the Round 2 Technical Report and into the submission folder's `README.txt`.