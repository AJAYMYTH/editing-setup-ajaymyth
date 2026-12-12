import { createRequire } from "node:module";
import { existsSync, mkdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, "..");
const OUT = join(PROJECT_ROOT, "assets", "captures");
mkdirSync(OUT, { recursive: true });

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

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function snap(page, filename) {
  await page.screenshot({ path: join(OUT, filename) });
}

async function main() {
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: "new",
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-dev-shm-usage",
      "--font-render-hinting=none",
    ],
  });

  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 810, deviceScaleFactor: 2 });

    await page.setRequestInterception(true);
    page.on("request", (req) => {
      const url = req.url();
      const method = req.method();
      if (method === "POST" && url.includes("supabase.co")) {
        console.log("[INTERCEPTED POST]", url);
        return req.respond({
          status: 201,
          contentType: "application/json",
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "*",
          },
          body: JSON.stringify([{ id: "demo-preview-id" }]),
        });
      }
      if (method === "OPTIONS" && url.includes("supabase.co")) {
        return req.respond({
          status: 204,
          headers: {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
            "Access-Control-Allow-Headers": "*",
          },
        });
      }
      return req.continue();
    });

    console.log("Loading https://validation.ossies.in ...");
    await page.goto("https://validation.ossies.in", {
      waitUntil: "networkidle2",
      timeout: 45000,
    });
    await page.evaluate(() => document.fonts.ready);
    await sleep(1000);

    // 1. Feedback form exact flow
    await page.evaluate(() => {
      document.querySelector("#feedback")?.scrollIntoView({ behavior: "instant", block: "start" });
      window.scrollBy(0, -100);
    });
    await sleep(600);
    await snap(page, "05_feedback_empty.png");

    await page.evaluate(() => {
      const clickText = (text) => {
        const candidates = Array.from(document.querySelectorAll("#feedback button, #feedback label, #feedback span"));
        for (const el of candidates) {
          if (el.textContent?.trim() === text) {
            el.click();
            return true;
          }
        }
        return false;
      };
      clickText("Indie Developer");
      clickText("4 · Painful");
      clickText("Skill-matched role alerts (no spam)");
      clickText("Live Health Score & reply-time proof");
    });
    await sleep(500);
    await snap(page, "05_feedback_step12.png");

    // Scroll gently to keep steps 3-5, email, consent, submit button in view
    await page.evaluate(() => {
      document.querySelector("#feedback-notes")?.scrollIntoView({ behavior: "instant", block: "center" });
    });
    await sleep(400);

    await page.click("#feedback-notes");
    await page.type(
      "#feedback-notes",
      "Finding active repos where maintainers actually reply is tough. Weekly caps and Health Scores solve that.",
      { delay: 6 }
    );
    await page.click("#feedback-email");
    await page.type("#feedback-email", "alex.dev@example.com", { delay: 8 });
    await page.evaluate(() => {
      const cb = document.querySelector("#feedback-confirm-consent");
      if (cb && !cb.checked) cb.click();
    });
    await sleep(450);
    await snap(page, "05_feedback_filled.png");

    // Submit feedback
    await page.evaluate(() => {
      const btn = Array.from(document.querySelectorAll("#feedback button[type='submit']"))[0];
      if (btn) btn.click();
    });
    await sleep(1000);
    await page.evaluate(() => {
      document.querySelector("#feedback")?.scrollIntoView({ behavior: "instant", block: "start" });
      window.scrollBy(0, -80);
    });
    await sleep(500);
    await snap(page, "05_feedback_confirmed.png");

    // Reviews tab on homepage
    await page.evaluate(() => {
      const tab = document.querySelector("#tab-reviews") || Array.from(document.querySelectorAll("#feedback button")).find((b) => b.textContent?.trim() === "Reviews");
      if (tab) tab.click();
    });
    await sleep(600);
    await snap(page, "05_reviews_tab.png");

    // 2. /review/ exact flow
    console.log("Loading https://validation.ossies.in/review/ ...");
    await page.goto("https://validation.ossies.in/review/", {
      waitUntil: "networkidle2",
      timeout: 45000,
    });
    await page.evaluate(() => document.fonts.ready);
    await sleep(900);
    await snap(page, "06_review_empty.png");

    await page.click("#review-name");
    await page.type("#review-name", "Alex Rivera", { delay: 8 });
    await page.click("#review-email");
    await page.type("#review-email", "alex.dev@example.com", { delay: 8 });
    await page.click("#review-role");
    await page.type("#review-role", "Indie Maintainer", { delay: 8 });
    await page.click("#review-text");
    await page.type(
      "#review-text",
      "OSSIES fixes the signal-to-noise problem in open source. Weekly request caps, real Health Scores, and PR-verified proof will save maintainers hours every week.",
      { delay: 5 }
    );
    await page.evaluate(() => {
      const cb = document.querySelector("#review-confirm-consent");
      if (cb && !cb.checked) cb.click();
    });
    await sleep(450);
    await snap(page, "06_review_filled.png");

    // Submit review (triggers in-browser ML-KEM-768 + AES-256-GCM encryption + intercepted POST)
    await page.evaluate(() => {
      const btn = document.querySelector("form button[type='submit']");
      if (btn) btn.click();
    });
    await sleep(1600);
    await page.evaluate(() => window.scrollTo(0, 0));
    await sleep(400);
    await snap(page, "06_review_confirmed.png");

    console.log("All captures complete!");
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
