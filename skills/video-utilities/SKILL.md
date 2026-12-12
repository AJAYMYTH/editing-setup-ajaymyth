---
name: video-utilities
description: Local AI video editing CLI and Python utilities installed in this workspace (Whisper, faster-whisper, FFmpeg, FFprobe, yt-dlp, PySceneDetect, auto-editor, edge-tts, moviepy, pydub, librosa) plus workspace folder conventions (assets/, skills/, final-output/, logs/). Use whenever editing videos, transcribing audio, cutting silences, detecting scenes, downloading references, or rendering to final-output/.
---

# Local AI Video Editing Utilities

## Workspace Layout

- `assets/` — Curated editing style guides (`README_FOR_AI_EDITOR.md`, `_design_recipes.json`), `9x16_vertical/` and `16x9_widescreen/` stills, `motion_examples_mp4/`, `B rolls/`, `sound_effects/`, and the Eclipse skill assets (`scripts/`, `art/`, `examples/`, `reference/`, `template/`).
- `skills/` — Installed AI editing skills (`eclipse`, `video-use`, `hyperframes*`, `remotion-*`, `video-utilities`).
- `final-output/` — Destination for final rendered videos.
- `logs/` — Setup, verification, and render logs.
- `.tools/venv/` — Shared Python 3.12 virtual environment (`faster-whisper`, `moviepy`, `pydub`, `librosa`, `soundfile`, `opencv-python-headless`, `pillow`, `numpy`, `matplotlib`, `edge-tts`, `srt`, `webvtt-py`, `onnxruntime`).
- `.tools/remotion/` — Remotion 4 workspace with Chromium Headless Shell pre-installed.

## Installed CLI Tools (`~/.local/bin`)

- **FFmpeg & FFprobe**: `ffmpeg`, `ffprobe` (static GPL build with `libx264`, `libx265`, `libass`, `freetype`, `harfbuzz`, `fontconfig`, `libsvtav1`, `libvpx`, `libwebp`, `librubberband`, `libvidstab`, `loudnorm`).
- **Whisper (OpenAI)**: `whisper <file> --model small.en --output_format json` (and `srt`, `vtt`, `txt`).
- **faster-whisper (Python)**: `/home/ajay/video-edits/.tools/venv/bin/python -c "from faster_whisper import WhisperModel; ..."` (fast CPU `int8` transcription with word-level timestamps).
- **auto-editor**: `auto-editor <input.mp4> -o <output.mp4>` (automatic silence / dead-air jump-cutting).
- **PySceneDetect**: `scenedetect -i <input.mp4> detect-adaptive list-scenes` (shot boundary detection and scene splitting).
- **yt-dlp**: `yt-dlp <url>` (download reference footage or audio).
- **HyperFrames**: `hyperframes` (HTML/CSS/GSAP to deterministic MP4 renderer with Chromium).
- **Remotion**: `remotion` / `npx remotion` (React-based programmatic video engine with Chromium Headless Shell).
- **Edge TTS**: `/home/ajay/video-edits/.tools/venv/bin/edge-tts` (free neural TTS voiceovers).
- **Eclipse**: `node /home/ajay/video-edits/skills/eclipse/scripts/eclipse.mjs <cmd>` (uses `~/.eclipse/venv` + `faster-whisper` + `kokoro-onnx` + `isnet.onnx` + `hyperframes`).
- **video-use**: `/home/ajay/video-edits/skills/video-use/.venv/bin/python /home/ajay/video-edits/skills/video-use/helpers/<script>.py` (note: `transcribe.py` uses ElevenLabs Scribe if `ELEVENLABS_API_KEY` is set in `skills/video-use/.env`; for offline free transcription, use `whisper` or `faster-whisper`).
