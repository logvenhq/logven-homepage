// Optional asset export after zola build. Run from the repository root. The share card is the homepage's
// own hero, photographed in the light theme; pass --social to refresh it alone and leave the icons.
const { chromium } = require("playwright-core");
const { execFileSync } = require("node:child_process");
const { pathToFileURL } = require("node:url");
const { mkdtempSync, unlinkSync, rmdirSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { join } = require("node:path");

(async () => {
  const browser = await chromium.launch({ executablePath: process.argv[2] });
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, colorScheme: "light", reducedMotion: "reduce" });
    const asset = path => pathToFileURL("static/" + path).href;
    const site = "https://logven.com/";
    await page.route("**/*", route => {
      const url = route.request().url();
      if (!url.startsWith(site)) return route.abort();
      const path = new URL(url).pathname;
      return route.fulfill({ path: join("public", path.endsWith("/") ? path + "index.html" : path) });
    });
    await page.goto(site);
    await page.locator(".s-hero--home").evaluate((hero, lockup) => {
      const brand = Object.assign(new Image(), { src: lockup, className: "card-brand" });
      hero.prepend(brand);
      return brand.decode();
    }, site + "brand/logven-lockup.svg");
    await page.addStyleTag({ content: `
      :root { --col: 1040px; }
      body { overflow: hidden; }
      .gnav, .skip-link, .s-hero__body, .s-hero .actions { display: none !important; }
      .s-hero.s-hero--home { padding-top: 52px; }
      .card-brand { display: block; width: 132px; margin-bottom: 30px; }
      .s-hero--home .s-hero__title { font-size: 60px; line-height: 1.08; }
      .s-hero .s-hero__shot { margin-top: 44px; }` });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "static/images/social/social-preview.png" });
    if (process.argv.includes("--social")) return;
    await page.unrouteAll();
    await page.route("https://**/*", route => route.abort());
    await page.goto(pathToFileURL("public/index.html").href);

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
