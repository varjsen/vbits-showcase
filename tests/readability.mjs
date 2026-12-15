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

async function settle(page) {
  await page.evaluate(async () => {
    const finite = document.getAnimations().filter((animation) => {
      const iterations = animation.effect?.getTiming?.().iterations;
      return iterations !== Infinity;
    });
    await Promise.all(finite.map((animation) => animation.finished));
  });
}

async function inspect(page, selector) {
  return page.evaluate((sel) => {
    const locateInner = (target) => {
      if (target && typeof target === "object") {
        const scope = target.root ? document.querySelector(target.root) : document;
        const article = scope?.querySelectorAll("article")[target.article];
        if (!article) return null;
        if (target.part === "summary") return article.querySelectorAll("p")[1] ?? null;
        return article.querySelector(target.part);
      }
      return document.querySelector(target);
    };
    const element = locateInner(sel);
    if (!element) return { missing: true };

    const channel = (c) => {
      const s = c / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    };
    const luminance = ([r, g, b]) => 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
    const contrast = (fg, bg) => {
      const lighter = Math.max(luminance(fg), luminance(bg));
      const darker = Math.min(luminance(fg), luminance(bg));
      return (lighter + 0.05) / (darker + 0.05);
    };

    const swatch = document.createElement("canvas");
    swatch.width = 1;
    swatch.height = 1;
    const context = swatch.getContext("2d", { colorSpace: "srgb" });
    const style = getComputedStyle(element);
    context.fillStyle = "#000";
    context.fillRect(0, 0, 1, 1);
    context.fillStyle = style.color;
    context.fillRect(0, 0, 1, 1);
    const pixel = context.getImageData(0, 0, 1, 1).data;
    const painted = [pixel[0], pixel[1], pixel[2]];

    let opacity = 1;
    let node = element;
    while (node && node.nodeType === 1) {
      opacity *= Number(getComputedStyle(node).opacity);
      node = node.parentElement;
    }
    return {
      text: element.textContent?.trim().slice(0, 80),
      opacity,
      transform: style.transform,
      color: style.color,
      painted,
      contrast: contrast(painted, [0, 0, 0]),
    };
  }, selector);
}

async function check(page, label, selector) {
  await page.evaluate((sel) => {
    document.documentElement.style.scrollBehavior = "auto";
    const scope =
      sel && typeof sel === "object" && sel.root ? document.querySelector(sel.root) : document;
    const element =
      sel && typeof sel === "object"
        ? sel.part === "summary"
          ? scope?.querySelectorAll("article")[sel.article]?.querySelectorAll("p")[1]
          : scope?.querySelectorAll("article")[sel.article]?.querySelector(sel.part)
        : document.querySelector(sel);
    element?.scrollIntoView({ block: "center", behavior: "instant" });
  }, selector);
  await settle(page);
  const result = await inspect(page, selector);
  if (result.missing) {
    note(`${label}: missing ${selector}`);
    return;
  }
  if (result.opacity < 0.99) {
    note(`${label}: opacity ${result.opacity} on "${result.text}"`);
  }
  if (result.transform !== "none") {
    note(`${label}: transform ${result.transform} on "${result.text}"`);
  }
  if (result.contrast < 7.5) {
    note(
      `${label}: contrast ${result.contrast.toFixed(2)} color ${result.color} painted ${result.painted} on "${result.text}"`,
    );
  } else {
    console.log(`ok ${label} contrast ${result.contrast.toFixed(2)} opacity ${result.opacity}`);
  }
}

const viewports = [
  { name: "desktop", width: 1280, height: 800 },
  { name: "mobile", width: 390, height: 844 },
];

for (const viewport of viewports) {
  const page = await browser.newPage({ viewport });
  await page.goto(`${origin}/`, { waitUntil: "domcontentloaded" });
  await page.evaluate(() => document.fonts.ready);
  await settle(page);

  const count = await page.locator("#datasets article h4").count();
  if (count !== 3) note(`${viewport.name}: expected 3 featured catalog entries, found ${count}`);

  for (let index = 0; index < count; index += 1) {
    await check(page, `${viewport.name} card ${index + 1} title`, {
      article: index,
      part: "h4",
      root: "#datasets",
    });
    await check(page, `${viewport.name} card ${index + 1} summary`, {
      article: index,
      part: "summary",
      root: "#datasets",
    });
  }

  const names = await page.locator("#datasets article h4").allTextContents();
  const normalized = names.map((name) => name.replace(/\s+/g, " ").trim().toLowerCase());
  const featured = ["bank and card transactions", "fraud scenarios", "healthcare records"];
  for (const name of featured) {
    if (!normalized.includes(name)) note(`${viewport.name}: missing featured dataset "${name}"`);
  }
  const flagshipName = await page.locator("#company-in-a-box h3").innerText();
  if (!/company in a box/i.test(flagshipName)) {
    note(`${viewport.name}: environment heading is "${flagshipName}"`);
  }
  const lineOrder = await page.evaluate(() => {
    const ids = ["products", "datasets", "environments", "company-in-a-box", "custom"];
    const nodes = ids.map((id) => document.getElementById(id));
    if (nodes.some((node) => !node)) return false;
    for (let index = 0; index < nodes.length - 1; index += 1) {
      const following = nodes[index].compareDocumentPosition(nodes[index + 1]);
      if ((following & Node.DOCUMENT_POSITION_FOLLOWING) === 0) return false;
    }
    return true;
  });
  if (!lineOrder) {
    note(`${viewport.name}: product sections are out of order`);
  }
  const lineNames = await page.locator("#products h3").allTextContents();
  for (const name of ["Synthetic datasets", "Training and evaluation", "Custom solutions"]) {
    if (!lineNames.some((line) => line.replace(/\s+/g, " ").trim().toLowerCase() === name.toLowerCase())) {
      note(`${viewport.name}: missing product line "${name}"`);
    }
  }
  const sampleZip = page.locator(
    'a[href="/samples/vbits_western_asphalt_sample_ITD_2025-2026.zip"]',
  );
  if ((await sampleZip.count()) !== 1) {
    note(`${viewport.name}: asphalt sample link is missing`);
  }
  const sampleCta = await page.locator('#company-in-a-box a[href="#request"]').innerText();
  if (!/request the 10-task sample/i.test(sampleCta)) {
    note(`${viewport.name}: missing the 10-task sample CTA`);
  }
  if ((await page.locator("#company-in-a-box a[href*='datarade']").count()) !== 0) {
    note(`${viewport.name}: company in a box links to Datarade`);
  }
  if (/\$\s*\d/.test(await page.locator("#company-in-a-box").innerText())) {
    note(`${viewport.name}: company in a box shows a price`);
  }
  await check(page, `${viewport.name} flagship title`, "#company-in-a-box h3");
  await check(page, `${viewport.name} flagship summary`, "#company-in-a-box p");
  const hero = await page.locator("section").first().innerText();
  if (/customer support|instruction set/i.test(hero)) {
    note(`${viewport.name}: hero still headlines the AI training text`);
  }
  if (/company in a box|synthetic compan/i.test(hero)) {
    note(`${viewport.name}: hero still leads with company in a box`);
  }
  if (!/ai solutions/i.test(hero) || !/build, train, and evaluate ai/i.test(hero)) {
    note(`${viewport.name}: hero does not present vbits as AI solutions`);
  }
  const title = await page.title();
  if (!/vbits — ai solutions/i.test(title)) {
    note(`${viewport.name}: title is "${title}"`);
  }
  const options = await page.locator('#request select[name="data_type"] option').allTextContents();
  const optionText = options.map((option) => option.trim());
  if (optionText[1] !== "Synthetic datasets") {
    note(`${viewport.name}: request form does not lead with Synthetic datasets`);
  }
  for (const name of [
    "Synthetic datasets",
    "Bank and card transactions",
    "Fraud scenarios",
    "Healthcare records",
    "Training and evaluation",
    "Company in a box",
    "Custom solutions",
    "Public-record data feed",
    "AI training text",
  ]) {
    if (!optionText.includes(name)) note(`${viewport.name}: request form missing "${name}"`);
  }
  if (optionText.some((option) => /customer support|instruction/i.test(option))) {
    note(`${viewport.name}: request form still offers support or instruction wording`);
  }

  await check(page, `${viewport.name} request heading`, "#request-heading");
  await check(page, `${viewport.name} request notice`, "#request .notice");
  await page.close();

  const privacy = await browser.newPage({ viewport });
  await privacy.goto(`${origin}/privacy`, { waitUntil: "domcontentloaded" });
  await privacy.evaluate(() => document.fonts.ready);
  await settle(privacy);
  await check(privacy, `${viewport.name} privacy heading`, "#privacy-heading");
  await check(privacy, `${viewport.name} privacy effective date`, "#privacy-effective");
  const effective = await privacy.locator("#privacy-effective").textContent();
  if (!effective?.includes("Effective date: October 8, 2026")) {
    note(`${viewport.name}: privacy page is missing the effective date line`);
  }
  const mailto = await privacy.locator('a[href="mailto:info@vbits.shop"]').count();
  if (mailto < 1) {
    note(`${viewport.name}: privacy page is missing mailto:info@vbits.shop`);
  }
  await privacy.close();
}

await browser.close();
server.close();

if (failures.length) {
  console.error(`\n${failures.length} readability check(s) failed`);
  process.exit(1);
}
console.log("\nreadability checks passed");
