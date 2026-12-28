// Takes the screenshots used in the docs from a Pintheon preview, which shows
// the admin page on sample data with no login and no network.
//
//   1. In the pintheon repository:  python pintheon.py --preview
//   2. Here:                        npm run shots
//
// PREVIEW is the preview's address. Pictures go to public/img/. ImageMagick
// ("magick") trims nothing; it only writes them at a steady size and depth.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { launch, sleep } from './cdp.mjs';

const PREVIEW = process.env.PREVIEW || 'http://127.0.0.1:5000/preview';
const OUT = path.resolve('public/img');
const WIDTH = 1280, HEIGHT = 800;
fs.mkdirSync(OUT, { recursive: true });

const page = await launch({ profile: fs.mkdtempSync(path.join(os.tmpdir(), 'pintheon-shots-')) });
await page.send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1.5, mobile: false });

const made = [];
const shot = async (name) => {
  // The strip that says "Preview" is not part of the product.
  await page.evaluate('(() => { const strip = [...document.body.querySelectorAll("*")].filter((el) => /^Preview\\s+Sample data/.test(el.innerText || "") && (el.innerText || "").length < 200).pop(); if (strip) strip.style.display = "none"; })()');
  await sleep(250);
  const file = path.join(OUT, name + '.png');
  await page.shot(file);
  execFileSync('magick', [file, '-strip', '-resize', '1600x', '-define', 'png:compression-level=9', file]);
  made.push(name);
};
const go = async (hash, ready) => {
  await page.goto(PREVIEW + '#' + hash);
  await page.evaluate('location.hash = ' + JSON.stringify(hash));
  await page.waitFor(ready, 20000, hash);
  await sleep(500);
};
const dialogButton = (text) => page.evaluate('[...document.querySelectorAll("dialog[open] button")].find((b) => b.innerText.trim() === ' + JSON.stringify(text) + ').click()');
const closeDialog = async () => { await page.evaluate('(() => { const d = document.querySelector("dialog[open]"); if (d) d.close(); })()'); await sleep(200); };
const step = async (name, run) => { try { await run(); } catch (e) { console.log('skipped ' + name + ': ' + e.message); await closeDialog().catch(() => {}); } };

await step('files', async () => { await go('files', 'document.querySelector(".content")'); await sleep(1200); await shot('files'); });
await step('data-list', async () => { await go('data', 'document.querySelector(".table tbody tr")'); await shot('data-list'); });
await step('data-sheet', async () => {
  await page.clickText('Shop', 'a'); await page.waitFor('document.querySelector(".grid tbody tr")', 15000, 'sheet');
  await page.evaluate('document.querySelector(".grid tbody tr td.cell").click()'); await sleep(300);
  await shot('data-sheet');
});
await step('data-column', async () => {
  await page.evaluate('document.querySelector(".grid thead th button").click()'); await page.waitFor('document.querySelector("dialog[open]")', 8000, 'column dialog');
  await shot('data-column'); await closeDialog();
});
await step('data-pages', async () => {
  await page.evaluate('document.querySelector(".menu summary").click()'); await sleep(250);
  await shot('data-menu');
  await page.clickText('Pages that use this database'); await page.waitFor('document.querySelector("dialog[open] .plain-list")', 8000, 'pages');
  await shot('data-pages');
  await dialogButton('Visitors'); await page.waitFor('document.querySelector("dialog[open] .policy")', 8000, 'visitors');
  const tick = (sheet, label) => page.evaluate('(() => { const block = [...document.querySelectorAll("dialog[open] .policy")].find((p) => p.querySelector("h2").innerText.trim() === ' + JSON.stringify(sheet) + '); [...block.querySelectorAll("label.check")].find((l) => l.innerText.trim() === ' + JSON.stringify(label) + ').querySelector("input").click(); })()');
  await tick('Products', 'Visitors can see its rows'); await sleep(500);
  await tick('Sales', 'Visitors can add rows'); await sleep(500);
  await shot('data-visitors'); await closeDialog();
});
await step('apps', async () => {
  await go('apps', 'document.querySelector(".content .table") || document.querySelector(".content .empty")'); await shot('apps');
  await page.clickText('Connect an app or agent'); await page.waitFor('document.querySelector("dialog[open] form")', 8000, 'key dialog');
  await page.fill('dialog[open] input[type=text]', 'Shop assistant');
  await page.evaluate('(() => { const s = document.querySelector("dialog[open] select"); s.value = "write"; s.dispatchEvent(new Event("change", { bubbles: true })); })()'); await sleep(300);
  await shot('apps-connect'); await closeDialog();
});
await step('settings', async () => { await go('settings', 'document.querySelector(".panel")'); await shot('settings'); });
await step('advanced', async () => { await go('advanced', 'document.querySelector(".content h1, .content .panel")'); await sleep(800); await shot('advanced'); });
for (const view of ['login', 'setup']) {
  await step(view, async () => {
    await page.goto(PREVIEW);
    const href = await page.evaluate('(() => { const a = [...document.querySelectorAll("a")].find((x) => x.innerText.trim() === ' + JSON.stringify(view) + '); return a ? a.href : null; })()');
    if (!href) throw new Error('no preview link');
    await page.goto(href); await sleep(1500);
    await shot(view);
  });
}
console.log('made: ' + made.join(', '));
if (page.problems.length) console.log('page problems: ' + JSON.stringify(page.problems));
await page.close();
