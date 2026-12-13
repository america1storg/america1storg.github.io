#!/usr/bin/env node
// Renders a seasonal campaign's social share image (1200x630 PNG).
//
// 1. Start the dev server:   npm run dev
// 2. In another terminal:    node scripts/render-share-image.mjs <slug> <output.png>
//    e.g.                    node scripts/render-share-image.mjs christmas public/og/christmas-2026.png
//
// Uses Google Chrome through the DevTools protocol (no extra packages). Set
// CHROME_PATH if Chrome is not in the default macOS location, and BASE_URL if
// the dev server is not on http://localhost:3000.

import { spawn } from 'node:child_process';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const [slug, out] = process.argv.slice(2);
if (!slug || !out) {
  console.error('Usage: node scripts/render-share-image.mjs <slug> <output.png>');
  process.exit(1);
}

const chromePath =
  process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
const url = `${baseUrl}/holidays/${slug}/share-card`;
const port = 9300 + Math.floor(Math.random() * 500);
const profile = mkdtempSync(join(tmpdir(), 'share-card-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(
  chromePath,
  ['--headless=new', '--hide-scrollbars', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`, 'about:blank'],
  { stdio: 'ignore' },
);

try {
  let targets;
  for (let i = 0; i < 40 && !targets; i++) {
    try {
      targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
    } catch {
      await sleep(250);
    }
  }
  if (!targets) throw new Error(`Could not start Chrome at ${chromePath}`);

  const ws = new WebSocket(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);
  await new Promise((r) => (ws.onopen = r));
  let id = 0;
  const pending = new Map();
  ws.onmessage = (m) => {
    const d = JSON.parse(m.data);
    if (d.id && pending.has(d.id)) {
      pending.get(d.id)(d);
      pending.delete(d.id);
    }
  };
  const send = (method, params = {}) =>
    new Promise((r) => {
      const i = ++id;
      pending.set(i, r);
      ws.send(JSON.stringify({ id: i, method, params }));
    });

  await send('Emulation.setDeviceMetricsOverride', { width: 1200, height: 630, deviceScaleFactor: 1, mobile: false });
  await send('Page.enable');
  await send('Page.navigate', { url });
  await sleep(5000); // first dev-server compile, fonts, images
  // (the dev overlay badge is removed below so it is not in the picture)

  const check = await send('Runtime.evaluate', {
    expression: `(async () => { await document.fonts.ready; document.querySelectorAll('nextjs-portal').forEach(e => e.remove()); document.getAnimations().forEach(a => { a.pause(); a.currentTime = 2000; }); return !!document.getElementById('share-card'); })()`,
    awaitPromise: true,
    returnByValue: true,
  });
  if (!check.result?.result?.value) throw new Error(`No share card at ${url}. Is the dev server running, and does the theme have a ShareCard?`);

  await sleep(300);
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: 0, y: 0, width: 1200, height: 630, scale: 1 },
  });
  writeFileSync(out, Buffer.from(shot.result.data, 'base64'));
  console.log(`Saved ${out}`);
  ws.close();
} finally {
  const exited = new Promise((r) => chrome.once('exit', r));
  chrome.kill();
  await Promise.race([exited, sleep(3000)]);
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
  } catch {
    // Temporary profile cleanup is best-effort.
  }
}
