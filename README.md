# OSSIES Video Production Workspace (`video-edits`)

A reproducible, AI-assisted programmatic video production and YouTube walkthrough workspace built with **HyperFrames** (`1920x1080 @ 30fps`), **GSAP**, **Edge TTS**, **FFmpeg**, and **Headless Chromium**.

This repository contains all HTML/GSAP scene compositions, TTS/caption/thumbnail automation scripts, editorial & brand guidelines, and installed AI editing skill instructions. Heavy media assets (`assets/` — brand sheets, SFX, B-roll, curated style references, and pre-mixed BGM) are intentionally excluded and distributed via Google Drive.

> **Heavy Media Assets (`assets/`) — Stored on Google Drive (Not in Git)**  
> Both `assets/` (~588 MB) and generated project media (`ossies-youtube-walkthrough/assets/`, `final-output/`) are intentionally **untracked** via `.gitignore` because they exceed GitHub file limits.  
> **Download `assets/` folder from Google Drive:** [Google Drive `assets/` Folder](https://drive.google.com/drive/folders/1cO0nFKMFIPsIrzOr38buJUMPqXdYiM0t?usp=sharing) *(download and extract into `video-edits/assets/` before running the workflow)*

---

## Repository Structure

```text
video-edits/
├── AGENTS.md                         # Workspace rules & pre-flight asset conventions
├── YOUTUBE_VIDEO_GUIDE.md            # Full 6-chapter YouTube production script & brand spec
├── PROMO_SOCIAL_VIDEO_GUIDE.md       # Short-form social/promotional video guide
├── requirements.txt                  # Python 3.12 dependencies (.tools/venv)
├── scripts/
│   └── setup.sh                      # One-command workstation setup & asset sync helper
├── ossies-youtube-walkthrough/       # Main HyperFrames project (164s / 2m44s, 1080p30)
│   ├── index.html                    # Master multi-track HyperFrames timeline
│   ├── SPEC.md                       # Director visual/motion/QA specification
│   ├── compositions/                 # Scene 01–06 HTML/GSAP + dynamic caption tracks
│   │   ├── scene-01-hook.html
│   │   ├── scene-02-what-is.html
│   │   ├── scene-03-why-need.html
│   │   ├── scene-04-feedback.html
│   │   ├── scene-05-review.html
│   │   ├── scene-06-outro.html
│   │   ├── captions-a.html
│   │   └── captions-b.html
│   └── scripts/
│       ├── capture_site.mjs          # Live UI screenshot automation (validation.ossies.in)
│       ├── generate_audio.py         # Edge TTS synthesis + FFmpeg -14 LUFS voice normalization
│       ├── build_captions.py         # Word-boundary caption builder + acronym/URL cleaner
│       └── build_thumbnail.mjs       # 1280x720 YouTube thumbnail generator
├── assets/                           # Untracked (download from Google Drive link above)
├── skills/                           # Installed AI editing skills (hyperframes, eclipse, remotion-*, etc.)
├── final-output/                     # Rendered MP4 & PNG deliverables (gitignored)
└── logs/                             # Check & render logs (gitignored)
```

> **Note:** `assets/` (~588 MB) and `final-output/*.mp4` are excluded via `.gitignore`.

---

## Step 1 — Prerequisites

Install or ensure the following system tools are available:

- **OS:** Linux, Ubuntu on WSL2, or macOS
- **Git** (`>= 2.30`)
- **Node.js** (`v22+`) & `npm`
- **uv** (Python package/toolchain manager — installed automatically by `scripts/setup.sh`)
- **FFmpeg & FFprobe** (static GPL build with `libx264`, `aac`, `loudnorm`, `freetype`)

### Optional WSL2 / Headless Linux Chromium Libraries

On minimal Ubuntu/WSL2 installs without system Chrome libraries, Chromium Headless Shell needs `libnss3`, `libnspr4`, `libatk1.0-0`, `libgbm1`, `libasound2t64` (or `libasound2`):

```bash
sudo apt-get update && sudo apt-get install -y \
  libnss3 libnspr4 libatk1.0-0 libatk-bridge2.0-0 libcups2 \
  libdrm2 libxkbcommon0 libxcomposite1 libxdamage1 libxfixes3 \
  libxrandr2 libgbm1 libasound2t64
```

---

## Step 2 — Clone & Download External Assets

1. **Clone this repository:**
   ```bash
   git clone https://github.com/AJAYMYTH/editing-setup-ajaymyth.git video-edits
   cd video-edits
   ```

2. **Download the `assets/` folder from Google Drive (Required):**
   - **Google Drive `assets/` Folder:** https://drive.google.com/drive/folders/1cO0nFKMFIPsIrzOr38buJUMPqXdYiM0t?usp=sharing
   - Download the entire `assets` folder from Google Drive in your browser (or via `uvx gdown --folder "https://drive.google.com/drive/folders/1cO0nFKMFIPsIrzOr38buJUMPqXdYiM0t?usp=sharing" -O ./assets`) and place it at `./assets/` in the repo root:
     ```text
     video-edits/assets/
     ├── README_FOR_AI_EDITOR.md
     ├── _design_recipes.json
     ├── brand-assets/
     ├── sound_effects/
     ├── 16x9_widescreen/
     ├── 9x16_vertical/
     ├── motion_examples_mp4/
     ├── B rolls/
     └── ossies-tts-output.mp3
     ```
   - *(Optional)* If your Google Drive folder also contains `ossies-youtube-walkthrough-assets/` (e.g. `bgm/bed.wav` and `fonts/*.woff2`), copy its contents into `ossies-youtube-walkthrough/assets/`.

---

## Step 3 — Install Dependencies & Tooling

Run the automated setup script from the repository root:

```bash
chmod +x scripts/setup.sh
./scripts/setup.sh
```

What `scripts/setup.sh` installs and configures:
1. **`uv` + Python 3.12 virtualenv** at `.tools/venv` from `requirements.txt` (`edge-tts`, `faster-whisper`, `moviepy`, `pydub`, `librosa`, `soundfile`, `opencv-python-headless`, `pillow`, `srt`, `webvtt-py`, `onnxruntime`).
2. **CLI tools** via `uv tool install`: `openai-whisper`, `auto-editor`, `scenedetect`, `yt-dlp`.
3. **HyperFrames CLI** globally via `npm install -g hyperframes` (version `0.10.34+`).
4. **Optional `video-use` skill** cloned into `skills/video-use` (`https://github.com/browser-use/video-use`) with `uv sync`.
5. **Asset sync** copying SVGs (`ossies-logo-black.svg`, `ossies-logo-white.svg`, etc.) and SFX `.wav` files from `assets/` into `ossies-youtube-walkthrough/assets/`.

### Headless Browser Configuration (Important on WSL2 / Linux)

If you have an existing `chrome-headless-shell` binary (or non-system Chrome libs), export these environment variables before running `hyperframes` or Node capture scripts so HyperFrames does not re-download Chrome:

```bash
export HYPERFRAMES_BROWSER_PATH="$HOME/.cache/hyperframes/chrome/chrome-headless-shell/linux-158.0.8127.107/chrome-headless-shell-linux64/chrome-headless-shell"
# Optional if using extracted local libs instead of apt install:
# export LD_LIBRARY_PATH="$HOME/.local/chrome-libs/usr/lib/x86_64-linux-gnu:$HOME/.local/chrome-libs/usr/lib/x86_64-linux-gnu/nss${LD_LIBRARY_PATH:+:$LD_LIBRARY_PATH}"
```

---

## Step 4 — Build & Render Workflow (`ossies-youtube-walkthrough`)

Run the full production pipeline in order:

### 1. Capture Live UI Screenshots (`validation.ossies.in`)
Captures `1440x810 @2x` screenshots of `https://validation.ossies.in` and `/review/` (safely intercepting demo form `POST` requests so no test data reaches Supabase):

```bash
node ossies-youtube-walkthrough/scripts/capture_site.mjs
```

### 2. Generate Voiceovers (`-14 LUFS`)
Synthesizes all 6 chapters (`ch01`–`ch06`) using `en-US-AndrewMultilingualNeural` with verified phonetic spellings (`OSSIES` → `"Aussies"` matching `assets/ossies-tts-output.mp3`, `ML-KEM-768`, `AES-256-GCM`, `ossies.in`, `validation.ossies.in`) and word-level timing manifests:

```bash
# Delete cached WAV/JSON files first if editing script text in generate_audio.py
rm -f ossies-youtube-walkthrough/assets/voice/ch0*.wav ossies-youtube-walkthrough/assets/voice/ch0*.json
.tools/venv/bin/python ossies-youtube-walkthrough/scripts/generate_audio.py
```

### 3. Rebuild Timed Captions
Generates `compositions/captions-a.html` and `compositions/captions-b.html` from `assets/voice/manifest.json`, converting spoken phonetics cleanly back into display text (`OSSIES`, `ossies.in`, `validation.ossies.in`, `ML-KEM-768`, `AES-256-GCM`, `PRs`):

```bash
.tools/venv/bin/python ossies-youtube-walkthrough/scripts/build_captions.py
```

### 4. Validate Timeline & Preview Snapshots
Verify zero runtime/layout/audio errors and inspect sample frames before a full render:

```bash
cd ossies-youtube-walkthrough
hyperframes check --no-browser-gpu --json > ../logs/hf-check.json
hyperframes snapshot --no-browser-gpu --at 8.0,128.5,153.0 --out /tmp/hf-snaps
```

### 5. Render & Loudness-Normalize Final Video
Render to `final-output/` (`--no-browser-gpu --workers 2` avoids GPU crashes and OOM on low-RAM / WSL environments; store frame cache outside small `/tmp` partitions with `--frames-cache-dir`):

```bash
cd ossies-youtube-walkthrough
mkdir -p ../.hf-cache
hyperframes render \
  --no-browser-gpu \
  --workers 2 \
  --frames-cache-dir ../.hf-cache \
  -o ../final-output/ossies-youtube-walkthrough-raw.mp4 \
  > ../logs/hf-render.log 2>&1

ffmpeg -y -i ../final-output/ossies-youtube-walkthrough-raw.mp4 \
  -c:v copy -c:a aac -b:a 192k \
  -af "loudnorm=I=-14:TP=-1.0:LRA=7" \
  ../final-output/ossies-youtube-walkthrough.mp4

rm -f ../final-output/ossies-youtube-walkthrough-raw.mp4
rm -rf ../.hf-cache
```

### 6. Generate YouTube Thumbnail (`1280x720`)

```bash
node ossies-youtube-walkthrough/scripts/build_thumbnail.mjs
# Output: final-output/ossies-youtube-thumbnail.png
```

---

## Brand, Pronunciation & Audio Attribution

- **Websites:**
  - Root platform: `https://ossies.in`
  - Validation & early-access portal: `https://validation.ossies.in`
- **Pronunciation:** `"OSSIES"` is pronounced like `"Aussies"` (matched to `assets/ossies-tts-output.mp3`).
- **Visual System:** Strict monochrome framing (`#111111` black, `#FFFFFF` white, `#666666` muted gray) paired with `Bricolage Grotesque Variable`, `Geist Variable`, and `Geist Mono Variable` fonts.
- **Music Attribution (CC BY 4.0):** Background music in `ossies-youtube-walkthrough/assets/bgm/bed.wav` uses *"Finding Ended Pad - 113.171 bpm"* by DelcraftDigital ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) via Freesound `405441`). Remember to credit the track in your YouTube video description.
