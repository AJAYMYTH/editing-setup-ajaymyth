# OSSIES Validation Walkthrough — Director's Spec

GOAL:    A developer or maintainer understands why open-source matchmaking is broken, sees how OSSIES solves it without replacing GitHub, and knows exactly how to submit feedback, leave a post-quantum encrypted review, reserve Version 1 Beta early access, and subscribe at validation.ossies.in.
OUTPUT:  HyperFrames, 1920 x 1080, 30 fps
TIME:    164.0 s x 30 fps = 4920 frames; music bed at ~113.17 BPM (voice is the primary clock)
LOOK:    Alternating monochrome studio worlds:
         - Dark ground: #111111, 80px architectural hairline grid at rgba(255,255,255,0.045), #FFFFFF ink, #666666 hairlines
         - Light ground: #FFFFFF, 72px dot-grid at rgba(17,17,17,0.055), #111111 ink, #666666 hairlines
         - Display face: Bricolage Grotesque Variable, weight 700, 72px–96px, tracking -0.03em
         - Body face: Geist Variable, weight 400–600, 28px–40px
         - Mono face: Geist Mono Variable, weight 500–600, 20px–28px
         - Live product captures: authentic validation.ossies.in 2x screenshots inside a borderless 1520x855 studio frame (1px solid #666666, shadow 0 28px 64px rgba(17,17,17,0.12)), never dimmed or tilted.
OBJECTS: - Official OSSIES monochrome logos from assets/brand/ (ossies-inverse.svg on #111111, ossies-mono.svg on #FFFFFF, ossies-icon-color.svg 4-block mark) with >=20% clear space and zero text inside the mark.
         - Real interactive screenshots from https://validation.ossies.in & /review/.
         - Crisp monochrome vector cursor (36px) with tactile click rebound.
MOTION:  - Enter: expo.out (power4.out), 0.35s–0.55s (10–17 frames)
         - Camera moves: power2.inOut, 0.5s–0.7s
         - Exits: power3.in, 0.2s–0.3s (40–50% shorter than entrances)
         - Landed titles hold dead still; sequential reveal tied to voiceover anchor words.
SHOTS:
  - 00:00.0–00:20.0 (f0–600)     scene-01-hook: #111111 ground, animated 4-block mark + kinetic problem line -> #FFFFFF wipe with black logo + validation.ossies.in -> 4-node roadmap arriving on voice cues.
  - 00:20.0–00:45.0 (f600–1350)  scene-02-what-is: #FFFFFF paper grid, framed validation.ossies.in hero + OfficialHairline diagram animation -> GitHub-native callout -> 3 proof rules arriving on voice.
  - 00:45.0–01:19.5 (f1350–2385) scene-03-why-need: #111111 problem split (14 replies / 3 claims / 4 mo silent + #problem) -> #FFFFFF colour flood into #solution 4 cards -> #compare table + Merged PRs Only payoff.
  - 01:19.5–01:44.5 (f2385–3135) scene-04-feedback: #FFFFFF studio frame walking #feedback steps 1–5 + email + consent + cursor clicks -> Feedback received confirmation card.
  - 01:44.5–02:20.5 (f3135–4215) scene-05-review: #111111 studio frame, Reviews tab -> /review/ form + 159/1000 counter -> ML-KEM-768 + AES-256-GCM encryption card -> Review received confirmation card.
  - 02:20.5–02:44.0 (f4215–4920) scene-06-outro: Footer Subscribe & Updates punch-in + Subscribed checkmark -> #111111 final brand lockup (white logo, validation.ossies.in, social links), 4s clean hold.
BANNED:  - Top pill tags or metadata eyebrows above headlines ("CHAPTER 01", "SYSTEM // ...")
         - HUD bars, REC dots, corner stamps, DWG tags, "//" decorative separators
         - Docked corner watermark logo during walkthrough scenes
         - Floating 3-card rows, neon glows, gradients on dark grounds, dimmed screenshot overlays
         - Titles that drift or pulse after landing, linear easing, visibility/display tweens on .clip
QA:      Check frame 0 (thumbnail), scene midpoints, cut seams (-0.2s/+0.2s), 360px phone readability, caption clearance, and final audio LUFS (-16 to -14 LUFS).
