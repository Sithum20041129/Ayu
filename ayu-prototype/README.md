# AYU — The Freshness Window Food Rescue Network

Interactive **NEXUS 2026 UI/UX Round 2** prototype by **Team SANDbox** (University of Moratuwa).

* **Live Prototype URL (Public, No Login Required):** https://ayu-prototype.pages.dev/
* **Login Details:** None required — opens directly in any desktop or mobile browser (including Incognito).
* **Data & AI Disclosure:** 100% fictional synthetic data scoped to the **Moratuwa–Nugegoda corridor** with transparent, rules-based simulated AI (no real personal data).

---

## Quick Evaluator Walkthrough (Using the Top Simulator Bar)

An external **AYU Phone Simulator** bar sits above the mobile viewport (`382×812` frame on desktop; pinned full-screen viewport on mobile) so judges can switch personas and run Scenario 1 (Normal) & Scenario 2 (Stress) tests without logging in:

* **Role Switcher (`View as:`):**
  * `1. Donor (Nimal)` — *Nugegoda Rice & Curry House* (4-step guided photo/voice capture, live packets tracker, and kitchen arrival receipts)
  * `2. Volunteer (Tharindu)` — *Scooter Rider, Moratuwa* (Volunteer Home, scooter-filtered rescues feed, 10-min penalty-free pickup brief, 3-step QR/PIN handoff, and My Impact dashboard)
  * `3. Kitchen (Fathima)` — *Dehiwala Community Meal Centre* (zero-app SMS/WhatsApp simulator; automatically updates to *Ratmalana Elders' Kitchen* if a late pickup triggers a safety re-route)
* **Live Journey Tracker:** Displays real-time progress across `Post → Pick Up → Verify → Confirm`.
* **Step-by-Step Guide (`Guide: ON/OFF`):** Displays a trilingual contextual coach card at the top of each screen for first-time testers without hiding any core Round 2 features.
* **Scenario 2 Stress Controls (`Stress:`):**
  * **Offline:** Drops simulated signal to test offline caching, persistent offline banner (`Sync Now`), and 4-digit Backup PIN (`4821`) handoff.
  * **Shorten -30m:** Trims 30 minutes off the Donor Freshness Window (AI can only shorten, never extend; reaching `0m` blocks publishing).
  * **+30m Clock:** Fast-forwards the shared corridor clock to trigger automatic expiry (`<20m` cutoff) or automatic fallback re-routing to *Ratmalana Elders' Kitchen* (`0.9 km` nearer).
* **Reset:** Clears `localStorage` back to the initial corridor state.
* **Language Switcher:** Tap the **Settings** gear icon inside the phone header to switch live between **English (`EN`)**, **Sinhala (`සිංහල`)**, and **Tamil (`தமிழ்`)**.

---

## Tech Stack & Third-Party Disclosures

* **Framework & Build:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`)
* **Icons & QR:** `lucide-react` (ISC), `qrcode.react` (ISC)
* **Typography (Google Fonts):** `Nunito`, `Nunito Sans`, `Noto Sans Sinhala`, `Noto Sans Tamil`
* **State & Persistence:** Single React Context (`AyuStore.tsx`) synced to browser `localStorage`
* **Hosting:** Cloudflare Pages (`https://ayu-prototype.pages.dev/`)

---

## Project Structure

```text
ayu-prototype/
├── index.html                      # Nunito, Nunito Sans, Noto Sans Sinhala & Tamil fonts
├── vite.config.ts                  # React + Tailwind CSS v4 Vite plugin
└── src/
    ├── App.tsx                     # Responsive shell combining EvaluatorBar & PhoneFrame
    ├── index.css                   # High-contrast outdoor green & white design tokens
    ├── context/
    │   └── AyuStore.tsx            # Shared state + localStorage sync + Stress Simulator
    ├── data/
    │   ├── corridorData.ts         # 100% synthetic Moratuwa–Nugegoda corridor data
    │   └── i18n.ts                 # Full EN / සිං / தமி copy dictionary
    ├── engine/
    │   └── aiRules.ts              # Deterministic Freshness Window, Ranking & Re-routing
    ├── components/
    │   ├── EvaluatorBar.tsx        # External Role Switcher, Journey Progress & Stress Controls
    │   ├── Illustrations.tsx       # Custom botanical SVG illustrations & AYU logo mark
    │   ├── OfflineBanner.tsx       # Persistent offline queue banner & Sync Now button
    │   ├── PhoneFrame.tsx          # 382×812 desktop frame / pinned mobile nav shell + Settings
    │   ├── StepGuideCard.tsx       # Trilingual step-by-step guided coach card
    │   └── StepProgress.tsx        # Guided wizard progress bar
    └── screens/
        ├── Screen0VolunteerHome.tsx    # Volunteer home dashboard & quick start
        ├── Screen1DonorPost.tsx        # Donor Home, 4-step Quick Post, Packets & Receipts
        ├── Screen2WindowFeed.tsx       # Scooter-filtered ranked rescues feed
        ├── Screen3SoftClaim.tsx        # 10-min hold brief, unlocked door/call & Community Goal
        ├── Screen4TrustHandoff.tsx     # 3-step tray photo, condition check & offline QR/PIN
        ├── Screen5KitchenSms.tsx       # Zero-app Partner Kitchen SMS/WhatsApp simulator
        └── Screen6ImpactLedger.tsx     # Weekly Streak, Private Score & Verified Meals Shared
```

---

## Local Development & Deployment

```powershell
cd ayu-prototype
npm install
npm run dev
```

Verify linting and strict TypeScript build:

```powershell
npm run lint
npm run build
```

**Cloudflare Pages Settings:**
* **Root directory:** `ayu-prototype`
* **Build command:** `npm run build`
* **Output directory:** `dist`
* **Production branch:** `main`
