import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, "..");
const WORKSPACE_ROOT = resolve(PROJECT_ROOT, "..");
const OUT_DIR = join(WORKSPACE_ROOT, "final-output");

mkdirSync(OUT_DIR, { recursive: true });

const puppeteerPath = [
  process.env.HYPERFRAMES_PUPPETEER_PATH,
  join(process.env.HOME || "", ".local/node/lib/node_modules/hyperframes/node_modules/puppeteer-core"),
  "/usr/local/lib/node_modules/hyperframes/node_modules/puppeteer-core",
].find((p) => p && existsSync(p));
const puppeteer = puppeteerPath ? require(puppeteerPath) : require("puppeteer-core");

const CHROME_PATH =
  process.env.HYPERFRAMES_BROWSER_PATH ||
  join(
    process.env.HOME || "",
    ".cache/hyperframes/chrome/chrome-headless-shell/linux-158.0.8127.107/chrome-headless-shell-linux64/chrome-headless-shell"
  );

const toDataUri = (path, mime) =>
  `data:${mime};base64,${readFileSync(path).toString("base64")}`;

const logoSvg = readFileSync(
  join(PROJECT_ROOT, "assets/brand/ossies-logo-white.svg"),
  "utf8"
);
const heroData = toDataUri(
  join(PROJECT_ROOT, "assets/captures/01_hero_a.png"),
  "image/png"
);
const fontDisplay = toDataUri(
  join(PROJECT_ROOT, "assets/fonts/bricolage-grotesque-latin-wght-normal.DLoelf7F.woff2"),
  "font/woff2"
);
const fontBody = toDataUri(
  join(PROJECT_ROOT, "assets/fonts/geist-latin-wght-normal.BgDaEnEv.woff2"),
  "font/woff2"
);
const fontMono = toDataUri(
  join(PROJECT_ROOT, "assets/fonts/geist-mono-latin-wght-normal.XN7g48iV.woff2"),
  "font/woff2"
);

const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: "Bricolage Grotesque Variable";
    font-style: normal;
    font-weight: 200 800;
    src: url("${fontDisplay}") format("woff2-variations");
  }
  @font-face {
    font-family: "Geist Variable";
    font-style: normal;
    font-weight: 100 900;
    src: url("${fontBody}") format("woff2-variations");
  }
  @font-face {
    font-family: "Geist Mono Variable";
    font-style: normal;
    font-weight: 100 900;
    src: url("${fontMono}") format("woff2-variations");
  }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    width: 1280px;
    height: 720px;
    background: #111111;
    color: #ffffff;
    overflow: hidden;
    position: relative;
    font-family: "Geist Variable", sans-serif;
  }
  .bg-grid {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .bg-vignette {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(circle at 24% 48%, rgba(255,255,255,0.06) 0%, transparent 55%),
      radial-gradient(circle at 78% 50%, rgba(109,29,43,0.16) 0%, transparent 52%);
  }
  .left {
    position: absolute;
    left: 68px;
    top: 56px;
    bottom: 58px;
    width: 556px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .logo-wrap svg {
    width: 224px;
    height: auto;
    display: block;
  }
  .copy-block {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .headline {
    font-family: "Bricolage Grotesque Variable", sans-serif;
    font-size: 98px;
    font-weight: 800;
    line-height: 0.94;
    letter-spacing: -0.042em;
    color: #ffffff;
  }
  .sub {
    font-family: "Geist Variable", sans-serif;
    font-size: 29px;
    font-weight: 500;
    line-height: 1.28;
    letter-spacing: -0.015em;
    color: #e5e5e5;
  }
  .cta-row {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: #ffffff;
    color: #111111;
    font-family: "Geist Mono Variable", monospace;
    font-size: 24px;
    font-weight: 700;
    padding: 14px 30px;
    border-radius: 999px;
    letter-spacing: -0.02em;
    box-shadow: 0 12px 32px rgba(0,0,0,0.42);
  }
  .pill-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: #6d1d2b;
    display: inline-block;
  }
  .right-card {
    position: absolute;
    right: 60px;
    top: 66px;
    width: 566px;
    height: 588px;
    background: #f7f3eb;
    border-radius: 22px;
    border: 2px solid rgba(255,255,255,0.88);
    overflow: hidden;
    box-shadow:
      0 36px 80px rgba(0,0,0,0.65),
      0 0 0 1px rgba(255,255,255,0.08);
    display: flex;
    flex-direction: column;
  }
  .chrome {
    height: 44px;
    background: #181818;
    color: #e5e5e5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
    font-family: "Geist Mono Variable", monospace;
    font-size: 16px;
    font-weight: 500;
    flex-shrink: 0;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .dots {
    display: flex;
    gap: 7px;
  }
  .dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #525252;
  }
  .diagram-viewport {
    position: relative;
    flex: 1;
    background: #f5f2e9;
    overflow: hidden;
  }
  /* Crop cleanly onto the isometric hub diagram on the right half of 01_hero_a.png (1920x1080), clearing top navbar shadow */
  .diagram-viewport img {
    position: absolute;
    width: 1520px;
    height: 855px;
    left: -808px;
    top: -198px;
    display: block;
    max-width: none;
  }
  .card-footer {
    height: 68px;
    background: #ffffff;
    border-top: 1.5px solid rgba(17,17,17,0.12);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 0 24px;
    font-family: "Geist Mono Variable", monospace;
    font-size: 19px;
    font-weight: 600;
    color: #111111;
    letter-spacing: -0.02em;
    flex-shrink: 0;
  }
  .sep {
    color: #666666;
    font-weight: 400;
  }
</style>
</head>
<body>
  <div class="bg-grid"></div>
  <div class="bg-vignette"></div>

  <div class="left">
    <div class="logo-wrap">${logoSvg}</div>
    <div class="copy-block">
      <div class="headline">STOP<br/>WASTING<br/>PRs.</div>
      <div class="sub">Open-source matchmaking, fixed.</div>
    </div>
    <div class="cta-row">
      <div class="pill"><span class="pill-dot"></span><span>ossies.in · V1 Beta</span></div>
    </div>
  </div>

  <div class="right-card">
    <div class="chrome">
      <div class="dots">
        <div class="dot"></div>
        <div class="dot"></div>
        <div class="dot"></div>
      </div>
      <div>validation.ossies.in</div>
      <div style="width: 44px;"></div>
    </div>
    <div class="diagram-viewport">
      <img src="${heroData}" alt="OSSIES Role & Repo Matching Diagram" />
    </div>
    <div class="card-footer">
      <span>Merged PRs Only</span>
      <span class="sep">·</span>
      <span>Live Repo Health</span>
    </div>
  </div>
</body>
</html>`;

async function main() {
  const b = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    args: ["--no-sandbox", "--disable-setuid-sandbox"],
  });
  try {
    const p = await b.newPage();
    await p.setViewport({ width: 1280, height: 720, deviceScaleFactor: 1 });
    await p.setContent(html, { waitUntil: "load" });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: join(OUT_DIR, "ossies-youtube-thumbnail.png") });
    console.log("Saved thumbnail!");
  } finally {
    await b.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
