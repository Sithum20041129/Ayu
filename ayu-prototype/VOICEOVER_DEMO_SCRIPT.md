# AYU — Full Voiceover Demo Script (Donor → Volunteer → Kitchen)

> **Project:** AYU — *The Freshness Window Food Rescue Network* (Project NEXUS 2026 · Team SANDbox)  
> **Target Runtime:** ~4.5 – 5.5 minutes (paced for live narration or recorded screen-capture)  
> **Flow Order:** **1. Simulator & Setup** → **2. Donor (Nimal)** → **3. Volunteer (Tharindu)** → **4. Partner Kitchen (Fathima)** → **5. Safety & Offline Stress Test**

---

## 0. Opening & Simulator Shell (0:00 – 0:30)

### What's on Screen
- **AYU Phone Simulator Bar** (top black bar): `NEXUS 2026` badge, live journey tracker (`Post → Pick Up → Verify → Confirm`), `Guide: ON/OFF`, `Reset`, Role Switcher (`1. Donor`, `2. Volunteer`, `3. Kitchen`), and Stress Controls (`Offline`, `Shorten -30m`, `+30m Clock`).
- **Mobile Viewport (`382×812`)**: 5-inch Android-class frame, live corridor clock, signal/battery status, AYU header, and **Settings** button (gear icon).

### Voiceover
> "In Colombo, 110 tonnes of edible restaurant food are thrown away every day—not because people don't care, but because nobody can promise it will still be safe by the time it reaches a plate.  
>  
> This is **AYU**, an AI-assisted food rescue network built around one core object: **the Freshness Window**—a live countdown of how much safe, edible time a specific tray of food has left.  
>  
> Up top is our zero-login **AYU Phone Simulator** bar, where we can switch between our three real-world personas—Nimal the Donor, Tharindu the Volunteer, and Fathima at the Partner Kitchen—while tracking the end-to-end journey live. Notice the clean, high-contrast interface designed for a 5-inch Android phone held one-handed outdoors. Tapping the **Settings** icon in the top-right also lets any user switch instantly between **English, Sinhala, and Tamil**."

*(Action: Briefly open Settings to show the EN / සිංහල / தமிழ் language switcher, then close it. Ensure role is set to **1. Donor (Nimal)**.)*

---

## 1. DONOR FLOW — Nimal (Rice & Curry Restaurant, Nugegoda) (0:30 – 2:10)

### 1A. Donor Home Tab (`Home`)
**What's on Screen:** Greeting for Nimal, **AI-3 Surplus Reminder** (*"Tuesdays usually leave 8–10 kg"*), active window summary, and primary CTA to share surplus.

**Voiceover:**
> "We start with **Nimal**, who runs a 40-seat rice and curry restaurant in Nugegoda. At closing time, he has leftover trays—but long forms and late pickups in the past made him stop donating.  
>  
> On his **Home** tab, AYU gives him a gentle **AI-3** reminder based on his Tuesday closing pattern—never an automatic listing, always his choice. Let's tap **Share Food** (or the **Share** tab) to post a batch in under 45 seconds."

---

### 1B. Donor Share / Post Tab (`Share`) — 4-Step Guided Capture
*(Action: Walk through Steps 1 to 4.)*

#### Step 1 · Photo & 5-Second Voice Note (**AI-4**)
**What's on Screen:** Camera preview / photo capture button, **5-second voice note** button (Sinhala/Tamil/English speech-to-text), and quick-fill presets.

**Voiceover:**
> "In **Step 1**, Nimal doesn't have to type a form. He can snap a quick tray photo or hold the **5-second voice button**—even in Sinhala or Tamil—saying *'Samba rice, dhal, chicken curry, about three trays.'* **AI-4** detects the dish and pre-fills the listing."

#### Step 2 · Dish Details, Cooked Time & Storage
**What's on Screen:** Food category (`Cooked Rice & Curry`, `Dairy / Sambol`, `Dry / Bakery`), tray count (`3 trays · ~9 kg · ~20 meals`), deterministic 30-minute **Cooked Since** intervals, and **Storage** (`Hot`, `Chilled`, `Ambient`).

**Voiceover:**
> "In **Step 2**, Nimal confirms the food type, tray count—since he counts in trays, not kilograms—when it was cooked, and how it's stored. AYU converts trays into weight and meal counts automatically."

#### Step 3 · Mandatory Halal & Allergen Check (**AI-4 Safety Guardrail**)
**What's on Screen:** Halal status toggle (`Halal` / `Non-Halal`) and Allergen checkboxes (defaulting safely to `Unknown`).

**Voiceover:**
> "In **Step 3**, we enforce a strict safety rule: **AI never guesses allergens or Halal status**. Nimal must explicitly confirm them himself, with *Unknown* as the safe default."

#### Step 4 · Freshness Window & Manual Override (**AI-1**)
**What's on Screen:** Live **Freshness Window** card showing remaining safe time (e.g., `2h 30m safe`), percentage bar, rule breakdown (`240m base × 1.00× storage`), and **Adjust safe pickup window** controls (`-15m` / `+15m` stepper, 15m–480m slider, `1h–6h` presets, and `Reset to AI`), plus the **Publish Window** button.

**Voiceover:**
> "In **Step 4**, **AI-1** calculates the **Freshness Window** from the dish, cooking time, and storage—explaining the exact rule in one line. If Nimal knows a batch needs a tighter or custom cutoff, he can manually adjust the **safe pickup window** using the `-15m` / `+15m` stepper, slider, or quick presets—or reset to the AI estimate anytime. Let's tap **Publish Window**."

---

### 1C. Donor Track Tab (`Packets`)
**What's on Screen:** Live batch card with `Window Live` pill, countdown bar, expandable **Safe pickup window** `-15m`/`+15m` adjuster, pickup gate, **Backup PIN**, and expandable **QR Code**.

**Voiceover:**
> "Once published, Nimal lands on his **Packets** tab. He sees his live countdown, can still fine-tune the pickup window if needed, and has a **4-digit Backup PIN** and **QR code** ready for the volunteer's arrival."

### 1D. Donor Receipts Tab (`Receipts`)
**What's on Screen:** Read-only mirror of partner kitchen SMS confirmations.

**Voiceover:**
> "And on the **Receipts** tab, Nimal will receive verified confirmation once the partner kitchen receives the food—giving him proof of safe delivery so he keeps donating."

---

## 2. VOLUNTEER FLOW — Tharindu (Scooter Rider, Moratuwa) (2:10 – 3:55)

*(Action: Switch to **2. Volunteer (Tharindu)** in the simulator bar.)*

### 2A. Volunteer Home Tab (`Home` — Screen 0)
**What's on Screen:** Greeting for Tharindu, **Ranked Rescues Near Me** summary card, **Neighbourhood Mission (M-2)** progress banner (`Nugegoda & Moratuwa`), and streak/impact snapshot.

**Voiceover:**
> "Now let's switch to **Tharindu**, a final-year engineering student in Moratuwa with 45 free minutes and a scooter. Today, WhatsApp groups force him to commit blind.  
>  
> On his **Home** tab, AYU shows nearby rescues that fit his scooter and schedule, alongside the collective **Neighbourhood Mission** for Nugegoda and Moratuwa. Let's tap into **Rescues**."

---

### 2B. Volunteer Rescues Tab (`Rescues` — Screen 2: Ranked Window Feed)
**What's on Screen:** **Neighbourhood Mission (M-2)** banner (`240 / 300 in-window meals this week`), Cold-Bag filter toggle, and **AI-2 Ranked Window Cards** showing countdown timer, weight, distance, round-trip time, fuel estimate (LKR), Cold-Bag badge, 1-line AI match reason, and **Soft-Claim (10m Hold)** button.

**Voiceover:**
> "Here on the **Ranked Window Feed**, **AI-2** scores rescues by urgency and distance, filtering out anything too heavy for a scooter or with less than 20 minutes left.  
>  
> Each card tells Tharindu everything in three seconds: weight, distance, round-trip time, estimated fuel cost, a live countdown, and a one-line explanation of *why* it matches him. Notice there's no exact street address yet—for **location privacy**, donors appear only as an area until a claim is made. Let's tap **Soft-Claim** on Nimal's batch."

---

### 2C. Volunteer Active Tab — Soft Claim & Pickup Brief (Screen 3)
**What's on Screen:** Top **10-minute Soft Claim Hold** timer (`Held for 09:59`) with **Release Free** button, **Unlocked Pickup Details** (back kitchen door, Nimal's phone, tray count), **Insulated Cold-Bag reminder**, **Donor's 4 Handling Answers**, and **Arrived at Pickup** CTA.

**Voiceover:**
> "Tharindu isn't locked in blind. A **10-minute Soft Claim** holds the batch while unlocking the exact pickup gate and Nimal's contact—and if something comes up, **Release Free** returns it to the pool with zero penalty.  
>  
> He sees the cold-bag reminder and all four food-handling answers Nimal already confirmed, so he never has to improvise a smell or taste test. Let's tap **Arrived at Pickup**."

---

### 2D. Volunteer Active Tab — Trust-Chain QR Handoff (Screen 4)
**What's on Screen:** 3-step handoff wizard:
1. **Step 1:** 15-second guided tray photo capture.
2. **Step 2:** 2-tap condition check (`Sealed? Yes/No`, `Temp? Warm / Chilled / Ambient`).
3. **Step 3:** **QR Code / 4-digit Backup PIN** scan & **Confirm Handoff**.
- Post-handoff: Route summary to Fathima's kitchen + waiting notice for Kitchen SMS confirmation + **View My Impact Ledger** button (note: Tharindu cannot open Fathima's Kitchen SMS dashboard from his app).

**Voiceover:**
> "At the restaurant door, **Screen 4** creates our **Trust Chain**. In three quick taps, Tharindu snaps a 15-second tray photo, verifies the seal and temperature, and scans Nimal's **QR code**—or enters the **4-digit Backup PIN**—to timestamp the transfer of responsibility.  
>  
> Even if he's in a basement kitchen with zero signal, AYU saves the handoff locally and syncs automatically once signal returns. Now the food is on his scooter, and his app shows a clean waiting state while Fathima's kitchen confirms arrival."

---

### 2E. Volunteer Impact Tab (`Impact` — Screen 6: Impact Ledger & Reliability)
**What's on Screen:** **Weekly Rescue Streak (M-1)** with **`1 Rest Week Available`** toggle, **Private Reliability Score (M-3)** (`94 / 100` with lock icon), and **Dignity-Safe Impact Card (M-4)** (confirmed meals, kg rescued, verified hours, minutes to spare, and opt-in kitchen story with **no recipient photos**).

**Voiceover:**
> "Finally, on Tharindu's **Impact** tab, gamification is built for reliability—not rushing.  
>  
> His **Weekly Rescue Streak** includes a **Rest Week** toggle so exam weeks don't erase a month of progress. His **Reliability Score** is private—locked to him alone—rewarding on-time, in-window rescues with early access to cold-bag routes. And his **Impact Card** shows verified meals and minutes to spare, with dignity-safe kitchen notes and **zero photos of recipients**."

---

## 3. KITCHEN FLOW — Fathima (Community Kitchen, Slave Island) (3:55 – 4:45)

*(Action: Switch to **3. Kitchen (Fathima)** in the simulator bar.)*

### 3A. Kitchen Home Tab (`Home`)
**What's on Screen:** Overview of today's confirmed/incoming meals, 4:00 PM AI-3 forecast summary, and CTA to open the **SMS Thread**.

**Voiceover:**
> "Now let's switch to **Fathima**, who runs a community kitchen in Slave Island on a shared Android phone with weak indoor signal. She doesn't have to install a new app—in the real world, this runs over standard **SMS or WhatsApp**."

---

### 3B. Kitchen SMS Thread (`SMS Thread` — Screen 5: Partner Kitchen Kit)
**What's on Screen:**
- **4:00 PM AI-3 Forecast** message (*"Est. ~25 meals likely tonight, Halal rice & curry"*) with an **18-second playable Voice Summary**.
- **Live Confirmed Dispatch Alert** with exact dish, weight, Halal/allergen details, and Tharindu's ETA.
- **One-Tap / One-Word Confirmation (`YES 22`)** input & quick-reply button (plus optional privacy-safe thank-you note).

**Voiceover:**
> "In her **SMS Thread**, Fathima first gets a **4:00 PM AI-3 Forecast**—with a playable voice summary—so she can buy and cook less rice before her 6:00 PM prep.  
>  
> When Tharindu picks up Nimal's batch, she gets a **Confirmed Dispatch** message with the exact dish, Halal status, and arrival time. Once the trays arrive, Fathima simply replies **`YES 22`**—one word and a meal count.  
>  
> That single reply marks the batch **Delivered**, unlocks **Neighbourhood Mission** credit, updates Tharindu's **Impact Ledger**, and sends Nimal a verified receipt—completing the loop with zero paperwork and zero recipient means-testing."

---

## 4. Closing & Live Stress Tests (Optional 0:30 Beat) (4:45 – 5:15)

*(Action: Point to the top simulator bar's `Offline`, `Shorten -30m`, and `+30m Clock` buttons.)*

**Voiceover:**
> "And in the simulator bar above, judges can stress-test every safety guardrail live: toggling **Offline Mode** to test local handoff queuing, clicking **Shorten -30m** to verify AI never extends a window, or fast-forwarding **`+30m Clock`** to watch AYU automatically reroute a tight delivery to the nearer *Ratmalana Elders' Kitchen*—or close a batch at 0 minutes so nothing unsafe ever reaches a plate.  
>  
> Because in food rescue, the missing link isn't goodwill. It's a trustworthy clock. Thank you."
