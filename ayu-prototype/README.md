# AYU — The Freshness Window Food Rescue Network

Interactive **NEXUS 2026 Round 2** prototype by **Team SANDbox**.  
AYU is a zero-login, trilingual (`EN / සිං / தமி`) mobile web application designed for bright outdoor daylight use on 5-inch Android phones (rendered inside a crisp `360×800 px` frame on desktop and edge-to-edge full screen on mobile devices).

All data in this prototype is **100% synthetic** and scoped to the **Moratuwa–Nugegoda corridor**.

---

## Using the Evaluator Demo Bar (No Login Required)

An external **Evaluator Demo Bar** sits above the phone frame so judges and usability testers can explore the full end-to-end flow without creating accounts:

* **Role Switcher:**
  * `1. Donor (Nimal)` — *Nugegoda Rice & Curry House* (`Screen 1`)
  * `2. Volunteer (Tharindu)` — *Scooter Rider, Moratuwa* (`Screens 2, 3, 4, 6`)
  * `3. Kitchen (Fathima)` — *Dehiwala Community Meal Centre* (`Screen 5` zero-app SMS/WhatsApp simulator)
* **Direct Screen Stepper (`S1`–`S6`):** Jump directly to any screen in the connected 6-screen workflow.
* **Stress Test Controls:**
  * **Drop Signal (Offline Mode):** Simulates lost mobile connectivity; enables local queue caching and 4-digit backup PIN (`4821`) handoff on Screen 4 with a persistent `Sync Now` banner.
  * **Flag Unsafe / Shorten Window:** Applies a conservative `-30m` AI-1 safety trim on Screen 1 (AI can only shorten, never extend a window; hitting `0m` blocks publishing).
  * **Fast-Forward Clock (+30m):** Advances the corridor clock to test automatic expiry (`<20m` cutoff) and automatic fallback re-routing to *Ratmalana Elders' Kitchen* (`0.9 km` nearer).
* **Reset Demo:** Clears `localStorage` and restores the initial corridor state.

---

## Connected 6-Screen Flow

1. **Screen 1 · Guided 1-Tap Capture (Donor):** AI-4 simulated photo/5s voice presets, mandatory donor-ticked Halal & allergen checkboxes (never pre-ticked by AI), live AI-1 Freshness Window bar, and `Publish Window`.
2. **Screen 2 · Ranked Window Feed (Volunteer):** M-2 Neighbourhood Mission progress bar (`240 / 300 meals`), top 3 AI-2 scooter-filtered matches (`≤12 kg`, `≥20m` left) with plain rationale and fuel/time estimates.
3. **Screen 3 · Soft-Claim & Pickup Brief (Volunteer):** Live `10:00` penalty-free hold timer (`Release Free`), unlocked pickup door/contact, donor's 4 food-handling checks, and fallback re-route alerts.
4. **Screen 4 · Trust-Chain QR Handoff (Donor & Volunteer):** 15s tray photo capture, 2-tap condition checks (`Trays Sealed?` / `Safe Temp?`), scannable QR code + offline-capable 4-digit backup PIN (`4821`).
5. **Screen 5 · Partner Kitchen SMS / WhatsApp Kit (Fathima):** Standard SMS/WhatsApp thread (zero app install required) with 4:00 pm AI-3 estimated forecast + voice note, 7:15 pm confirmed dispatch, and interactive `YES 22` confirmation.
6. **Screen 6 · Impact Ledger & Reliability Dashboard (Tharindu):** M-1 Weekly Streak (`1 Rest Week Available`), M-3 padlocked Private Reliability Score, and M-4 Dignity-Safe Impact Ledger (zero recipient photos, opt-in text-only kitchen note).

---

## Project Structure

```text
ayu-prototype/
├── index.html                  # Inter, Noto Sans Sinhala & Noto Sans Tamil fonts
├── vite.config.ts              # React + Tailwind CSS v4 Vite plugin
└── src/
    ├── App.tsx                 # Shell combining EvaluatorBar, PhoneFrame & 6 screens
    ├── index.css               # Outdoor high-contrast WCAG AA/AAA design tokens
    ├── context/
    │   └── AyuStore.tsx        # Shared React Context + localStorage sync + Stress Simulator
    ├── data/
    │   ├── corridorData.ts     # 100% synthetic Moratuwa–Nugegoda corridor data
    │   └── i18n.ts             # EN / සිං / தமி copy dictionary
    ├── engine/
    │   └── aiRules.ts          # Deterministic AI-1 Freshness, AI-2 Ranking & Re-routing
    ├── components/
    │   ├── EvaluatorBar.tsx    # External Role Switcher, Stress Controls & Reset Demo
    │   ├── PhoneFrame.tsx      # 360×800 desktop frame / full-screen mobile container
    │   └── OfflineBanner.tsx   # Persistent offline queue indicator & Sync Now CTA
    └── screens/
        ├── Screen1DonorPost.tsx
        ├── Screen2WindowFeed.tsx
        ├── Screen3SoftClaim.tsx
        ├── Screen4TrustHandoff.tsx
        ├── Screen5KitchenSms.tsx
        └── Screen6ImpactLedger.tsx
```

---

## Local Development

```powershell
cd ayu-prototype
npm install
npm run dev
```

Verify linting and strict TypeScript production build before pushing:

```powershell
npm run lint
npm run build
```

---

## Deployment (Cloudflare Pages)

Connect the repository in **Cloudflare Pages** with:

* **Root directory:** `ayu-prototype`
* **Build command:** `npm run build`
* **Output directory:** `dist`
* **Production branch:** `main`
