#!/usr/bin/env node
// page-check.mjs <page.html or http address> [folder for the pictures]
// Opens a page at four widths, prints only what looks wrong, and saves three pictures: phone.png (all
// phone screens side by side), wide.png (the same on a computer) and drawings.png (each drawing, enlarged).
// Changes nothing. Needs Node and Chrome, Edge or Playwright.
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync } from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';

const stop = (why) => { console.log(why); process.exit(1); };
const [target, folder] = process.argv.slice(2);
if (!target) stop('Use: node page-check.mjs <page.html or address> [folder for the pictures]');
const out = folder || mkdtempSync(path.join(os.tmpdir(), 'page-check-')); mkdirSync(out, { recursive: true });

// A page on this computer is opened the way a visitor gets it: from a small web server, only for this check. It serves
// the project (the folder with .git, or the current one), so ../css/site.css is found, but no name that starts with a dot.
let address = target, server;
if (!/^https?:/.test(target)) {
  const page = path.resolve(target), home = path.dirname(page), kinds = { '.html': 'text/html; charset=utf-8', '.htm': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };
  if (!existsSync(page)) stop('There is no file ' + page);
  let root = home; while (root !== process.cwd() && !existsSync(path.join(root, '.git')) && root !== path.dirname(root)) root = path.dirname(root);
  const dotted = (name) => /(^|[\\/])\./.test(name); if (root === path.dirname(root) || dotted(path.relative(root, page))) root = home;
  const places = [root]; for (let d = home; d !== root; d = path.dirname(d)) places.push(d); // "/css/site.css" can mean any of them
  server = http.createServer((q, s) => {
    try {
      const name = path.normalize(decodeURIComponent(q.url.split('?')[0])), data = readFileSync(places.map((d) => path.join(d, name)).find((f) => !dotted(name) && existsSync(f)));
      s.writeHead(200, { 'content-type': kinds[path.extname(name)] || 'application/octet-stream' }).end(data);
    } catch { s.writeHead(404).end(); }
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done)); address = `http://127.0.0.1:${server.address().port}/${path.relative(root, page).split(path.sep).map(encodeURIComponent).join('/')}`;
}

// Playwright drives the browser: the one in the project, a global one, or a small copy that is fetched once into the user's
// own cache folder. Never from the shared temporary folder: another user of the computer could have put code there.
function driver() {
  const own = path.join(os.homedir(), '.cache', 'page-check-driver');
  const find = (place) => { for (const name of ['playwright', 'playwright-core', '@playwright/test']) try { return createRequire(path.join(place, 'x.js'))(name); } catch {} };
  const npm = (words, timeout) => { try { return execSync('npm ' + words, { encoding: 'utf8', timeout, stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch {} };
  const found = find(process.cwd()) || find(own) || find(npm('root -g', 10000) || own); if (found) return found;
  npm(`install --silent --ignore-scripts --prefix "${own}" playwright-core`, 60000);
  return find(own) || stop('Cannot run: Playwright is not here, and "npm install playwright-core" failed or took over a minute. Take the screenshots another way.');
}
async function browser() {
  const { chromium } = driver(); let why;
  const bins = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].filter((p) => p && existsSync(p));
  for (const how of [{}, { channel: 'chrome' }, { channel: 'msedge' }, ...bins.map((executablePath) => ({ executablePath }))]) try { return await chromium.launch(how); } catch (e) { why = e; }
  stop('Cannot run: no Chrome, Edge or Chromium starts here. Take the screenshots another way. ' + why.message.split('\n')[0]);
}

// Runs inside the page: goes through it once, so that parts which appear on scrolling are there and late pictures are loaded,
// and ends all movement.
async function settle(calm) {
  document.pageCheck = new CSSStyleSheet(); document.pageCheck.replaceSync(calm); document.adoptedStyleSheets = [...document.adoptedStyleSheets, document.pageCheck];
  const wait = (ms) => new Promise((done) => setTimeout(done, ms)), frame = () => Promise.race([wait(200), new Promise((done) => requestAnimationFrame(() => setTimeout(done)))]);
  for (const e of document.querySelectorAll('body *')) if (/auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > innerHeight * .8 && e.scrollHeight > e.clientHeight + 9) e.style.cssText += ';height:auto!important;max-height:none!important;overflow:visible!important'; // slides in a scrolling box
  for (let y = 0, n = 0; y < document.documentElement.scrollHeight && n < 100; y += innerHeight / 2, n++) { scrollTo({ top: y, behavior: 'instant' }); await frame(); }
  scrollTo({ top: 0, behavior: 'instant' }); await Promise.race([document.fonts.ready, wait(3000)]); await wait(50);
  for (const a of document.getAnimations()) try { a.finish(); } catch { a.cancel(); }
}

// Runs inside the page. Gets a picture of the whole page and one without its lettering: where the two differ, letters can be
// seen, and the second one shows what lies behind them. Returns the faults and what the first screen of a phone shows.
async function inspect([width, ...pictures]) {
  const css = getComputedStyle, doc = document.documentElement, body = document.body;
  const faults = [], add = (what, list) => { list = [...new Set(list)]; if (list.length) faults.push(`${what}: ${list.slice(0, 5).join(' | ')}${list.length > 5 ? ` | and ${list.length - 5} more` : ''}`); };
  const short = (s) => { s = (s || '').replace(/\s+/g, ' ').trim(); return `"${s.length > 48 ? s.slice(0, 48) + '…' : s}"`; };
  const shown = (e) => { const r = e.getBoundingClientRect(); return e.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }) && +css(e).opacity > .05 && r.width > 2 && r.height > 2; };
  const own = (e) => [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.data).join(' ').trim();
  const all = [...body.querySelectorAll('*')].filter((e) => !/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(e.tagName) && shown(e)), texts = all.filter((e) => /[\p{L}\p{N}]/u.test(own(e)));

  // Where the lines of a text stand, which of them can be seen now, and whether an edge cuts them off for good: the edge of
  // the screen or of a box that hides what sticks out. A box that scrolls only hides them for now.
  const rtl = css(body).direction === 'rtl', wide = doc.scrollWidth > innerWidth + 1, still = /hidden|clip/.test(css(doc).overflowX + css(body).overflowX);
  const clip = (v, r, x = true, y = true) => { if (x) { v.left = Math.max(v.left, r.left); v.right = Math.min(v.right, r.right); } if (y) { v.top = Math.max(v.top, r.top); v.bottom = Math.min(v.bottom, r.bottom); } return v; };
  const bars = all.filter((e) => /fixed|sticky/.test(css(e).position)).map((e) => [e, e.getBoundingClientRect()]).filter(([, r]) => r.height < innerHeight * .9); // what lies under one comes out on scrolling
  const underBar = (e, v) => bars.some(([b, r]) => !b.contains(e) && r.left < v.right && r.right > v.left && r.top < v.bottom && r.bottom > v.top);
  const look = (e) => {
    const range = document.createRange(), lines = [...e.childNodes].filter((n) => n.nodeType === 3 && n.data.trim()).flatMap((n) => { range.selectNodeContents(n); return [...range.getClientRects()]; }).filter((l) => l.width > 1);
    if (!lines.length) return { lines };
    const side = (k, pick) => pick(...lines.map((l) => l[k])), box = { left: side('left', Math.min), top: side('top', Math.min), right: side('right', Math.max), bottom: side('bottom', Math.max) };
    const seen = clip({ ...box }, { left: 0, top: 0, right: innerWidth, bottom: 1e6 }), kept = { ...box }; let place, scrolls = false;
    for (let x = e; x !== body; x = x.parentElement) {
      const s = css(x), r = x.getBoundingClientRect(); if (place === 'fixed' || (place === 'absolute' && s.position === 'static' && s.transform === 'none')) continue;
      place = s.position; scrolls ||= /auto|scroll/.test(s.overflow);
      for (const v of scrolls ? [seen] : [seen, kept]) clip(v, r, s.overflowX !== 'visible', s.overflowY !== 'visible');
    }
    if (!scrolls) clip(kept, { left: wide && rtl && !still ? -1e6 : 0, right: wide && !rtl && !still ? 1e6 : innerWidth, top: 0, bottom: 1e6 });
    // above and below its letters a line has some empty space (left and right if it runs upwards)
    const l = lines[0], air = Math.min(l.width, l.height) / 4, [dx, dy] = l.height > 2 * l.width ? [air, 2] : [2, air];
    const cut = kept.right - kept.left > dx && kept.bottom - kept.top > dy && (kept.left > box.left + dx || kept.right < box.right - dx || kept.top > box.top + dy || kept.bottom < box.bottom - dy);
    return { box, cut, lines: lines.map((l) => ({ ...clip({ left: l.left, top: l.top, right: l.right, bottom: l.bottom }, seen), w: l.width, h: l.height })).filter((v) => v.right - v.left > .6 * v.w && v.bottom - v.top > .6 * v.h && !underBar(e, v)) };
  };
  const where = new Map(texts.map((e) => [e, look(e)]));
  add('Text cut off', texts.filter((e) => where.get(e).cut).map((e) => short(own(e))));

  // the outermost boxes beyond the edge, and lettering that sticks out of its box; not what a box around it hides or scrolls
  if (wide) {
    const held = (e) => e !== body && (css(e).overflowX !== 'visible' || held(e.parentElement));
    const out = all.filter((e) => { const r = [e.getBoundingClientRect(), where.get(e)?.box || {}]; return r.some((b) => rtl ? b.left < -1 : b.right > innerWidth + 1) && !held(e.parentElement) && !(still && !e.innerText?.trim() && !e.matches('img,video')); });
    add('Wider than the screen', out.length ? out.filter((e) => !out.includes(e.parentElement)).map((e) => `<${e.tagName.toLowerCase()} class="${e.getAttribute('class') || ''}"> ${short(e.textContent)}`) : still ? [] : ['no box or text, so look for a ::before, an ::after or a margin']);
  }

  // what can really be read, line by line
  const [full, bare] = await Promise.all(pictures.map(async (png) => { const i = await createImageBitmap(new Blob([Uint8Array.from(atob(png), (c) => c.charCodeAt(0))])), c = new OffscreenCanvas(i.width, i.height).getContext('2d', { willReadFrequently: true }); c.drawImage(i, rtl ? innerWidth - i.width : 0, 0); return c; }));
  const dot = new OffscreenCanvas(1, 1).getContext('2d', { willReadFrequently: true }), rgba = (c) => { dot.clearRect(0, 0, 1, 1); dot.fillStyle = c; dot.fillRect(0, 0, 1, 1); return dot.getImageData(0, 0, 1, 1).data; };
  const light = (c) => { const [r, g, b] = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }); return .2126 * r + .7152 * g + .0722 * b; };
  const hidden = [], weak = [];
  for (const e of texts) {
    const s = css(e), c = rgba(s.webkitTextFillColor), ratios = []; let gone = false, see = c[3] / 255, n = 0;
    if (!see) continue; for (let x = e; x; x = x.parentElement) see *= css(x).opacity; // see = 0: letters painted by a gradient
    for (const l of where.get(e).lines) {
      const x = Math.ceil(l.left), y = Math.ceil(l.top), w = Math.floor(l.right) - x, h = Math.floor(l.bottom) - y; if (w < 3 || h < 3) continue;
      const a = full.getImageData(x, y, w, h).data, g = bare.getImageData(x, y, w, h).data, ink = new Set(); let run = 0, most = 0;
      for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - g[i]) + Math.abs(a[i + 1] - g[i + 1]) + Math.abs(a[i + 2] - g[i + 2]) > 12) {
        ink.add(i / 4 % w); if (n++ % 9) continue;
        const ground = [g[i], g[i + 1], g[i + 2]], [p, q] = [light(ground), light(ground.map((v, k) => v + (c[k] - v) * see))].sort((a, b) => b - a); ratios.push((p + .05) / (q + .05));
      }
      for (let i = 0; i < w; i++) { run = ink.has(i) ? 0 : run + 1; most = Math.max(most, run); }
      if (most >= Math.min(w, Math.max(1.2 * l.h, Math.min(.4 * w, 2.5 * l.h)))) gone = true;
    }
    if (gone && !(n && /pre/.test(s.whiteSpace))) hidden.push(short(own(e)));
    const size = parseFloat(s.fontSize), ratio = ratios.sort((a, b) => a - b)[ratios.length >> 2];
    if (ratio < (size >= 24 || (size >= 18.6 && +s.fontWeight >= 700) ? 3 : 4.5) && !e.closest('svg,[role=img],[aria-hidden=true],:disabled')) weak.push(`${short(own(e))} ${ratio.toFixed(1)}`);
  }
  add('Text hidden behind something, or in the colour of its background', hidden);
  const cores = texts.filter((e) => !e.closest('[aria-hidden=true]')).flatMap((e) => where.get(e).lines.map((l) => ({ e, left: l.left + 2, right: l.right - 2, top: l.top + .3 * l.h, bottom: l.bottom - .3 * l.h })));
  add('Text on top of other text', cores.flatMap((a, i) => cores.slice(i + 1).filter((b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top && !a.e.contains(b.e) && !b.e.contains(a.e) && own(a.e) !== own(b.e)).map((b) => `${short(own(a.e))} and ${short(own(b.e))}`)));

  if (width === 390 || width === 1440) {
    add('Heading ends in one lonely word', [...document.querySelectorAll('h1,h2,h3')].filter(shown).filter((h) => { const r = document.createRange(), w = document.createTreeWalker(h, 4); let last = [], words = 0; while (w.nextNode()) for (const m of w.currentNode.data.matchAll(/\S+/g)) { r.setStart(w.currentNode, m.index); r.setEnd(w.currentNode, m.index + m[0].length); const b = r.getBoundingClientRect(); words++; if (last.length && Math.abs(last.at(-1) - b.bottom) < b.height / 2) last.push(b.bottom); else last = [b.bottom]; } return words > 3 && last.length === 1; }).map((h) => short(h.textContent)));
    add('Too little contrast (needs 4.5, large text 3)', weak);
  }
  if (width !== 390) return { faults, high: doc.scrollHeight };
  add('Text under 15px', texts.filter((e) => !e.closest('svg,sup,sub') && parseFloat(css(e).fontSize) < 15).map((e) => `${short(own(e))} ${css(e).fontSize}`));
  add('Lettering in drawings under 11px', [...document.querySelectorAll('svg text')].filter((t) => { const m = t.getScreenCTM(); return shown(t) && m && parseFloat(css(t).fontSize) * Math.hypot(m.a, m.b) < 11; }).map((t) => short(t.textContent)));
  add('Hard to tap, under 40px high', [...document.querySelectorAll('a,button,input:not([type=hidden]),select,textarea,summary')].filter(shown).filter((e) => { const box = (e.matches('input[type=radio],input[type=checkbox]') && e.closest('label')) || e; return box.getBoundingClientRect().height < 40 && !(e.tagName === 'A' && e.closest('p,li,dd,figcaption,footer,td') && own(e.parentElement)); }).map((e) => short(e.innerText || e.getAttribute('aria-label') || e.name || e.type)));
  add('No label', [...document.querySelectorAll('input:not([type=hidden]):not([type=submit]),select,textarea')].filter((e) => !e.labels?.length && !e.getAttribute('aria-label') && !e.getAttribute('aria-labelledby')).map((e) => e.name || e.type));
  add('Picture without a description (alt, <title> or aria-hidden)', [...document.querySelectorAll('img:not([alt]),svg:not([aria-hidden]):not([aria-label]):not([aria-labelledby])')].filter((e) => shown(e) && !e.querySelector?.('title') && !e.closest('[aria-hidden=true]')).map((e) => `<${e.tagName.toLowerCase()}> after ${short(e.previousElementSibling?.textContent || e.parentElement.textContent)}`));
  add('Missing', [[doc.lang, 'language (html lang)'], [document.title, 'title'], [document.querySelector('meta[name=description]')?.content, 'description'], [document.querySelector('meta[name=viewport]'), 'viewport'], [document.querySelector('h1'), 'main heading (h1)']].filter(([a]) => !a).map(([, b]) => b));
  add('Link that goes nowhere', [...document.querySelectorAll('a')].filter((a) => { const h = a.getAttribute('href'); return !h || h === '#' || (h[0] === '#' && h !== '#top' && !document.getElementById(h.slice(1))); }).map((a) => short(a.innerText)));

  // every word of the page once, in reading order; then each run of six words that comes again
  const words = [], seen = new Map(), twice = [], visible = new Set(texts), nodes = document.createTreeWalker(body, 4);
  while (nodes.nextNode()) { const e = nodes.currentNode.parentElement; if (visible.has(e) && !e.closest('a,button,form,svg,[role=img],[aria-hidden=true]')) words.push(...nodes.currentNode.data.toLowerCase().match(/[\p{L}\p{N}£$€%']+/gu) || []); }
  for (let i = 0; i + 6 <= words.length; i++) { const k = words.slice(i, i + 6).join(' '), at = seen.get(k); if (at === undefined || i - at < 6) { seen.set(k, at ?? i); continue; } let n = 6; while (words[i + n] && words[i + n] === words[at + n]) n++; twice.push(`"${words.slice(i, i + n).join(' ')}"`); i += n - 1; }
  add('Said twice', twice);

  const fold = 740, inFirst = (r) => r && r.top >= 0 && r.bottom <= fold && r.right > 0 && r.left < innerWidth;
  const first = texts.filter((e) => where.get(e).lines.length && inFirst(where.get(e).box) && !e.closest('svg')), acts = [...document.querySelectorAll('a,button,input:not([type=hidden]),select,textarea')].filter((e) => shown(e) && inFirst(e.getBoundingClientRect()));
  return { faults, high: doc.scrollHeight, first: first.map(own).join(' · ').replace(/\s+/g, ' '), acts: acts.map((e) => short(e.innerText || e.placeholder || e.name || e.type)), links: [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')).filter((h) => h[0] !== '#'))], words: body.innerText.trim().split(/\s+/).length, screens: +(doc.scrollHeight / 844).toFixed(1) };
}

const b = await browser(), problems = [], widths = new Map(), hosts = new Set(), shots = {}, dead = new Set(), plain = (url) => url.split(/[?#]/)[0]; let weight = 0, phone;
const calm = '*,::before,::after{transition:none!important;content-visibility:visible!important}', noLetters = '*{-webkit-text-fill-color:transparent!important}text,tspan{fill:transparent!important;stroke:none!important}';

// Opens the page in a new window. A file that does not arrive within 8 seconds is reported, and from then on left out.
async function open(width, height, deviceScaleFactor = 1, again = 0) {
  const p = await b.newPage({ viewport: { width, height }, reducedMotion: 'reduce', deviceScaleFactor }), asked = [], arrived = [], waiting = new Set();
  p.on('request', (r) => { asked.push(r); if (/document|style|image|font|script/.test(r.resourceType())) waiting.add(r); }); p.on('requestfinished', (r) => { waiting.delete(r); arrived.push(r); });
  p.on('requestfailed', (r) => { waiting.delete(r); if (!dead.has(plain(r.url())) && r.failure()?.errorText !== 'net::ERR_ABORTED') problems.push('Not loaded: ' + r.url().slice(0, 120)); });
  p.on('response', (r) => { if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) problems.push('Not found: ' + r.url().slice(0, 120)); }); p.on('pageerror', (e) => problems.push('Script error: ' + e.message));
  const giveUp = () => { for (const r of waiting) { dead.add(plain(r.url())); problems.push('Never finishes loading: ' + r.url().slice(0, 120)); } waiting.clear(); };
  if (dead.size) await p.route((url) => dead.has(plain(url.href)), (r) => r.abort());
  await p.goto(address, { waitUntil: 'commit', timeout: 15000 }).catch((e) => stop('The page does not open: ' + e.message.split('\n')[0]));
  const loaded = await p.waitForLoadState('load', { timeout: 8000 }).then(() => true, () => false);
  if (loaded || !waiting.size) { await p.evaluate(settle, calm); for (let i = 0; waiting.size && i < 40; i++) await p.waitForTimeout(100); if (!waiting.size) return { p, asked, arrived }; }
  giveUp(); await p.close(); return again < 3 ? open(width, height, deviceScaleFactor, again + 1) : stop('The page never finishes loading.\n- ' + [...new Set(problems)].join('\n- '));
}
for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [1440, 900]]) {
  const { p, asked, arrived } = await open(width, height), shoot = async (rules) => { await p.evaluate((rules) => document.pageCheck.replaceSync(rules), rules); return (await p.screenshot({ fullPage: true })).toString('base64'); };
  const bare = await shoot(calm + noLetters), full = await shoot(calm), r = await p.evaluate(inspect, [width, full, bare]); shots[width] = { h: r.high, img: full };
  for (const f of r.faults) widths.set(f, [...(widths.get(f) || []), width]);
  if (width === 390) { phone = r; for (const q of asked) { const u = new URL(q.url()); if (/^http/.test(u.protocol) && !address.startsWith(u.origin)) hosts.add(u.host); } for (const q of arrived) weight += (await q.sizes().catch(() => 0)).responseBodySize || 0; }
  await p.close();
}
// all screens of a page side by side on one picture
for (const [width, name, screen, scale, columns] of [[390, 'phone.png', 844, 1, 5], [1440, 'wide.png', 900, .44, 3]]) {
  const { h, img } = shots[width], n = Math.min(Math.ceil(h / screen), columns * 3), p = await b.newPage({ viewport: { width: Math.round(Math.min(n, columns) * (width * scale + 10)), height: 600 } });
  await p.setContent(`<style>*{box-sizing:border-box}body{margin:0;display:flex;flex-wrap:wrap;gap:10px;background:#888}div{width:${width * scale}px;height:${screen * scale}px;background:#fff url(data:image/png;base64,${img}) no-repeat;background-size:${width * scale}px auto}</style>` + Array.from({ length: n }, (_, i) => `<div style="background-position:0 ${-i * screen * scale}px"></div>`).join(''));
  await p.waitForTimeout(100); await p.screenshot({ path: path.join(out, name), fullPage: true }); await p.close();
}
// every drawing and photo of the phone page, enlarged
const { p: big } = await open(390, 844, 1.6), parts = [];
for (const e of (await big.$$('svg,img,canvas')).slice(0, 30)) { const s = await e.boundingBox(); if (s && s.width >= 110 && s.height >= 60 && parts.length < 9) try { parts.push((await e.screenshot({ timeout: 3000 })).toString('base64')); } catch {} }
if (parts.length) { await big.setViewportSize({ width: 1250, height: 100 }); await big.setContent('<style>body{margin:0;display:flex;flex-wrap:wrap;gap:8px;background:#888;align-items:start;align-content:start}</style>' + parts.map((s) => `<img style="zoom:.625;max-height:1400px" src="data:image/png;base64,${s}">`).join('')); await big.waitForTimeout(100); await big.screenshot({ path: path.join(out, 'drawings.png'), fullPage: true }); }
await b.close(); server?.close(); server?.closeAllConnections?.();
problems.push(...[...widths].map(([f, w]) => `${w.join('/')}px: ${f}`));
console.log(problems.length ? 'TO FIX OR JUDGE\n- ' + [...new Set(problems)].join('\n- ') : 'No fault found by measuring.');
console.log(`\nFIRST PHONE SCREEN shows ${phone.first.split(/\s+/).length} words: ${phone.first.slice(0, 700)}\nIts buttons, links and fields: ${phone.acts.join(', ') || 'none'}\nWHOLE PAGE: ${phone.words} words, ${phone.screens} phone screens, ${Math.round(weight / 1024)} KB, other servers: ${[...hosts].join(', ') || 'none'}\nLinks: ${phone.links.join('  ').slice(0, 900) || 'none'}\nPictures in ${out}: phone.png, wide.png${parts.length ? ', drawings.png' : ''}`);
