// Optional asset export after zola build. Run from the repository root.
const { chromium } = require("playwright-core");
const { execFileSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const { mkdtempSync, unlinkSync, rmdirSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

(async () => {
  const browser = await chromium.launch({ executablePath: process.argv[2] });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.route("https://**/*", route => route.abort());
    await page.goto(pathToFileURL("public/index.html").href);
    const title = await page.locator("#hero-title").textContent();
    const asset = path => pathToFileURL("static/" + path).href;
    await page.setContent(`<!doctype html>
      <style>
        body { margin: 0; text-align: center; background: var(--paper); color: var(--ink); }
        .brand { display: block; width: 158px; margin: 40px auto 28px; }
        h1 { font: 600 62px/1.04 var(--font); letter-spacing: -.045em;
             max-width: 820px; margin: 0 auto 48px; text-wrap: balance; }
        .dashboard { display: block; width: 1060px; margin: auto;
                     border-radius: var(--radius-card); box-shadow: var(--shadow-soft); }
      </style>
      <img class="brand" src="${asset("brand/logven-lockup.svg")}">
      <h1></h1>
      <img class="dashboard" src="${asset("images/captures/app-hero.webp")}">`);
    await page.addStyleTag({ path: "public/css/style.css" });
    await page.locator("h1").evaluate((el, text) => el.textContent = text, title);
    await page.screenshot({ path: "static/images/social/social-preview.png" });

    const dir = mkdtempSync(join(tmpdir(), "logven-icons-"));
    const frames = [];
    for (const size of [16, 32, 48, 180, 192, 512]) {
      const small = size < 180;
      await page.setViewportSize({ width: size, height: size });
      await page.setContent(`<body style="margin:0;display:grid;place-items:center;background:${small ? 'transparent' : 'white'}">
        <img width="${small ? size : Math.round(size * .64)}" src="${asset("favicon.svg")}">`);
      const path = small ? join(dir, size + ".png") : size === 180
        ? "static/apple-touch-icon.png" : `static/android-chrome-${size}x${size}.png`;
      await page.screenshot({ path, omitBackground: small });
      if (small) frames.push(path);
    }
    execFileSync("magick", [...frames, "static/favicon.ico"]);
    frames.forEach(path => unlinkSync(path));
    rmdirSync(dir);
  } finally {
    await browser.close();
  }
})();
