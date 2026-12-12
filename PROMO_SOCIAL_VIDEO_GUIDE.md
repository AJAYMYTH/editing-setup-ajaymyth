# OSSIES Promotional Validation Video Guide (Vertical & Horizontal)

A complete **faceless, AI-voiced, SFX-driven** promotional video specification designed to validate the OSSIES idea across **X (Twitter), Instagram Reels, YouTube Shorts, YouTube, Discord, and GitHub**, driving viewers to explore **`https://validation.ossies.in`**, test the concept, and join the Founding Pilot / Version 1 Beta.

---

## 1. Core Narrative Arc (What the Video Must Communicate)

Follow this exact 4-beat story structure:

1. **The Developer & Maintainer Problem:**
   - **Maintainers** with only ~2 hours a week ask for help and get **14 drive-by replies**, **3 stale issue claims**, and **3+ hours/week** wasted triaging low-context noise instead of shipping.
   - **Developers / Contributors** spend an entire Saturday reading a repo tagged `"good first issue"` only to discover it has been **silent for 4 months**—and green GitHub squares or vanity stars never prove who finishes real pull requests.
2. **How OSSIES Solves It:**
   - **Skill-matched role alerts:** Posting a `Frontend` role notifies only `Frontend` builders—zero broadcast spam.
   - **Capped, structured Join Requests:** Role-specific notes + PR history, weekly maintainer caps, and **30-day auto-expiry** (contributors capped at 10 open requests).
   - **Inspectable Health & Readiness:** Upfront commit cadence, contributing-guide readiness, and median maintainer reply time (e.g. `6h`) before you fork.
   - **Proof of work over popularity:** GitHub stays your single source of truth (read-only public metadata; zero private repo access). **Merged PRs** build your **OSSIES Score**, open-source resume, and README badges (`Sparks = 0% score`).
3. **The Team & Community Mission Prompt:**
   - *"We, the team of OSSIES, are building a community platform where you can connect, collaborate, make real reputed contributions, and earn verified reputation in OSSIES."*
4. **Actionable Website CTA:**
   - Prompt viewers to visit **`validation.ossies.in`**, explore the idea and website, submit **Feedback** (`/#feedback`), leave a post-quantum **Encrypted Review** (`/review/`), reserve **Version 1 Beta early access**, and follow/join our social channels.

---

## 2. Visual System: Black & White + `brand-assets/` Logo

Keep every promotional frame unmistakably architectural, minimal, and high-contrast.

### Palette (`brand.json`)

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Primary (Black)** | `#111111` (or `#000000`) | Dark hook/outro backgrounds, primary pill badges, text on white cards |
| **Secondary (White)** | `#FFFFFF` | High-contrast headlines on black, solution cards, kinetic captions |
| **Muted Gray** | `#666666` | `1px` architectural grid hairlines, step labels, subtle metadata |

### Typography

- **Display / Kinetic Headlines:** `Bricolage Grotesque` (Bold/SemiBold, tight `-0.025em` tracking)
- **Body / Captions:** `Geist`
- **Telemetry / Metrics / URLs:** `Geist Mono` (`14 drive-by replies`, `Health Score 94/100`, `validation.ossies.in`)

### Logo Placement (`brand-assets/`)

- Load the official monochrome OSSIES SVG/PNG logo from **`brand-assets/`**:
  - **White logo (`#FFFFFF`)** on `#111111` / `#000000` frames.
  - **Black logo (`#111111`)** on `#FFFFFF` frames.
- *Current repo note:* Create/populate `brand-assets/` in the project root with your black and white logo exports before rendering (verified official SVG paths live in `brand.json` and `src/components/OssiesLogo.jsx`, with black/white SVGs also in `../ossies-org-files/.assets/ossies-color-black.svg` and `ossies-color-white.svg`).
- Keep at least 20% clear space around the logo, never add text inside the 4-block mark, and avoid neon glows or heavy drop shadows.

---

## 3. Dual-Format Layout & Safe-Zone Specs

Produce **two native master exports** from the same storyboard (never crop a 16:9 export into 9:16):

### A. Vertical Master — `9:16` (`1080 × 1920`, `30fps` or `60fps`)
*Targets: YouTube Shorts, Instagram Reels, X Mobile Video*

- **Safe Zones (Keep all text, logo, and CTAs inside):**
  - Top margin: **`180px`** clear (YouTube Shorts / Reels top bar)
  - Bottom margin: **`340px`** clear (captions, handle, audio ticker, progress bar)
  - Left margin: **`72px`** clear
  - Right margin: **`160px`** clear (Like, Comment, Share, Remix icons on Shorts & Reels)
- **Typography Scale:**
  - Hook headlines: `76px–92px` (`Bricolage Grotesque`)
  - Body / feature bullets: `36px–44px` (`Geist`)
  - Burned-in captions (centered above bottom safe zone, `y ≈ 1380px–1520px`): `46px` crisp `#FFFFFF` text on `#111111` pill or subtle dark backdrop, 2–4 words per beat.
- **Website Screen Capture Framing:** Stack a cropped high-zoom mobile/desktop card capture of `validation.ossies.in` in the middle 55% of the frame inside a `#FFFFFF` or `#111111` hairline container (`1px solid #666666`).

### B. Horizontal Master — `16:9` (`1920 × 1080`, `30fps` or `60fps`)
*Targets: X (Twitter) Timeline Video, YouTube Standard/Community, Discord, LinkedIn, Landing Embeds*

- **Safe Zones:** `96px` horizontal padding, `72px` vertical padding.
- **Typography Scale:**
  - Hook headlines: `72px–88px` (`Bricolage Grotesque`)
  - Body / feature copy: `28px–34px` (`Geist`)
  - Telemetry badges: `20px–24px` (`Geist Mono`)
- **Split-Screen / Bento Framing:** Left 45% holds crisp Black & White kinetic copy + step badges; right 55% showcases live `validation.ossies.in` UI cards (`#problem`, `#solution`, `#feedback`, `/review/`).

---

## 4. Faceless Production, AI Voiceover & Sound Effects

### 100% Faceless Execution
- Zero talking-head footage. Combine **editorial Black & White motion cards**, **animated `brand-assets/` logo lockups**, **clean cursor interactions**, and **high-DPI screen captures** of `validation.ossies.in`.

### AI Voiceover Specification
- **Tone:** Confident, grounded, developer-to-developer (think technical product launch film—calm authority, zero cheesy sales pitch).
- **Generation:** Generate via AI TTS (ElevenLabs, OpenAI TTS, Google/Gemini TTS, or `media-use` voiceover tools) in scene-by-scene takes so each visual beat hits on time.
- **Pacing:** `150–160 WPM` for the `45s` Short/Reel cut; `140–150 WPM` for the `60s` full promotional cut.
- **Audio Processing:** `-14 LUFS` integrated (`-1.0 dBTP` max), `80 Hz` high-pass filter, light compression (`2.5:1`), zero room reverb.
- **Pronunciation:** Say **"OSSIES"** as *"OSS-ees"* and read **`validation.ossies.in`** clearly.

### Music & Sound Effects (SFX)
- **Music Bed:** Clean, modern, rhythmic minimal beat (e.g., `brag-output/composition/assets/music/happy-beats-business-moves-vol-12-by-ende-dot-app.mp3` at `109.96 BPM`) sidechain-ducked to **`-24 LUFS`** under voiceover, swelling slightly (`-18 LUFS`) during the `0.8s` opening hook and `2.5s` final logo outro.
- **SFX Cues (referencing tested low/medium HF risk assets in `brag-output/composition/assets/sfx/`):**
  - `0.0s` Hook text snap → `interface/drop_001.ogg` (`-15 dB`)
  - Problem counter (`14 replies → 0 merged PRs`) → crisp low tick `interface/click_003.ogg` (`-16 dB`)
  - Problem → Solution transition → `impact/impactSoft_medium_001.ogg` (`-14 dB`)
  - Solution pillars (`Skill Alerts`, `Weekly Caps`, `Health Score`, `Merged PRs`) → rhythmic `ui/click2.ogg` (`-16 dB`)
  - Team vision statement (`"We, the team of OSSIES..."`) → clean music swell + `interface/drop_002.ogg` (`-15 dB`)
  - CTA lockup (`validation.ossies.in`) + `brand-assets/` logo → `impact/impactBell_heavy_000.ogg` (`-18 dB` / `0.50` gain)

---

## 5. Promotional Video Scripts & Storyboards

### Version A: Full Story Cut (`55s – 60s` — Ideal for X Video, YouTube, Instagram Reels)

| Time | Beat | Visuals (B&W + `validation.ossies.in`) | AI Voiceover Script |
| :--- | :--- | :--- | :--- |
| `0:00 – 0:04` | **Hook** | `#111111` black frame. White `brand-assets/` logo mark pulses in. Big white text: `OPEN SOURCE HAS A MATCHMAKING PROBLEM.` | *"Open source doesn't have a code shortage—it has a matchmaking problem."* |
| `0:04 – 0:16` | **The Developer Problem** | Split B&W cards + `#problem` screen scroll. Mono counters animate: `14 drive-by replies` / `3 stale claims` / `4 months silent` → `0 merged PRs`. | *"Ask for a contributor on social media and you get 14 drive-by replies, 3 ghosted issues, and hours lost triaging noise. Meanwhile, developers spend entire weekends on 'good first issues' in repos that have been silent for four months—with no real proof of who actually ships."* |
| `0:16 – 0:32` | **How OSSIES Solves It** | Snap to `#FFFFFF` white canvas with `#111111` cards & `#solution` UI captures. 4 rapid B&W badges: `Skill-Matched Alerts`, `Weekly Caps · 30d Expiry`, `Health Score · 6h Reply`, `Merged PRs Only`. | *"OSSIES fixes both sides while keeping GitHub as your single source of truth. Maintainers post scoped roles with weekly request caps. Only matching builders get alerted. You inspect live repo health and reply times before writing a line—and your OSSIES Score comes strictly from merged PRs, never vanity stars."* |
| `0:32 – 0:46` | **Team & Community Prompt** | `#111111` studio frame with `validation.ossies.in` hero & community visual (`Connect · Collaborate · Earn Reputation`). | *"We, the team of OSSIES, are building a community platform where you can connect, collaborate, make real reputed contributions, and earn verified reputation in OSSIES."* |
| `0:46 – 0:60` | **Explore, Validate & Apply CTA** | Quick cursor sequence on `validation.ossies.in`: `#feedback` → **Send feedback** → `/review/` (`ML-KEM-768`) → Footer **Subscribe**. Ends on `#111111` card with white `brand-assets/` logo + `validation.ossies.in`. | *"Visit validation.ossies.in right now to explore our idea and website. Share your honest feedback, drop an encrypted review, apply for the Version 1 Beta, and subscribe for updates. Help us shape OSSIES."* |

### Version B: Ultra-Punchy Vertical Cut (`35s` — Optimized for YouTube Shorts & Instagram Reels)

- **`0:00–0:03` Hook:** *"Tired of dead repos and drive-by PR noise?"* (`#111111` background, `#FFFFFF` kinetic type + `brand-assets/` white logo)
- **`0:03–0:11` Problem:** *"Maintainers lose 3+ hours a week to random replies. Contributors waste Saturdays on 4-month-dead issues."* (`14 replies → 0 merged PRs`)
- **`0:11–0:21` Solution:** *"OSSIES pairs active GitHub repos with vetted builders: skill-only alerts, weekly caps, upfront Health Scores, and reputation earned strictly from merged PRs."*
- **`0:21–0:28` Team Mission:** *"We, the team of OSSIES, are building a community platform to connect, collaborate, make real reputed contributions, and earn verified reputation."*
- **`0:28–0:35` CTA:** *"Explore our idea at validation.ossies.in—submit feedback, leave an encrypted review, and join the Version 1 Beta."* (White `brand-assets/` logo + `validation.ossies.in` pill)

---

## 6. Social Media Publishing Kit (X, Instagram, YouTube Shorts & Community)

### Official Handles & Links (Verified in `BaseLayout.astro`)
- **Validation Website:** `https://validation.ossies.in`
- **Encrypted Review Page:** `https://validation.ossies.in/review/`
- **X (Twitter):** `@ossies_in` (`https://x.com/ossies_in`)
- **Instagram:** `@ossies_in` (`https://www.instagram.com/ossies_in`)
- **GitHub:** `https://github.com/ossies-org` & `https://github.com/ossies-labs`
- **Discord:** `https://discord.gg/RsdTwyChQ`
- **Contact Email:** `hello@ossies.in`

### Ready-to-Post Captions

#### X (Twitter) — Horizontal (`16:9`) Post Copy
```text
Open source doesn't have a code shortage—it has a matchmaking problem.

Maintainers lose hours to drive-by replies. Contributors waste weekends on silent repos.

We, the team of OSSIES, are building a GitHub-native community platform where you connect, collaborate, make real reputed contributions, and earn verified reputation from merged PRs.

Explore the idea, share your feedback, or apply for V1 Beta:
https://validation.ossies.in
```

#### Instagram Reels — Vertical (`9:16`) Caption
```text
Stop wasting weekends on dead repos—and stop triaging drive-by PR noise.

We, the team of OSSIES, are building a community platform for open-source maintainers and builders to connect, collaborate, ship real contributions, and earn verified reputation strictly from merged PRs (never vanity stars).

How you can help shape Version 1 today:
1. Visit validation.ossies.in (link in bio)
2. Share your validation feedback
3. Leave a post-quantum encrypted review
4. Drop your email for Version 1 Beta early access & updates

Follow @ossies_in & join our Discord to build with us.

#opensource #github #developers #softwareengineering #coding #webdev #ossies #buildinpublic #techcommunity
```

#### YouTube Shorts — Vertical (`9:16`) Title & Description
- **Title:** `Open Source Matchmaking Is Broken — Here’s How OSSIES Fixes It #Shorts`
- **Description:**
```text
We, the team of OSSIES, are building a community platform where maintainers and developers connect, collaborate, make real reputed contributions, and earn verified reputation strictly from merged PRs.

Explore our idea, submit validation feedback, leave an encrypted review, and apply for the Version 1 Beta:
https://validation.ossies.in

Follow OSSIES:
X: https://x.com/ossies_in
Instagram: https://www.instagram.com/ossies_in
GitHub: https://github.com/ossies-org
Discord: https://discord.gg/RsdTwyChQ
```

---

## 7. Pre-Export Quality Checklist

- [ ] **Faceless & Studio Polish:** Zero webcam/talking-head clips; consistent `expo.out` motion, sharp `1px` hairlines, and readable holds.
- [ ] **Strict Black & White Overlays:** Primary `#111111` / `#000000` and Secondary `#FFFFFF` across all motion slides, captions, and thumbnails.
- [ ] **`brand-assets/` Logo Verified:** White logo on dark backgrounds, black logo on white backgrounds, crisp SVG scaling, proper clear space.
- [ ] **AI Voice + SFX Mix:** Voiceover at `-14 LUFS`, music bed ducked to `-24 LUFS`, crisp low-risk UI SFX synced to every key interaction.
- [ ] **Safe Zones Checked:** Vertical `9:16` captions and `validation.ossies.in` URL clear of Shorts/Reels right-rail icons and bottom overlays.
- [ ] **Database Note Checked:** Before promoting the footer newsletter for Beta signups, verify whether `#footer-subscribe-form` in `src/layouts/BaseLayout.astro` has been wired to Supabase—or emphasize using the **Feedback** / **Reviews** email fields which already persist to Supabase.
