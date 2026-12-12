#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT_DIR"

echo "==> [1/6] Checking uv package manager..."
if ! command -v uv >/dev/null 2>&1; then
  curl -LsSf https://astral.sh/uv/install.sh | sh
  export PATH="$HOME/.local/bin:$PATH"
fi

echo "==> [2/6] Setting up Python 3.12 virtualenv at .tools/venv..."
mkdir -p .tools final-output logs
uv python install 3.12
if [ ! -d ".tools/venv" ]; then
  uv venv .tools/venv --python 3.12
fi
uv pip install --python .tools/venv/bin/python -r requirements.txt

echo "==> [3/6] Installing global CLI video tools via uv..."
uv tool install openai-whisper || true
uv tool install auto-editor || true
uv tool install scenedetect || true
uv tool install yt-dlp || true

echo "==> [4/6] Checking Node.js & HyperFrames CLI..."
if command -v npm >/dev/null 2>&1; then
  if ! command -v hyperframes >/dev/null 2>&1; then
    npm install -g hyperframes
  fi
else
  echo "WARNING: npm not found. Install Node.js 22+ and run: npm install -g hyperframes"
fi

echo "==> [5/6] Installing video-use skill (optional)..."
if [ ! -d "skills/video-use" ]; then
  git clone https://github.com/browser-use/video-use skills/video-use
  (cd skills/video-use && uv sync)
fi

echo "==> [6/6] Linking Google Drive assets into ossies-youtube-walkthrough/assets..."
if [ -d "$ROOT_DIR/assets" ]; then
  mkdir -p ossies-youtube-walkthrough/assets/{brand,sfx,bgm,fonts,voice,captures}

  if [ -d "$ROOT_DIR/assets/brand-assets/logo" ]; then
    cp -n "$ROOT_DIR/assets/brand-assets/logo/"*.svg ossies-youtube-walkthrough/assets/brand/ 2>/dev/null || true
    # Ensure monochrome black/white convenience filenames expected by HyperFrames scenes exist
    [ -f "$ROOT_DIR/assets/brand-assets/logo/ossies-mono.svg" ] && \
      cp -f "$ROOT_DIR/assets/brand-assets/logo/ossies-mono.svg" ossies-youtube-walkthrough/assets/brand/ossies-logo-black.svg || true
    [ -f "$ROOT_DIR/assets/brand-assets/logo/ossies-inverse.svg" ] && \
      cp -f "$ROOT_DIR/assets/brand-assets/logo/ossies-inverse.svg" ossies-youtube-walkthrough/assets/brand/ossies-logo-white.svg || true
  fi

  if [ -d "$ROOT_DIR/assets/sound_effects" ]; then
    cp -f "$ROOT_DIR/assets/sound_effects/"*.wav ossies-youtube-walkthrough/assets/sfx/ 2>/dev/null || true
  fi

  echo "Assets synced! Next steps:"
  echo "  1. Ensure WOFF2 fonts & BGM bed (ossies-youtube-walkthrough/assets/fonts/ and bgm/bed.wav) are copied from the Drive bundle (or capture_site.mjs)."
  echo "  2. Run: node ossies-youtube-walkthrough/scripts/capture_site.mjs"
  echo "  3. Run: .tools/venv/bin/python ossies-youtube-walkthrough/scripts/generate_audio.py"
  echo "  4. Run: .tools/venv/bin/python ossies-youtube-walkthrough/scripts/build_captions.py"
  echo "  5. Run: cd ossies-youtube-walkthrough && hyperframes render -o ../final-output/ossies-youtube-walkthrough.mp4"
else
  echo "NOTE: ./assets directory not found yet."
  echo "Download the Google Drive assets archive into $ROOT_DIR/assets/ and re-run ./scripts/setup.sh."
fi
