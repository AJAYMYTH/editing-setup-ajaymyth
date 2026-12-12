# Video Editing Workspace (`video-edits`)

Before planning or executing any video edit in this workspace:

1. **Inspect `assets/` first**:
   - Read `assets/README_FOR_AI_EDITOR.md` and `assets/_design_recipes.json` for light-theme visual rules, survival-based curation (only prefixes present on disk in `assets/9x16_vertical/`, `assets/16x9_widescreen/`, and `assets/motion_examples_mp4/` are approved), and safe zones.
   - Check `assets/B rolls/` and `assets/sound_effects/` for reusable media.
   - For Eclipse-style moving poster shorts, read `skills/eclipse/SKILL.md` (and `assets/reference/style.md`, `assets/reference/guardrails.json`).
2. **Use installed skills in `skills/`**:
   - `skills/eclipse/` (`node /home/ajay/video-edits/skills/eclipse/scripts/eclipse.mjs`)
   - `skills/video-use/` (`uv run` / `.venv/bin/python helpers/...`)
   - `skills/hyperframes/`, `skills/hyperframes-cli/`, `skills/remotion-to-hyperframes/`, `skills/media-use/`, etc.
   - `skills/remotion-best-practices/`, `skills/remotion-captions/`, `skills/remotion-render/`, etc.
   - `skills/video-utilities/` (local CLI tools: `whisper`, `ffmpeg`, `ffprobe`, `auto-editor`, `scenedetect`, `yt-dlp`, `edge-tts`, `faster-whisper`, `moviepy`)
3. **Outputs & Logs**:
   - Save finished videos to `final-output/`.
   - Save run/render/check logs to `logs/`.
