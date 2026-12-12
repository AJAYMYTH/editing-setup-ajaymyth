# OSSIES Validation Website & YouTube Video Production Guide

A complete reference and production playbook for creating a YouTube walkthrough video covering **what OSSIES is**, **why developers and maintainers need it**, **how to validate the product**, **how to submit feedback and post-quantum encrypted reviews**, **how to apply for the Version 1 Beta (early access)**, and **how to subscribe to the newsletter**.

---

## 1. Visual Brand & Color Instructions (YouTube Video)

Use a strict **Black & White** primary/secondary color system for all YouTube video intros, chapter cards, lower thirds, callout overlays, end screens, and thumbnails, paired with the official OSSIES logo from `brand-assets/`.

### Color Palette (from `brand.json`)

| Role | Hex | Usage in Video & Thumbnails |
| :--- | :--- | :--- |
| **Primary (Black / Ink)** | `#111111` (or `#000000` for pure-black slides) | Primary slide backgrounds, dark title cards, primary buttons, body text on white cards |
| **Secondary (White / Paper)** | `#FFFFFF` | Primary text on black backgrounds, light slide backgrounds, high-contrast callout boxes |
| **Neutral Accent (Muted Gray)** | `#666666` | Secondary captions, hairlines, step numbers, subtle borders (`1px`) |

> **Note on Live Website Colors:** The live site at `https://validation.ossies.in` (`src/styles/tokens.css`) uses an editorial cream (`#f7f3eb`) and burgundy (`#6d1d2b` / `#1e1315`) theme. Keep the live site recordings authentic, and frame all **video graphics, chapter bumpers, cursor badges, subtitles, and thumbnails** in **Black (`#111111` / `#000000`) & White (`#FFFFFF`)**.

### Typography

| Role | Font Family | Source in Repo |
| :--- | :--- | :--- |
| **Display / Headlines / CTAs** | `Bricolage Grotesque` | `@fontsource-variable/bricolage-grotesque` |
| **Body / UI Labels / Subtitles** | `Geist` | `@fontsource-variable/geist` |
| **Metrics / URLs / Timestamps** | `Geist Mono` | `@fontsource-variable/geist-mono` |

### Brand Logo Rules (`brand-assets/`)

- **Asset Folder:** `brand-assets/` (project root)
  - Place the black-on-transparent and white-on-transparent OSSIES logo files inside `brand-assets/` (e.g., `brand-assets/ossies-logo-black.svg` and `brand-assets/ossies-logo-white.svg`, plus PNG exports if needed by your video editor).
  - *Current repo check:* The `brand-assets/` directory does not exist yet inside `ossies-validation-web/`. Verified official SVG logo definitions currently live in `brand.json` (`assets.logo.svg`) and `src/components/OssiesLogo.jsx` (`variant="full"` and `variant="mark"`), and monochrome black/white SVG exports (`ossies-color-black.svg`, `ossies-color-white.svg`) exist in the sibling `ossies-org-files/.assets/` directory. Copy or paste your finalized logo files into `brand-assets/` before editing.
- **Logo Usage Rules (`brand.json`):**
  1. **Vector-first:** Prefer SVG exports for crisp scaling at 1080p / 4K.
  2. **Monochrome pairing:** Use the **white** logo (`#FFFFFF`) on **black** (`#111111` / `#000000`) backgrounds, and the **black** logo (`#111111`) on **white** (`#FFFFFF`) backgrounds.
  3. **No text inside the mark:** Never place extra labels or badges inside the 4-block geometric OSSIES mark.
  4. **Clear space:** Leave at least 20% padding around the full mark + wordmark in intros, watermarks, and thumbnails.

---

## 2. Website Details (`validation.ossies.in`)

### Platform Overview

- **Live URL:** `https://validation.ossies.in`
- **Tagline (`brand.json`):** *"Matches open-source projects with vetted contributors"*
- **Purpose:** Idea-validation and community feedback hub for **OSSIES** ahead of Version 1 (`v1.0` / Founding Pilot).
- **Tech Stack:** Astro 5 (`output: 'static'`), React 19, GSAP, `@lucasmarkes/hairline`, Cloudflare Pages, Supabase (`public.validation_feedback` and `public.reviews`), and `@noble/post-quantum` (`ML-KEM-768`).

### Site Navigation & Routes

| Route / Anchor | Purpose |
| :--- | :--- |
| `/` | Main validation landing page (Hero, Problem, Solution, Comparison, Feedback & Reviews, FAQ, Footer) |
| `/#problem` | The broken open-source matchmaking problem |
| `/#solution` | 4-part OSSIES solution showcase |
| `/#compare` | 4 USP pillars & competitor comparison table |
| `/#feedback` | Interactive Feedback & Reviews left-rail switcher |
| `/#faq` | 6-item exclusive FAQ accordion |
| `/review/` | Dedicated full-page Encrypted Honest Review form |
| `/legal/privacy/` | Privacy Policy & India DPDP Act compliance details |
| `/legal/terms/` | Terms of Service & GitHub repository ownership guarantee |

**Navigation Bar (`src/layouts/BaseLayout.astro` & `src/components/MobileCardNav.jsx`):**
- **Desktop:** Floating glass pill navbar with `OSSIES` logo, `Home`, `Problem`, `Solution`, `Feedback`, `FAQ`, and the GitHub Organization button (`https://github.com/ossies-org`).
- **Mobile (`<= 820px`):** `CardNav` drawer grouped into `Explore` (`Home`, `Problem`), `Architecture` (`Solution`, `Why OSSIES`), and `Validate` (`Feedback`, `FAQ`), plus a `Share feedback` CTA.

### Key Content on the Website

1. **Hero Section:**
   - Headline: *"Find active open-source projects and contributors"*
   - Subheadline: *"OSSIES is building a GitHub matching tool for maintainers and contributors. Explore role matching, repository health, and proof of work from merged pull requests."*
   - CTAs: **Share your feedback** (`#feedback`) and **See how it works** (`#solution`).
   - Visual: Interactive isometric `OfficialHairline` hub-and-spoke diagram.

2. **Problem Section (`#problem`):**
   - Headline: *"Open source has plenty of code, but broken matchmaking"*
   - Concrete scenario: A solo maintainer running a 300-star tool with 2 hours/week asks for a frontend contributor on X, gets **14 drive-by replies**, and **3 people claim issues and disappear**. Meanwhile, a student spends all Saturday reading a repo tagged `"good first issue"` that has been silent for **4 months**.
   - Three breakdown points:
     1. **What exists today (and where it breaks):** GitHub Explore sorts by stars (not who needs help now); X/Discord posts vanish in 24 hours; LinkedIn profiles and green square grids don't show who finishes real PRs.
     2. **The cost in time, energy, and momentum:** Maintainers lose **3+ hours/week** triaging low-context PRs and unanswered claims; contributors waste weekends on inactive repos.
     3. **The missing trust signal:** Stars are easy to inflate, so neither side can verify active maintenance or reliable builders.

3. **Solution Section (`#solution`):**
   - Headline: *"OSSIES, a community specialized for builders."*
   - Core rule: *"Reputation comes from merged pull requests, never popularity. Your code stays on GitHub, contributors join free, and maintainers reclaim hours of weekly triage with zero pay-to-rank boosts."*
   - Four capability cards:
     1. **Capped, structured Join Requests:** Role-specific note + PR history; maintainers set weekly caps; untouched requests auto-expire after **30 days** (contributors are limited to **10 open join requests**).
     2. **Skill-targeted matching & alerts:** Posting a **Frontend** role notifies only builders with Frontend skills—zero spam to unrelated developers.
     3. **Inspectable Health & Readiness:** Live commit cadence, contributing-guide readiness, and median maintainer reply time (e.g., `6h`) shown upfront before forking.
     4. **Ship on GitHub, earn verified proof:** Accepting a request connects people **without granting GitHub write access**. Merged PRs build your **OSSIES Score**, open-source resume, and verifiable README badges.

4. **Comparison & USP Section (`#compare`):**
   - Headline: *"Why OSSIES stands out"*
   - Four pillars: **Skill-only alerts**, **Capacity protection**, **Liveliness proof**, **Zero pay-to-rank**.
   - Comparison table (`OSSIES` vs. `GitHub Explore`, `X / Discord`, `LinkedIn`) across:
     - *Skill-matched alerts*
     - *Spam & ghosting control*
     - *Project liveliness signal*
     - *Reputation integrity* (**Merged PRs only; Sparks = 0% score**)

5. **FAQ Highlights (`#faq`):**
   - Does **not** replace GitHub Issues or PRs; GitHub stays the single source of truth.
   - Reads **only public repository metadata, open issues, and merged PR events** (zero private repo access).
   - **Sparks** surface promising projects in the feed but **never** affect a developer's OSSIES Score.
   - **100% free for contributors** to discover projects, request roles, and build their OSSIES Score & resume.
   - Every response on `validation.ossies.in` directly shapes the **Version 1 roadmap**, early-access onboarding, and role-matching filters.

6. **Official Channels & Legal (`BaseLayout.astro`):**
   - **Email:** `hello@ossies.in`
   - **GitHub:** `https://github.com/ossies-org` and `https://github.com/ossies-labs`
   - **X (Twitter):** `https://x.com/ossies_in`
   - **Instagram:** `https://www.instagram.com/ossies_in`
   - **Discord:** `https://discord.gg/RsdTwyChQ`
   - **Disclosure:** *"OSSIES is an independent project and is not affiliated with or endorsed by GitHub."*

---

## 3. Step-by-Step User Instructions (What to Demonstrate on Screen)

### A. How to Submit Validation Feedback (`/#feedback` → Feedback Tab)

1. Go to `https://validation.ossies.in` and click **Share your feedback** (or **Feedback** in the top navbar) to jump to `#feedback`.
2. Ensure the **Feedback** tab is selected on the left rail (desktop) or pill toggle (mobile).
3. **1. Who are you?** — Select one pill:
   - `Student`
   - `Indie Developer`
   - `Professional`
   - `Other` *(selecting `Other` smoothly expands a required custom role input; minimum 2 characters)*.
4. **2. How painful is finding active repos or reliable contributors today?** — Pick a severity rating:
   - `1 · Rare` | `2 · Mild` | `3 · Moderate` | `4 · Painful` | `5 · Blocker`
5. **3. If OSSIES launches and works well, would you pay for it?** — Open the dropdown and select one:
   - `Yes, I would pay $12/month as a maintainer`
   - `Yes, I would pay $2 to $5/month as a builder`
   - `I would use the free community tier only`
   - `No, this problem is not painful enough to pay for`
6. **4. Which part would you rely on most?** — Multi-select checkboxes:
   - `Skill-matched role alerts (no spam)`
   - `Live Health Score & reply-time proof`
   - `Other` *(checking `Other` opens a 500-character textarea; minimum 5 characters)*.
7. **5. What would stop you from paying for or using OSSIES?** — Required open critique textarea (minimum 8 characters).
8. **Email for early-access invite (optional)** — Enter your email (`you@domain.com`) to receive the Version 1 early-access invite directly.
9. **Mandatory Confirmation Checkbox** — Check *"I confirm my submission is honest and agree to the Privacy Policy and Terms & Conditions."* (Starts unchecked by default; attempting to submit without it triggers a horizontal micro-shake and inline error alert).
10. Click **Send feedback** → Saves to Supabase (`public.validation_feedback`) and displays the confirmation card (`Feedback received — Thank you for shaping OSSIES.`), confirming your email if provided.

### B. How to Submit an Honest Review (`/#feedback` → Reviews Tab or `/review/`)

1. Either switch to the **Reviews** tab inside `#feedback` on the homepage, or visit `https://validation.ossies.in/review/` directly (also linked in the footer as **Share a review**).
2. Fill out all fields:
   - **1. Full name** (required, max 80 characters).
   - **2. Email address** (required, max 120 characters; encrypted end-to-end and never shown publicly).
   - **3. Role / title or company (optional)** (max 100 characters; shown if your testimonial is featured on the official landing page).
   - **4. Your honest review** (required, **20 to 1,000 characters** with a live character counter).
3. Check the **Mandatory Confirmation Checkbox** (`Privacy Policy` & `Terms & Conditions`).
4. Click **Submit honest review**:
   - The button changes to **Encrypting & submitting...** while your browser encrypts the review payload locally using **hybrid post-quantum `ML-KEM-768` + `AES-256-GCM`** (`src/lib/reviewCrypto.js`) before storing it in Supabase (`public.reviews`).
   - A personalized confirmation card appears (`Review received — Thank you, <FirstName>.`) confirming that your **Version 1 invite is reserved** for your email and kept strictly private.

### C. How to Apply for the Beta Version (Version 1 Early Access)

OSSIES is currently validating ahead of **Version 1 (`v1.0` / Founding Pilot)**. Viewers can reserve Beta / Version 1 early access through three paths on `validation.ossies.in`:

1. **Via the Feedback Form (Recommended):** Complete the validation survey at `/#feedback` and enter your email in **"Email for early-access invite (optional)"**. Your email and product input are saved directly to `public.validation_feedback` in Supabase.
2. **Via the Honest Review Form:** Submit a review at `/#feedback` (**Reviews** tab) or `/review/`. Your required email is end-to-end encrypted (`ML-KEM-768` + `AES-256-GCM`), saved to `public.reviews` in Supabase, and reserves your Version 1 invite.
3. **Via the Footer Updates Bar:** Enter your email in the footer **Subscribe & Updates** field (see Section 3D below).

> **Important Technical Note for Maintainers (Verified in Codebase):**
> In `src/layouts/BaseLayout.astro`, `#footer-subscribe-form` currently validates the email format in the browser and renders the confirmation message (*"Subscribed `<email>` for OSSIES Version 1 early access."*) **client-side only** without sending a `POST` request to Supabase—whereas `ValidationFeedbackForm.jsx` and `ReviewsSection.jsx` persist emails directly to Supabase (`public.validation_feedback` and `public.reviews`).
> **Action before publishing the video (if needed):** Either wire `#footer-subscribe-form` to a Supabase `newsletter_subscribers` table/API endpoint, or instruct viewers in the video to drop their email in the **Feedback** or **Reviews** form to guarantee their beta invite is saved in the database.

### D. How to Subscribe to the Newsletter & Updates

1. Scroll to the bottom footer on any page (`/` or `/review/`).
2. Locate **Subscribe & Updates** (*"Get Version 1 early-access invites, release notes, and open-source highlights delivered straight to your inbox."*).
3. Type a valid email address into **Enter Your Email**.
4. Click the **Subscribe** button:
   - The button pulses, swaps the arrow icon for a checkmark, and changes label to **Subscribed** for `1.8s`, displaying *"Subscribed `<email>` for OSSIES Version 1 early access."*
5. **Privacy & Unsubscribe:** Under India's DPDP Act rules documented on `/legal/privacy/`, emails are never sold or shared with third parties, and users can unsubscribe or request deletion/export anytime by emailing `hello@ossies.in`.

---

## 4. YouTube Video Production Blueprint (Faceless, Black & White, AI Voice + SFX)

- **Format:** `100% Faceless` motion-graphics + screen-walkthrough video (`1920x1080` or `3840x2160` 4K, `16:9` landscape, `30fps` or `60fps`). No camera or talking-head footage—visual authority comes from crisp typography, `brand-assets/` logo reveals, high-DPI UI captures, and clean cursor highlights.
- **Target Duration:** `3:30 – 4:15` minutes (tight, creator/developer-friendly pacing with zero dead air).
- **Professional Visual Polish:**
  - **Slide / Motion Cards:** Pure `#111111` (or `#000000`) background with `#FFFFFF` typography (`Bricolage Grotesque` headlines, `Geist` body, `Geist Mono` stats) and the **white logo** from `brand-assets/`. Alternate cleanly with `#FFFFFF` cards using `#111111` text and the **black logo** from `brand-assets/`.
  - **Motion Discipline:** Use smooth `expo.out` (`cubic-bezier(0.22, 1, 0.36, 1)`) 0.35s–0.55s entrances, `1px solid #666666` architectural hairline dividers, crisp `1.08x–1.15x` zoom-ins on form inputs, and 1.5s–2.5s settled holds on key copy. Avoid neon glows, bounce spam, or cluttered meme overlays.
  - **Screen Recordings:** Capture `https://validation.ossies.in` at `125%–150%` browser zoom in a clean borderless browser window placed inside a `#111111` or `#FFFFFF` studio frame with black/white lower-third step labels.

### AI-Generated Voiceover ("Generate the Voice by Itself")

- **Voice Style & Persona:** Calm, confident, articulate developer-founder / technical narrator (neutral accent, crisp consonants, natural conversational cadence—never overly hyped or robotic).
- **Recommended Workflow:**
  - Generate voiceover directly via TTS / AI voice generation (e.g., ElevenLabs, OpenAI TTS, Google/Gemini TTS, or a local TTS workflow) using clean paragraph chunks per chapter so timing locks cleanly to visual cuts.
  - **Speaking Pace:** `145–155 WPM` with `0.3s–0.5s` micro-pauses between sentences and `0.7s` pauses at chapter transitions.
  - **Loudness & EQ:** Normalize voiceover to **`-14 LUFS`** integrated (`-1.0 dBTP` true peak), apply a gentle high-pass filter at `80 Hz`, light de-essing, and subtle compression (`2:1`–`3:1`) for studio clarity.
  - **Pronunciation Guide:** Pronounce **OSSIES** cleanly as *"OSS-ees"* and read **`validation.ossies.in`** clearly when prompting viewers to visit.

### Sound Design (SFX + Music Bed)

- **Background Music Bed:** Clean, steady, minimal instrumental beat (such as `brag-output/composition/assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` at `109.96 BPM`) ducked smoothly to **`-24 LUFS` to `-26 LUFS`** (`-12 dB` to `-14 dB` beneath the voiceover) using sidechain ducking whenever narration is active.
- **Tactile Sound Effects (SFX):** Keep SFX restrained, crisp, and low/medium high-frequency risk so they reinforce UI precision without distracting from narration. Reusable local assets already exist in `brag-output/composition/assets/sfx/`:
  - **Chapter / Card Arrival:** Soft low-end placement (`interface/drop_001.ogg` or `interface/drop_002.ogg`, `-16 dB`).
  - **Simulated Cursor Clicks / Pill & Checkbox Taps:** Crisp UI click (`interface/click_003.ogg` or `ui/click2.ogg`, `-14 dB`) synced to selecting `Indie Developer`, `4 · Painful`, checking the consent box, and clicking `Send feedback` / `Subscribe`.
  - **Section / Problem-to-Solution Transition:** Subtle soft impact (`impact/impactSoft_medium_001.ogg`, `-15 dB`).
  - **Major Payoffs (Encrypted Review Confirmed / Final Logo Lockup):** Warm resonant bell accent (`impact/impactBell_heavy_000.ogg` at `-18 dB` / `0.50` gain).
  - **Subtle Whoosh / Typing Texture:** Optional soft air whoosh (`-20 dB`) only on full-screen zoom transitions, and quiet mechanical keystrokes (`-22 dB`) during the form-typing clip.

### Scene-by-Scene Script, AI Voiceover & SFX Cue Sheet

| Time | Chapter | Visuals (Faceless B&W + Live Screen) | AI Voiceover Script | SFX Cue |
| :--- | :--- | :--- | :--- | :--- |
| `0:00 – 0:25` | **01 · Hook & Intro** | `#111111` black frame. White OSSIES logo from `brand-assets/` fades in cleanly. Kinetic white text: `"14 drive-by replies. 3 ghosted issues. 0 merged PRs."` | *"Open source doesn't have a code shortage—it has a matchmaking problem. Today let's walk through OSSIES at validation.ossies.in: what we're building, why maintainers and contributors need it, and how you can submit feedback, leave an encrypted review, apply for the Version 1 beta, and subscribe for updates."* | `drop_001.ogg` on logo reveal; music fades in (`-24 LUFS`) |
| `0:25 – 1:05` | **02 · What is OSSIES?** | Cut to live hero on `validation.ossies.in` framed in a `#FFFFFF` / `#111111` border. Show the interactive `OfficialHairline` hub diagram and hero headline. | *"OSSIES is a GitHub-native community layer that matches active open-source projects with vetted contributors. It does not replace GitHub Issues or Pull Requests—GitHub stays your single source of truth. OSSIES reads only public repository metadata, open issues, and merged PR events—never private repos—and it is 100% free for contributors."* | `impactSoft_medium_001.ogg` on cut; `click_003.ogg` on CTA highlight |
| `1:05 – 1:55` | **03 · Why You Need It** | Scroll through `#problem`, `#solution`, and `#compare`. Highlight B&W callout badges: `Weekly Request Caps`, `30-Day Expiry`, `Health Score & 6h Reply Time`, `Sparks = 0% Score`. | *"Here is why you need it. A solo maintainer with two hours a week posts for help and gets 14 drive-by replies and 3 stale issue claims. Meanwhile, a student spends all Saturday on a repo that has been silent for four months. OSSIES fixes both sides: structured join requests with weekly caps and 30-day expiry, skill-targeted alerts so Frontend roles only ping Frontend builders, live Health Scores with median reply times, and an OSSIES Score earned strictly from merged PRs—never vanity stars or Sparks."* | `drop_002.ogg` per B&W callout badge |
| `1:55 – 2:45` | **04 · Submit Feedback & Apply for Beta** | Scroll to `#feedback` (**Feedback** tab). Screen-record filling all 6 steps: selecting `Indie Developer`, `4 · Painful`, willingness dropdown, capabilities checkboxes, writing honest critique, entering email for early access, checking the mandatory consent box, and clicking **Send feedback**. | *"Right now we're validating OSSIES before Version 1. Scroll to the Feedback section, tell us your role, rate how painful this problem is for you, choose your pricing fit, pick the features you'd rely on, and be honest about what would hold you back. Drop your email in the early-access field to apply for the Version 1 Beta invite, check the Privacy Policy and Terms box, and click Send feedback."* | `click_003.ogg` / `ui/click2.ogg` on each pill, checkbox, and submit click |
| `2:45 – 3:25` | **05 · Submit an Encrypted Review** | Switch to the **Reviews** tab (and show `/review/` URL). Highlight the `20–1000` character counter and B&W overlay badge: `Client-Side ML-KEM-768 + AES-256-GCM`. Submit and show the confirmation card. | *"Want to leave a deeper review or testimonial? Switch to the Reviews tab—or open validation.ossies.in/review. Enter your name, email, optional role, and an honest review between 20 and 1,000 characters. Before anything leaves your browser, your review and email are encrypted end-to-end with post-quantum ML-KEM-768 and AES-256-GCM. Submitting also reserves your Version 1 Beta invite while keeping your email strictly private."* | `click_003.ogg` on tab switch; `impactBell_heavy_000.ogg` on encrypted confirmation |
| `3:25 – 3:55` | **06 · Newsletter & Community Outro** | Scroll to the footer **Subscribe & Updates** pill input. Type demo email, click **Subscribe**, zoom into the pulse checkmark. Cut to `#111111` end card with white `brand-assets/` logo, `validation.ossies.in`, and social handles. | *"Finally, scroll to the footer to subscribe for Version 1 invites, release notes, and open-source highlights—and join us on GitHub, X, Instagram, or Discord. Visit validation.ossies.in today and help us build open-source matchmaking that respects your time."* | `ui/click2.ogg` on Subscribe; `impactBell_heavy_000.ogg` on final logo lockup; music fades out |

---

## 5. YouTube Thumbnail & Upload Package

### Thumbnail Spec (1280×720, Black & White)

- **Background:** Solid `#111111` (or split `#111111` left / `#FFFFFF` right).
- **Logo:** Place the **white** OSSIES logo from `brand-assets/` in the top-left corner (`#FFFFFF` on `#111111`).
- **Headline Text (3–4 words max, `Bricolage Grotesque` Bold, `#FFFFFF`):**
  - Option A: `STOP WASTING PRs`
  - Option B: `OPEN SOURCE FIXED?`
  - Option C: `OSSIES BETA IS HERE`
- **Visual Anchor:** Crisp cropped screenshot of the `validation.ossies.in` Feedback & Reviews UI card in a `#FFFFFF` frame on the right half, with a minimal white pill badge: `validation.ossies.in`.

### Recommended YouTube Title Options

1. `What is OSSIES? Fix Open-Source Matchmaking + Join the V1 Beta (Full Walkthrough)`
2. `OSSIES Validation Walkthrough: Why Open Source Needs Better Matchmaking & How to Join Beta`
3. `How to Submit Feedback, Post-Quantum Reviews & Apply for the OSSIES V1 Beta`

### Ready-to-Use YouTube Description

```text
Open source has plenty of code, but broken matchmaking. Maintainers lose hours triaging drive-by replies, and contributors waste weekends on inactive repositories.

In this video, I explain what OSSIES is, why maintainers and contributors need it, and walk you through validation.ossies.in—how to submit validation feedback, leave an end-to-end encrypted review, apply for Version 1 Beta early access, and subscribe to updates.

Validate OSSIES & Apply for Beta: https://validation.ossies.in
Submit an Encrypted Review: https://validation.ossies.in/review/
Privacy Policy: https://validation.ossies.in/legal/privacy/
Terms of Service: https://validation.ossies.in/legal/terms/

Chapters:
0:00 What is broken in open-source matchmaking?
0:25 What is OSSIES? (GitHub-native layer, zero private repo access)
1:05 Why you need OSSIES (Caps, Skill Alerts, Health Score, Merged PRs)
1:55 How to submit Validation Feedback & apply for Beta
2:45 How to submit an Encrypted Review (ML-KEM-768 + AES-256-GCM)
3:25 How to subscribe to the Newsletter & join the community

Connect with OSSIES:
GitHub: https://github.com/ossies-org
X: https://x.com/ossies_in
Instagram: https://www.instagram.com/ossies_in
Discord: https://discord.gg/RsdTwyChQ
Email: hello@ossies.in

Note: OSSIES is an independent project and is not affiliated with or endorsed by GitHub.
```

### Pre-Recording Checklist

- [ ] Place black & white OSSIES logo files into `brand-assets/`.
- [ ] Verify `https://validation.ossies.in` loads cleanly at `1920x1080` (`125%–150%` zoom for crisp UI text).
- [ ] Use a clean/test email address (or blur personal email) during screen capture.
- [ ] Confirm whether `#footer-subscribe-form` should be connected to a Supabase table before directing viewers to use it for Beta invites (otherwise instruct viewers to submit their email via the **Feedback** or **Reviews** form).
- [ ] Check audio levels (`-14 LUFS` voiceover) and verify all black & white graphic overlays use `#111111` / `#000000` and `#FFFFFF`.
