// Run against a local build with Playwright and Chromium available.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const origin = process.argv[2] ?? "";
assert.match(origin, /^http:\/\/127\.0\.0\.1:\d+$/);
const { chromium } = createRequire(import.meta.url)("playwright-core");
const ids = ["pizza", "daytime-moon", "barcos", "condensation", "ai", "0", "1", "2", "3"];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH });

try {
  for (const [width, reducedMotion] of [[1280, "no-preference"], [375, "reduce"]]) {
    const page = await browser.newPage({ viewport: {width, height: 810}, reducedMotion, hasTouch: width < 400 });
    const external = [], videos = [], errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.route("**/*", route => {
      const url = new URL(route.request().url());
      if (url.origin !== origin) {
        external.push(url.origin);
        return route.abort();
      }
      if (url.pathname.endsWith(".mp4")) videos.push(url.pathname);
      return route.continue();
    });
    await page.goto(origin);
    const carousel = page.getByRole("region", {name: "VidLash video examples"});
    await carousel.getByText("Made with VidLash", {exact:true}).waitFor();
    assert.equal(await carousel.getByRole("button", { name: /^Show example / }).count(), ids.length);
    await carousel.scrollIntoViewIfNeeded();
    const video = carousel.locator("video");
    const play = async (autoplay = false) => {
      if (!autoplay && await video.evaluate(v => v.paused))
        await carousel.getByRole("button", {name:"Play video",exact:true}).click();
      await page.waitForFunction(() => {
        const player = document.querySelector(".hv-card.is-active video");
        return player?.videoWidth > 0 && player.currentTime > 0 && !player.paused;
      }, undefined, { timeout: 10000 });
    };
    if (reducedMotion === "reduce") {
      assert(await video.evaluate(v => v.paused));
      assert.deepEqual(videos, []);
    }
    await play(reducedMotion !== "reduce");
    assert(await video.evaluate(v => v.muted));
    await carousel.getByRole("button", {name: "Unmute", exact: true}).click();
    assert(!(await video.evaluate(v => v.muted)));
    await carousel.getByRole("button", {name: "Mute", exact: true}).click();
    await carousel.getByRole("button", {name: "Pause video"}).click();
    assert(await video.evaluate(v => v.paused));
    for (const [index, id] of ids.entries()) {
      if (index) await carousel.getByRole("button", {name: "Next Short"}).click();
      await play();
      assert.equal(await video.count(), 1);
      assert.equal(new URL(await video.evaluate(v => v.currentSrc)).pathname, "/lesson-previews/" + id + ".mp4");
      await carousel.getByRole("button", {name: "Pause video"}).click();
    }
    await carousel.getByRole("button", {name: "Next Short"}).click();
    assert.equal(await video.getAttribute("src"), "/lesson-previews/pizza.mp4");
    const header = page.getByRole("banner");
    const start = header.getByRole("link", { name: "Start creating", exact: true });
    const destination = new URL(await start.getAttribute("href"));
    assert.equal(destination.pathname, "/");
    assert.equal(destination.hash, "#new");
    if (width < 400) await header.getByRole("button", { name: "Open navigation" }).click();
    const nav = header.getByRole("navigation", { name: "Main navigation" });
    for (const [label, href] of [["Examples", "#examples"], ["How it works", "#how"], ["Pricing", "#pricing"]]) {
      assert.equal(await nav.getByRole("link", { name: label, exact: true }).getAttribute("href"), href);
      assert.equal(await page.locator(href).count(), 1);
    }
    assert.equal(await header.getByRole("link", { name: "Sign in", exact: true }).count(), 0);
    if (width < 400) await header.getByRole("button", { name: "Close navigation" }).click();
    assert.equal(await page.getByText("Video format references", { exact: true }).count(), 0);
    assert.equal(await page.locator('a[href="/#characters"]').count(), 0);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.deepEqual(external, []);
    assert.deepEqual(errors, []);
    await page.close();
    console.log("PASS landing showcase at " + width + "px, originals, playback, sound, pause and the simplified header");
  }
} finally {
  await browser.close();
}
