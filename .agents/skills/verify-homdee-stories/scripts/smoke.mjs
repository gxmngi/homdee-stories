import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";

async function run() {
  const [site, evidencePath] = process.argv.slice(2);
  assert(site && evidencePath, "Usage: node smoke.mjs <loopback-url> <evidence-directory>");
  const base = new URL(site);
  assert.equal(base.protocol, "http:");
  assert(["127.0.0.1", "localhost", "[::1]"].includes(base.hostname), "Use a local Next.js server");
  const prefix = process.env.HOMDEE_PLAYWRIGHT_PREFIX ?? process.cwd();
  const resolvePackage = createRequire(import.meta.url).resolve;
  const entry = resolvePackage("playwright-core", { paths: [prefix] });
  const { default: playwright } = await import(pathToFileURL(entry).href);
  const browser = await playwright.chromium.launch({
    channel: process.env.HOMDEE_BROWSER_CHANNEL ?? "chrome",
  });

  try {
    await mkdir(evidencePath, { recursive: true });
    const context = await browser.newContext({
      reducedMotion: "reduce",
      viewport: { width: 1280, height: 900 },
    });
    const page = await context.newPage();

    const home = await page.goto(base.href);
    assert.equal(home.status(), 200);
    await page.locator("main h1").first().waitFor();
    assert.match(await page.title(), /หน้าแรก|Homdee|หอมดี/iu);
    assert.equal(await page.locator('a[href="/workshop"]').count(), 0);
    await page.screenshot({ path: path.join(evidencePath, "home.png") });

    await page.locator('a[href="/articles"]:visible').first().click();
    await page.waitForURL((url) => url.pathname === "/articles");
    const article = page.locator('main a[href^="/articles/"]:visible').first();
    await article.waitFor();
    const articlePath = await article.getAttribute("href");
    assert.match(articlePath, /^\/articles\/[a-z0-9-]+$/u);
    await article.click();
    await page.waitForURL((url) => url.pathname === articlePath);
    const articleHeading = page.locator("main h1").first();
    await articleHeading.waitFor();
    assert((await articleHeading.innerText()).trim());
    assert((await page.locator("main p").allTextContents()).some((text) => text.trim().length > 30));
    console.log("PASS home → articles →", articlePath, "·", await articleHeading.innerText());

    const quizPage = await page.goto(new URL("/quiz", base).href);
    assert.equal(quizPage.status(), 200);
    const quiz = page.getByRole("region", { name: "แบบสำรวจโทนกลิ่น", exact: true });
    const question = quiz.getByRole("heading").first();
    const choice = quiz.getByRole("button").first();
    await question.waitFor();
    const firstQuestion = await question.innerText();
    const answered = new Set();

    for (let i = 0; i < 5; i += 1) {
      const current = await question.innerText();
      assert(!answered.has(current), "Each of the five answered questions must be distinct");
      answered.add(current);
      await choice.click();
      if (i < 4) {
        await quiz.getByText(current, { exact: true }).waitFor({ state: "hidden" });
        await question.waitFor();
      }
      console.log("PASS quiz choice", i + 1, "·", current);
    }

    const passport = page.getByRole("region", { name: "บัตร Scent Passport ของคุณ", exact: true });
    const result = passport.getByRole("heading", { name: "Fresh · โทนสดชื่น โปร่งโล่ง", exact: true });
    await result.waitFor();
    const recommendation = page.getByRole("link", { name: /เปิดอ่านเรื่องเล่านี้/u });
    assert.equal(await recommendation.getAttribute("href"), "/articles/understanding-natural-scent-notes");
    await page.screenshot({ path: path.join(evidencePath, "quiz-fresh-passport.png") });
    console.log("PASS quiz result ·", await result.innerText());

    await passport.getByRole("button", { name: "ทำแบบสำรวจอีกครั้ง", exact: true }).click();
    await quiz.getByRole("heading", { name: firstQuestion, exact: true }).waitFor();
    assert.equal(await passport.count(), 0);
    console.log("PASS quiz restart · question one");

    const workshop = await page.goto(new URL("/workshop", base).href);
    assert.equal(workshop.status(), 404);
    const registration = await context.request.post(new URL("/api/workshop-register", base).href, { data: {} });
    assert.equal(registration.status(), 404);
    assert.equal((await registration.json()).ok, false);
    console.log("PASS paused workshop · GET page 404 · POST registration 404");
  } finally {
    await browser.close();
  }
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
