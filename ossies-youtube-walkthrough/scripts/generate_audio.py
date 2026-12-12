import asyncio
import json
import os
import shutil
import subprocess
from pathlib import Path
import edge_tts

ROOT = Path(__file__).resolve().parent.parent
VOICE_DIR = ROOT / "assets" / "voice"
VOICE_DIR.mkdir(parents=True, exist_ok=True)

FFMPEG = shutil.which("ffmpeg") or os.path.expanduser("~/.local/bin/ffmpeg")
FFPROBE = shutil.which("ffprobe") or os.path.expanduser("~/.local/bin/ffprobe")

VOICE = "en-US-AndrewMultilingualNeural"
RATE = "+2%"

CHAPTERS = [
    {
        "id": "ch01",
        "title": "01 · Hook & Intro",
        "text": (
            "Open source doesn't have a code shortage. It has a matchmaking problem. "
            "Today, let's walk through Aussies from aussies dot in, on our validation site "
            "at validation dot aussies dot in: "
            "what we're building, why maintainers and contributors need it, "
            "and how you can submit feedback, leave an encrypted review, "
            "apply for the Version 1 beta, and subscribe for updates."
        ),
    },
    {
        "id": "ch02",
        "title": "02 · What is OSSIES?",
        "text": (
            "Aussies is a GitHub-native community layer that matches active open-source projects "
            "with vetted contributors. It does not replace GitHub Issues or Pull Requests. "
            "GitHub stays your single source of truth. "
            "Aussies reads only public repository metadata, open issues, and merged P-R events—"
            "never private repos—and it is 100 percent free for contributors."
        ),
    },
    {
        "id": "ch03",
        "title": "03 · Why You Need It",
        "text": (
            "Here is why you need it. A solo maintainer with two hours a week posts for help, "
            "and gets 14 drive-by replies and 3 stale issue claims. "
            "Meanwhile, a student spends all Saturday on a repo that has been silent for four months. "
            "Aussies fixes both sides: structured join requests with weekly caps and 30-day expiry, "
            "skill-targeted alerts so Frontend roles only ping Frontend builders, "
            "live Health Scores with median reply times, "
            "and an Aussies Score earned strictly from merged P-Rs—never vanity stars or Sparks."
        ),
    },
    {
        "id": "ch04",
        "title": "04 · Submit Feedback & Apply for Beta",
        "text": (
            "Right now we're validating Aussies before Version 1. "
            "Scroll to the Feedback section, tell us your role, rate how painful this problem is for you, "
            "choose your pricing fit, pick the features you'd rely on, "
            "and be honest about what would hold you back. "
            "Drop your email in the early-access field to apply for the Version 1 Beta invite, "
            "check the Privacy Policy and Terms box, and click Send feedback."
        ),
    },
    {
        "id": "ch05",
        "title": "05 · Submit an Encrypted Review",
        "text": (
            "Want to leave a deeper review or testimonial? "
            "Switch to the Reviews tab, or open validation dot aussies dot in slash review. "
            "Enter your name, email, optional role, and an honest review between 20 and 1,000 characters. "
            "Before anything leaves your browser, your review and email are encrypted end-to-end "
            "with post-quantum M-L-Kem 7-6-8 and A-E-S 256 G-C-M. "
            "Submitting also reserves your Version 1 Beta invite while keeping your email strictly private."
        ),
    },
    {
        "id": "ch06",
        "title": "06 · Newsletter & Community Outro",
        "text": (
            "Finally, scroll to the footer to subscribe for Version 1 invites, release notes, "
            "and open-source highlights—and join us on GitHub, X, Instagram, or Discord. "
            "Visit aussies dot in or validation dot aussies dot in today, "
            "and help us build open-source matchmaking that respects your time."
        ),
    },
]


def probe_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            FFPROBE,
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


async def synth_one(ch: dict) -> dict:
    raw_mp3 = VOICE_DIR / f"{ch['id']}_raw.mp3"
    norm_wav = VOICE_DIR / f"{ch['id']}.wav"
    meta_json = VOICE_DIR / f"{ch['id']}.json"

    if norm_wav.exists() and meta_json.exists():
        return json.loads(meta_json.read_text())

    words = []
    last_err = None
    for attempt in range(5):
        words = []
        try:
            communicate = edge_tts.Communicate(
                ch["text"], VOICE, rate=RATE, boundary="WordBoundary"
            )
            with open(raw_mp3, "wb") as f:
                async for chunk in communicate.stream():
                    if chunk["type"] == "audio":
                        f.write(chunk["data"])
                    elif chunk["type"] == "WordBoundary":
                        start_s = chunk["offset"] / 10_000_000.0
                        dur_s = chunk["duration"] / 10_000_000.0
                        words.append(
                            {
                                "text": chunk["text"],
                                "start": round(start_s, 3),
                                "end": round(start_s + dur_s, 3),
                            }
                        )
            last_err = None
            break
        except Exception as e:
            last_err = e
            print(f"Retry {attempt + 1} for {ch['id']} after error: {e}")
            await asyncio.sleep(2.0 * (attempt + 1))

    if last_err is not None:
        raise last_err

    subprocess.run(
        [
            FFMPEG,
            "-y",
            "-i",
            str(raw_mp3),
            "-af",
            "highpass=f=80,acompressor=threshold=-20dB:ratio=2.5:attack=10:release=120,loudnorm=I=-14:TP=-1.0:LRA=7",
            "-ar",
            "44100",
            "-ac",
            "1",
            str(norm_wav),
        ],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    dur = probe_duration(norm_wav)
    info = {
        "id": ch["id"],
        "title": ch["title"],
        "wav": f"assets/voice/{ch['id']}.wav",
        "duration": round(dur, 3),
        "words": words,
    }
    meta_json.write_text(json.dumps(info, indent=2))
    return info


async def main():
    manifest = []
    for ch in CHAPTERS:
        info = await synth_one(ch)
        manifest.append(info)
        print(f"{info['id']}: {info['duration']}s, {len(info['words'])} words")
        await asyncio.sleep(1.5)
    (VOICE_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2))
    print("Saved voice manifest!")


if __name__ == "__main__":
    asyncio.run(main())
