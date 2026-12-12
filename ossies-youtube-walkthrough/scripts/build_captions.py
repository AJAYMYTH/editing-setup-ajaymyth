import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = json.loads((ROOT / "assets" / "voice" / "manifest.json").read_text())

VOICE_OFFSETS = {
    "ch01": 0.5,
    "ch02": 22.0,
    "ch03": 47.0,
    "ch04": 81.5,
    "ch05": 106.5,
    "ch06": 141.0,
}

DISPLAY_MAP = {
    "Ossees": "OSSIES",
    "ossees": "OSSIES",
    "Aussies": "OSSIES",
    "aussies": "ossies",
    "P-R": "PR",
    "P-Rs": "PRs",
}

KEEP_TOGETHER_PREV = {"validation", "dot", "aussies", "in", "slash", "M-L-Kem", "A-E-S", "256"}


def clean_phrase(words):
    raw = " ".join(DISPLAY_MAP.get(w["text"], w["text"]) for w in words)
    raw = re.sub(r"validation dot ossies dot in slash review", "validation.ossies.in/review", raw, flags=re.I)
    raw = re.sub(r"validation dot ossies dot in", "validation.ossies.in", raw, flags=re.I)
    raw = re.sub(r"ossies dot in", "ossies.in", raw, flags=re.I)
    raw = re.sub(r"\bslash review\b", "/review", raw, flags=re.I)
    raw = re.sub(r"M-L-Kem 7-6-8", "ML-KEM-768", raw)
    raw = re.sub(r"A-E-S 256 G-C-M", "AES-256-GCM", raw)
    raw = re.sub(r"M L K E M 768", "ML-KEM-768", raw)
    raw = re.sub(r"A E S 256 G C M", "AES-256-GCM", raw)
    raw = re.sub(r"100 percent", "100%", raw)
    return raw


def build_groups(chapter_ids, base_offset):
    groups = []
    for ch in MANIFEST:
        if ch["id"] not in chapter_ids:
            continue
        offset = VOICE_OFFSETS[ch["id"]] - base_offset
        words = ch["words"]
        buf = []
        for i, w in enumerate(words):
            buf.append(w)
            nxt = words[i + 1] if i + 1 < len(words) else None
            gap = (nxt["start"] - w["end"]) if nxt else 9.9
            hold_compound = (
                nxt is not None
                and (
                    (w["text"] in KEEP_TOGETHER_PREV - {"in"} and nxt["text"] in {"dot", "aussies", "in", "slash", "review", "7-6-8", "256", "G-C-M"})
                    or (w["text"] == "in" and nxt["text"] == "slash")
                )
            )
            if (not hold_compound and (len(buf) >= 6 or gap >= 0.22)) or nxt is None:
                start = round(offset + buf[0]["start"], 3)
                end = round(offset + buf[-1]["end"] + 0.12, 3)
                if nxt is not None:
                    next_start = round(offset + nxt["start"], 3)
                    if end > next_start - 0.02:
                        end = round(max(start + 0.25, next_start - 0.02), 3)
                text = clean_phrase(buf)
                groups.append({"start": start, "end": end, "text": text})
                buf = []
    return groups


def write_part(comp_id, filename, chapter_ids, base_offset):
    groups = build_groups(chapter_ids, base_offset)
    html_groups = []
    js_tweens = []

    for idx, g in enumerate(groups):
        gid = f"{comp_id}-{idx:03d}"
        dur = round(max(0.28, g["end"] - g["start"]), 3)
        safe_text = (
            g["text"]
            .replace("&", "&amp;")
            .replace("<", "&lt;")
            .replace(">", "&gt;")
        )
        html_groups.append(
            f'    <div id="{gid}" class="cap-group clip" data-start="{g["start"]}" data-duration="{dur}">'
            f'<span class="cap-pill">{safe_text}</span></div>'
        )
        fade_in = min(0.10, dur * 0.22)
        fade_out = min(0.10, dur * 0.22)
        js_tweens.append(
            f'    tl.fromTo("#{gid} .cap-pill", {{ opacity: 0, y: 5 }}, {{ opacity: 1, y: 0, duration: {fade_in:.3f}, ease: "power3.out" }}, {g["start"]});\n'
            f'    tl.to("#{gid} .cap-pill", {{ opacity: 0, duration: {fade_out:.3f}, ease: "power2.in" }}, {round(g["end"] - fade_out, 3)});'
        )

    out = f"""<template>
  <style>
    @font-face {{
      font-family: "Geist Variable";
      font-style: normal;
      font-weight: 100 900;
      src: url("assets/fonts/geist-latin-wght-normal.BgDaEnEv.woff2") format("woff2-variations");
    }}
    #root {{
      position: absolute;
      inset: 0;
      pointer-events: none;
    }}
    .cap-group {{
      position: absolute;
      left: 0;
      right: 0;
      bottom: 64px;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 0 180px;
      overflow: visible;
    }}
    .cap-pill {{
      display: inline-block;
      background: rgba(17, 17, 17, 0.92);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.22);
      border-radius: 999px;
      padding: 12px 28px;
      font-family: "Geist Variable", sans-serif;
      font-weight: 500;
      font-size: 32px;
      line-height: 1.28;
      letter-spacing: -0.01em;
      text-align: center;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.28);
      white-space: nowrap;
    }}
  </style>
  <div id="root" data-composition-id="{comp_id}" data-width="1920" data-height="1080">
{chr(10).join(html_groups)}
  </div>
  <script>
    const tl = gsap.timeline({{ paused: true }});
{chr(10).join(js_tweens)}
    window.__timelines["{comp_id}"] = tl;
  </script>
</template>
"""
    (ROOT / "compositions" / filename).write_text(out)
    print(f"Wrote {len(groups)} groups to {filename}")


def main():
    write_part("captions-a", "captions-a.html", {"ch01", "ch02", "ch03"}, 0.0)
    write_part("captions-b", "captions-b.html", {"ch04", "ch05", "ch06"}, 81.0)


if __name__ == "__main__":
    main()
