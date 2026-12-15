import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { chromium } from "playwright-core";

const root = new URL("../out/", import.meta.url).pathname;
const chrome = process.env.CHROME_PATH || "/usr/local/bin/google-chrome";

const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".png": "image/png",
  ".txt": "text/plain",
  ".xml": "application/xml",
};

const server = createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? "/", "http://127.0.0.1");
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.endsWith("/")) pathname += "index.html";
    const safe = normalize(pathname).replace(/^(\.\.[/\\])+/, "");
    let file = join(root, safe);
    const htmlFile = extname(file) ? file : `${file}.html`;
    try {
      await stat(htmlFile);
      file = htmlFile;
    } catch {
      const info = await stat(file);
      if (info.isDirectory()) file = join(file, "index.html");
    }
    const body = await readFile(file);
    res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404, { "content-type": "text/plain" });
    res.end("not found");
  }
});

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const origin = `http://127.0.0.1:${port}`;

const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
  args: ["--no-sandbox"],
});

const failures = [];
function note(message) {
  failures.push(message);
  console.error("FAIL", message);
}

async function openMenu(page) {
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.locator("#site-menu").waitFor({ state: "visible" });
  await page.evaluate(async () => {
    const finite = document.getAnimations().filter((animation) => {
      const iterations = animation.effect?.getTiming?.().iterations;
      return iterations !== Infinity;
    });
    await Promise.all(finite.map((animation) => animation.finished));
  });
}

async function menuCovers(page, label) {
  const result = await page.evaluate(() => {
    const menu = document.querySelector("#site-menu");
    const rect = menu.getBoundingClientRect();
    const style = getComputedStyle(menu);
    let opacity = 1;
    let node = menu;
    while (node) {
      opacity *= Number(getComputedStyle(node).opacity);
      node = node.parentElement;
    }
    const point = document.elementFromPoint(24, window.innerHeight - 48);
    const swatch = document.createElement("canvas");
    swatch.width = 1;
    swatch.height = 1;
    const context = swatch.getContext("2d", { colorSpace: "srgb" });
    context.fillStyle = "#fff";
    context.fillRect(0, 0, 1, 1);
    context.fillStyle = style.backgroundColor;
    context.fillRect(0, 0, 1, 1);
    const pixel = context.getImageData(0, 0, 1, 1).data;
    return {
      height: rect.height,
      top: rect.top,
      viewport: window.innerHeight,
      background: style.backgroundColor,
      painted: [pixel[0], pixel[1], pixel[2]],
      opacity,
      hit: point ? point.closest("#site-menu") != null : false,
    };
  });
  if (result.height < result.viewport - 1 || result.top > 1) {
    note(`${label}: menu is ${result.height}px at y=${result.top}, viewport ${result.viewport}`);
  }
  if (result.painted.some((channel) => channel > 8)) {
    note(`${label}: menu background ${result.background} painted ${result.painted}`);
  }
  if (result.opacity < 0.99) {
    note(`${label}: menu opacity is ${result.opacity}`);
  }
  if (!result.hit) {
    note(`${label}: page content shows through the open menu`);
  } else {
    console.log(`ok ${label} covers ${result.height}px background ${result.painted.join(",")}`);
  }
}

const zipResponse = await fetch(
  `${origin}/samples/vbits_western_asphalt_sample_ITD_2025-2026.zip`,
);
if (!zipResponse.ok) note("sample zip URL did not respond");
const zipBytes = (await zipResponse.arrayBuffer()).byteLength;
if (zipBytes < 1000) note(`sample zip is too small (${zipBytes} bytes)`);

const viewports = [
  { name: "390x844", width: 390, height: 844 },
  { name: "375x667", width: 375, height: 667 },
];

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
  await page.goto(`${origin}/`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 360);
    const finite = document.getAnimations().filter((animation) => {
      const iterations = animation.effect?.getTiming?.().iterations;
      return iterations !== Infinity;
    });
    await Promise.all(finite.map((animation) => animation.finished));
  });
  const heroTop = await page.evaluate(() => document.querySelector("h1").getBoundingClientRect().top);
  await openMenu(page);
  await menuCovers(page, viewport.name);
  await page.mouse.wheel(0, 900);
  const lockedTop = await page.evaluate(() => document.querySelector("h1").getBoundingClientRect().top);
  if (Math.abs(lockedTop - heroTop) > 1) {
    note(`${viewport.name}: page scrolled while the menu was open (${heroTop} -> ${lockedTop})`);
  }

  await page.keyboard.press("Escape");
  if (await page.locator("#site-menu").count()) {
    note(`${viewport.name}: Escape left the menu open`);
  }
  const restored = await page.evaluate(() => window.scrollY);
  if (Math.abs(restored - 360) > 2) {
    note(`${viewport.name}: scroll did not restore after close (${restored})`);
  }

  await openMenu(page);
  await page.getByRole("button", { name: "Close menu" }).click();
  if (await page.locator("#site-menu").count()) {
    note(`${viewport.name}: X button left the menu open`);
  }

  await openMenu(page);
  await page.locator("#site-menu").getByRole("link", { name: "Products" }).click();
  if (await page.locator("#site-menu").count()) {
    note(`${viewport.name}: link tap left the menu open`);
  }
  await page.close();
}

const desktop = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 });
await desktop.goto(`${origin}/`, { waitUntil: "domcontentloaded" });
if (await desktop.getByRole("button", { name: "Open menu" }).count()) {
  note("desktop: hamburger is visible");
}
if ((await desktop.getByRole("navigation", { name: "Primary" }).getByRole("link").count()) !== 3) {
  note("desktop: primary nav is missing");
}
if (await desktop.locator("#site-menu").count()) {
  note("desktop: mobile menu is in the page");
} else {
  console.log("ok desktop nav unchanged");
}
await desktop.close();

await browser.close();
server.close();

if (failures.length) {
  console.error(`\n${failures.length} menu check(s) failed`);
  process.exit(1);
}
console.log("\nmenu checks passed");
