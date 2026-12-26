#!/usr/bin/env node
/**
 * Visual Audit & Responsive Screenshot Runner (Zero-Dependency CDP)
 * Renders a target URL in headless Google Chrome across Desktop, Tablet, and Mobile,
 * captures full-page screenshots, and runs automated DOM layout & accessibility checks.
 *
 * Usage:
 *   node scripts/visual-audit.mjs <url> [outputDir]
 */

import { spawn } from 'node:child_process';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const targetUrl = process.argv[2] || 'http://127.0.0.1:4173';
const outDir = resolve(process.argv[3] || './audit-screenshots');
const debugPort = 9222 + Math.floor(Math.random() * 500);

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900, mobile: false, dpr: 1 },
  { name: 'tablet', width: 768, height: 1024, mobile: true, dpr: 2 },
  { name: 'mobile', width: 390, height: 844, mobile: true, dpr: 2 },
];

async function waitForChrome(port, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return await res.json();
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error(`Timed out waiting for Chrome DevTools on port ${port}`);
}

class CDPClient {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.nextId = 1;
    this.pending = new Map();
    this.events = [];
    this.ready = new Promise((resolveReady, rejectReady) => {
      this.ws.addEventListener('open', resolveReady, { once: true });
      this.ws.addEventListener('error', rejectReady, { once: true });
    });
    this.ws.addEventListener('message', (evt) => {
      const msg = JSON.parse(evt.data.toString());
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: res, reject: rej } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) rej(new Error(msg.error.message));
        else res(msg.result);
      } else if (msg.method) {
        this.events.push(msg);
      }
    });
  }

  async send(method, params = {}) {
    await this.ready;
    const id = this.nextId++;
    return new Promise((res, rej) => {
      this.pending.set(id, { resolve: res, reject: rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    this.ws.close();
  }
}

const AUDIT_EXPRESSION = `(() => {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const docEl = document.documentElement;
  const body = document.body;
  const horizontalOverflowPx = Math.max(0, docEl.scrollWidth - vw);

  // 1. Elements overflowing viewport horizontally
  const overflowingElements = [];
  for (const el of document.querySelectorAll('body *')) {
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    if (rect.right > vw + 2) {
      // Ignore elements inside a scrollable horizontal container
      let insideScroll = false;
      let p = el.parentElement;
      while (p && p !== body) {
        const ps = getComputedStyle(p);
        if (ps.overflowX === 'auto' || ps.overflowX === 'scroll') {
          insideScroll = true;
          break;
        }
        p = p.parentElement;
      }
      if (!insideScroll) {
        overflowingElements.push({
          tag: el.tagName.toLowerCase(),
          className: (el.className || '').toString().slice(0, 60),
          text: (el.textContent || '').trim().slice(0, 40),
          right: Math.round(rect.right),
          viewportWidth: vw,
        });
      }
    }
  }

  // 2. Touch target audit on mobile/tablet (< 1024px)
  const smallTargets = [];
  if (vw < 1024) {
    const interactive = document.querySelectorAll('a, button, input, select, [role="button"], [role="tab"]');
    for (const el of interactive) {
      const style = getComputedStyle(el);
      if (style.display === 'none' || style.visibility === 'hidden') continue;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      if (rect.height < 40 || rect.width < 40) {
        smallTargets.push({
          tag: el.tagName.toLowerCase(),
          text: (el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 35),
          width: Math.round(rect.width),
          height: Math.round(rect.height),
        });
      }
    }
  }

  // 3. Heading hierarchy check
  const h1Count = document.querySelectorAll('h1').length;
  const h1 = document.querySelector('h1');
  const h1Size = h1 ? parseFloat(getComputedStyle(h1).fontSize) : 0;
  const bodySize = parseFloat(getComputedStyle(body).fontSize);

  // 4. Broken images
  const brokenImages = Array.from(document.querySelectorAll('img'))
    .filter((img) => !img.complete || img.naturalWidth === 0)
    .map((img) => img.src);

  return {
    viewport: { width: vw, height: vh },
    scrollWidth: docEl.scrollWidth,
    scrollHeight: docEl.scrollHeight,
    horizontalOverflowPx,
    overflowingElements: overflowingElements.slice(0, 10),
    smallTargets: smallTargets.slice(0, 10),
    typography: {
      h1Count,
      h1FontSizePx: h1Size,
      bodyFontSizePx: bodySize,
      h1ToBodyRatio: bodySize ? Number((h1Size / bodySize).toFixed(2)) : 0,
    },
    brokenImages,
  };
})()`;

async function main() {
  await mkdir(outDir, { recursive: true });

  const chrome = spawn(
    'google-chrome',
    [
      '--headless=new',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      `--remote-debugging-port=${debugPort}`,
      '--window-size=1440,900',
      'about:blank',
    ],
    { stdio: 'ignore' }
  );

  try {
    await waitForChrome(debugPort);
    const pagesRes = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
    const pages = await pagesRes.json();
    const pageTarget = pages.find((p) => p.type === 'page') || pages[0];
    const cdp = new CDPClient(pageTarget.webSocketDebuggerUrl);

    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Log.enable');

    const report = { url: targetUrl, timestamp: new Date().toISOString(), viewports: {} };

    for (const vp of VIEWPORTS) {
      cdp.events.length = 0;

      await cdp.send('Emulation.setDeviceMetricsOverride', {
        width: vp.width,
        height: vp.height,
        deviceScaleFactor: vp.dpr,
        mobile: vp.mobile,
      });

      await cdp.send('Page.navigate', { url: targetUrl });
      await new Promise((r) => setTimeout(r, 900));

      const evalRes = await cdp.send('Runtime.evaluate', {
        expression: AUDIT_EXPRESSION,
        returnByValue: true,
      });
      const metrics = evalRes.result.value;

      const consoleErrors = cdp.events
        .filter((e) => e.method === 'Runtime.exceptionThrown' || (e.method === 'Log.entryAdded' && e.params?.entry?.level === 'error'))
        .map((e) => e.params?.exceptionDetails?.text || e.params?.entry?.text || 'Unknown error');

      // On mobile, capture above-the-fold viewport screenshot with fixed bottom nav intact
      if (vp.name === 'mobile') {
        const foldShot = await cdp.send('Page.captureScreenshot', { format: 'png' });
        await writeFile(resolve(outDir, 'mobile-viewport.png'), Buffer.from(foldShot.data, 'base64'));
        // Dock fixed bottom bar to document bottom for clean full-page capture
        await cdp.send('Runtime.evaluate', {
          expression: `document.querySelectorAll('.nav-bottom').forEach(el => { el.style.position = 'static'; });`,
        });
        await new Promise((r) => setTimeout(r, 100));
      }

      // Capture full-page screenshot
      const shot = await cdp.send('Page.captureScreenshot', {
        format: 'png',
        captureBeyondViewport: true,
      });
      const shotPath = resolve(outDir, `${vp.name}.png`);
      await writeFile(shotPath, Buffer.from(shot.data, 'base64'));

      const issues = [];
      if (metrics.horizontalOverflowPx > 0) {
        issues.push(`Horizontal overflow: ${metrics.horizontalOverflowPx}px`);
      }
      if (metrics.overflowingElements.length > 0) {
        issues.push(`${metrics.overflowingElements.length} element(s) extend past viewport width`);
      }
      if (metrics.smallTargets.length > 0) {
        issues.push(`${metrics.smallTargets.length} touch target(s) smaller than 40px`);
      }
      if (metrics.typography.h1Count !== 1) {
        issues.push(`Expected 1 <h1>, found ${metrics.typography.h1Count}`);
      }
      if (metrics.typography.h1ToBodyRatio < 1.5) {
        issues.push(`Weak heading hierarchy: h1/body ratio is ${metrics.typography.h1ToBodyRatio}`);
      }
      if (metrics.brokenImages.length > 0) {
        issues.push(`${metrics.brokenImages.length} broken image(s)`);
      }
      if (consoleErrors.length > 0) {
        issues.push(`${consoleErrors.length} console/runtime error(s)`);
      }

      report.viewports[vp.name] = {
        screenshot: shotPath,
        status: issues.length === 0 ? 'PASS' : 'NEEDS_FIX',
        issues,
        metrics,
        consoleErrors,
      };
    }

    cdp.close();

    const reportPath = resolve(outDir, 'audit-report.json');
    await writeFile(reportPath, JSON.stringify(report, null, 2));
    console.log(JSON.stringify(report, null, 2));
  } finally {
    chrome.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
