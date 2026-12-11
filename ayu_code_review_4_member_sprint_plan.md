# AYU — Code Review & 4-Member Round 2 Sprint Plan (Team SANDbox)

**Competition:** NEXUS 2026 UI/UX Design Competition — Round 2  
**Deadline:** Monday, 14 December 2026 at 11:59 PM  
**Repository:** `ayu-prototype` (React 19 + TypeScript + Vite + Tailwind CSS v4)

---

## 1. Repository Code Review (`ayu-prototype`)

Overall, the codebase is **remarkably complete for Stage 3**—all 6 screens, the shared `AyuStore` + `localStorage` state, the `EvaluatorBar` stress simulator, QR/PIN handoff, and trilingual `EN / සිං / தமி` switching are already wired end to end with **100% synthetic corridor data**.

Before usability testing (Stage 5) and public deployment (Stage 4), fix the **6 targeted code and UX issues** found during the review:

### High-Priority Fixes (Before Usability Testing)

1. **AI-4 Safety Guardrail Bug (`src/data/corridorData.ts` & `src/context/AyuStore.tsx`):**
   * **Issue:** In `NIMAL_DEFAULT_DRAFT`, `halalCertified` and `allergensConfirmed` both default to `true`. Our Round 1 & Round 2 proposals explicitly state that **AI never pre-ticks or guesses allergens/halal status**—the donor must manually tick them (`false` / `Unknown` default) to prevent food-safety harm.
   * **Fix:** Set `halalCertified: false` and `allergensConfirmed: false` in `createInitialDraft()` inside `src/context/AyuStore.tsx` so donors must actively tap both checkboxes before `Publish Window` unlocks.
2. **Screen 5 SMS Thread Shows Primary Hub Only Even When Re-Routed (`src/screens/Screen5KitchenSms.tsx`):**
   * **Issue:** When the Evaluator Bar's `Fast-Forward Clock (+30m)` triggers an urgent auto re-route to *Ratmalana Elders' Kitchen* (`selectActiveRecipientHub`), the SMS message text updates in `AyuStore.tsx`, **but** the Screen 5 header and Screen 6 sign-off still hardcode `PRIMARY_HUB` (*Fathima · Dehiwala Community Meal Centre*).
   * **Fix:** Derive the active hub dynamically in `Screen5KitchenSms.tsx` and `Screen6ImpactLedger.tsx` using `selectActiveRecipientHub(remainingMinutes)` so the SMS header updates to *Sunil · Ratmalana Elders' Kitchen* during late-pickup stress tests.
3. **Hardcoded `40 mins` Volunteer Time on Screen 6 (`src/screens/Screen6ImpactLedger.tsx`):**
   * **Issue:** Line 171 hardcodes `40 mins` regardless of how many rescues Tharindu completes (`state.volunteer.verifiedHoursThisMonth` increments in `AyuStore.tsx`, while the card stat stays static).
   * **Fix:** Display `{Math.round(state.volunteer.verifiedHoursThisMonth * 60)} mins` (or `40 mins (this trip)` + running total badge) so completing a second rescue visibly updates the card.

### Medium-Priority Polish & Cleanup

4. **Incomplete Trilingual Coverage in Screen Headers & Body Labels (`src/data/i18n.ts` & Screens 1–6):**
   * **Issue:** Main CTAs and section titles translate cleanly across `EN / සිං / தமி`, but helper banners (e.g., *"Switch to Tharindu's Volunteer Feed"*, *"Tip: Post Nimal's 9.2 kg surplus..."*, *"1-Tap Reply: YES 22"*) remain English-only when toggled to Sinhala or Tamil.
   * **Fix:** Move those banner/button strings into `I18N` in `src/data/i18n.ts` so Sinhala-first usability testers experience full language consistency.
5. **Unused Vite Starter Boilerplate (`src/App.css` & `src/assets/`):**
   * **Issue:** `src/App.css`, `src/assets/hero.png`, `src/assets/react.svg`, and `src/assets/vite.svg` are unused template files left over from `npm create vite`.
   * **Fix:** Delete those unused starter files to keep the repository clean for judges and ensure `README.md` accurately reflects the project structure.
6. **Verify `npm run build` & `npm run lint` Before Deployment:**
   * **Issue:** `tsconfig.app.json` has `"noUnusedLocals": true` and `"noUnusedParameters": true`, and `package.json` runs `tsc -b && vite build`.
   * **Fix:** Run `npm run lint` and `npm run build` locally before pushing to Cloudflare Pages so TypeScript strict checks never fail in CI.

---

## 2. Rebalanced 4-Member Task Division (Dec 10 – Dec 14)

To reduce the workload on **Sanjaya G.Y.S (`240594L`)**, ownership of **`src/engine/aiRules.ts` (AI-1, AI-2, Re-Routing Logic & AI Disclosures)** is transferred to **N.S. Nanayakkara (`240449A`)**.

| Member | Updated Ownership & Modules | Stage 4: Fixes, i18n & Deploy *(Thu–Fri, Dec 10–11)* | Stage 5: Usability Testing *(Sat, Dec 12)* | Stage 6: Video, Report & Submit *(Sun–Mon, Dec 13–14)* |
| :--- | :--- | :--- | :--- | :--- |
| **1. Sanjaya G.Y.S** (`240594L`) | **App Shell, State Sync & Hosting** (`AyuStore.tsx`, `EvaluatorBar.tsx`, `PhoneFrame.tsx`, Cloudflare Pages) | • Set `halalCertified` & `allergensConfirmed` to `false` by default in `AyuStore.tsx`.<br>• Remove unused Vite starter files (`App.css`, `src/assets/*`).<br>• Deploy live public no-login URL on **Cloudflare Pages** & update `README.md`. | • Patch any state/persistence or mobile viewport bugs reported by testers and redeploy live build. | • Paste live URL & evaluator instructions into **Section 04** of the Technical Report.<br>• Verify shared Drive folder permissions (*"Anyone with the link can view"*). |
| **2. N.S. Nanayakkara** (`240449A`) | **AI Engine (`aiRules.ts`), Volunteer Screens (`S2`, `S3`) & Usability Testing Lead** | • Own `src/engine/aiRules.ts`: refine `AI-1` freshness heuristics, `AI-2` scooter ranking rationale, and `selectActiveRecipientHub` re-routing.<br>• Update `Screen5` & `Screen6` headers to reflect the active/re-routed hub dynamically. | • **Facilitate Scenario 1 (Normal) & Scenario 2 (Stress/Exception) usability tests** with 3–5 real participants on mobile phones.<br>• Record completion status, exact times (seconds), errors, and quotes. | • Fill **Section 03 (AI/Rules calibration)** and **Section 04 (Usability Test Tables & Changes Made)** in the Google Doc.<br>• Defend AI rules & test findings in Q&A. |
| **3. Thilakarathna D.D.D** (`240663A`) | **Donor Flow (`S1`), Trilingual Localisation (`i18n.ts`) & Visual Design System** | • Complete `EN / සිං / தமி` translations in `src/data/i18n.ts` for all remaining banners, alerts, and quick-reply chips.<br>• Verify 48×48 dp touch targets and outdoor contrast on a real 5-inch Android screen. | • Implement UI/copy fixes requested after usability testing (especially Sinhala-first clarity on Screen 1 & Screen 2). | • Finalize **Section 02 (Design System)** and **Section 06 (Fonts/Icons/Libraries disclosures)** in the Technical Report. |
| **4. Amanda A.V.H.** (`240029L`) | **Trust-Chain (`S4`), Kitchen Hub (`S5`), Impact Ledger (`S6`) & Demo Video Lead** | • Update `Screen6ImpactLedger.tsx` so verified volunteer time reflects live state (`verifiedHoursThisMonth`).<br>• Run end-to-end **Stress QA** (`Drop Signal / Offline`, `Flag Unsafe`, `Fast-Forward Clock +30m`, `Reset Demo`). | • Co-facilitate **Scenario 2 (Stress/Exception)** testing (offline QR/PIN handoff + shortened unsafe window) and log edge-case friction. | • Record & edit the **≤5-minute voiceover Demo Video** (problem → solution → live end-to-end walkthrough → usability test results → limitations).<br>• Trim Technical Report to **≤5 pages** (excl. References) and export final PDF. |

---

## 3. Shared Git Workflow & Pre-Submission Checklist

### Simple Branch Workflow (Zero Merge Conflicts)
* `main` — Always deployable; connected directly to Cloudflare Pages.
* `feat/ai-and-volunteer` (**N.S. Nanayakkara**) — `src/engine/aiRules.ts`, `Screen2WindowFeed.tsx`, `Screen3SoftClaim.tsx`
* `feat/donor-and-i18n` (**Thilakarathna D.D.D**) — `src/data/i18n.ts`, `Screen1DonorPost.tsx`
* `feat/handoff-kitchen-ledger` (**Amanda A.V.H.**) — `Screen4TrustHandoff.tsx`, `Screen5KitchenSms.tsx`, `Screen6ImpactLedger.tsx`
* `fix/store-and-deploy` (**Sanjaya G.Y.S**) — `AyuStore.tsx`, `EvaluatorBar.tsx`, cleanup & Cloudflare config

### Final Round 2 Submission Folder Checklist (Due Dec 14, 11:59 PM)
- [ ] **01 Technical Report PDF:** Max **5 pages** (excluding References), all `[UPDATE IN STAGE X]` markers replaced, zero real personal data.
- [ ] **02 Working Prototype Link + `README`:** Public `*.pages.dev` link opens in an incognito browser with **no login required**, plus a short `README` explaining the Evaluator Demo Bar.
- [ ] **03 Demo Video (`.mp4`):** Max **5 minutes**, screen recording with clear voiceover covering live end-to-end walkthrough + usability test results + honest limitations.
- [ ] **Google Drive Permissions:** Parent submission folder set to **"Anyone with the link can view"** before submitting the folder link on the NEXUS portal.