import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { THEMES, tokensFor } from '../docs/assets/js/themes.mjs';
import { contrast } from '../docs/assets/js/color.mjs';
import { tiltTarget, springStep, initializeTilt, TILT } from '../docs/assets/js/tilt.mjs';
import { prePaintScript } from '../tools/render-shell.mjs';
import { STORAGE_KEY } from '../docs/assets/js/site.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const read = (path) => readFile(resolve(root, path), 'utf8');

test('CoLab presets carry the lab design-system tokens and Space Mono italics', async () => {
  const dark = tokensFor(THEMES.colab);
  const light = tokensFor(THEMES['colab-daylight']);
  assert.deepEqual([dark['--bg'], dark['--surface'], dark['--card'], dark['--accent'], dark['--glow'], dark['--glow-2']], ['#120c1a', '#1b1226', '#201630', '#c8f04b', '#7b5cff', '#b8d400']);
  assert.deepEqual([dark['--line'], dark['--line-strong'], dark['--chart-1'], dark['--chart-track'], dark['--chart-wash']],
    ['rgba(139, 92, 246, 0.26)', 'rgba(200, 240, 75, 0.4)', '#89a000', 'rgba(233, 228, 244, 0.1)', 'rgba(137, 160, 0, 0.22)']);
  assert.deepEqual([light['--bg'], light['--accent'], light['--line'], light['--chart-1']], ['#f5f2f9', '#5f6b00', 'rgba(59, 24, 120, 0.18)', '#5f6b00']);
  assert.equal(tokensFor(THEMES.anthropic)['--aura-1'], 'transparent', 'other presets keep a plain ground');
  const fonts = await read('docs/assets/fonts/fonts.css');
  for (const weight of [400, 700]) assert.match(fonts, new RegExp(`font-style: italic;\\s*font-weight: ${weight};[\\s\\S]*?space-mono-latin-${weight}-italic\\.woff2`));
});

test('aura pools keep reading text at 4.5:1 on the worst-case ground', () => {
  const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const hex = (values) => `#${values.map((v) => v.toString(16).padStart(2, '0')).join('')}`;
  for (const id of ['colab', 'colab-daylight']) {
    const tokens = tokensFor(THEMES[id]);
    // Gradients composite convex mixtures of the ground and both pools; the per-channel extreme bounds them.
    const pick = THEMES[id].ground === 'dark' ? Math.max : Math.min;
    const colors = [tokens['--bg'], tokens['--aura-1'], tokens['--aura-2']].map(rgb);
    const worst = hex([0, 1, 2].map((i) => pick(...colors.map((c) => c[i]))));
    for (const key of ['--fg', '--muted', '--accent']) assert.ok(contrast(tokens[key], worst) >= 4.5, `${id} ${key} on ${worst}`);
  }
});

test('layout CSS follows the lab recipes with fallbacks and motion guards', async () => {
  const css = await read('docs/assets/site.css');
  assert.match(css, /backdrop-filter: blur\(14px\) saturate\(1\.3\)/);
  assert.match(css, /color-mix\(in oklab, var\(--bg\) 62%, transparent\)/);
  assert.match(css, /\.masthead \{\s*position: sticky; top: 0; z-index: 50; background: var\(--bg\);/, 'solid ground without backdrop-filter');
  assert.match(css, /\.site-nav a\[aria-current="page"\] \{ color: var\(--fg\);/);
  assert.match(css, /translateX\(-120%\); transition: transform \.55s cubic-bezier\(\.16, 1, \.3, 1\)/);
  assert.match(css, /:root\[data-brand\^="colab"\] body::before/);
  assert.match(css, /:root\[data-brand\^="colab"\] body::after/);
  const reduced = css.slice(css.indexOf('@media (prefers-reduced-motion: reduce)'));
  assert.match(reduced, /animation: none !important; transition: none !important/);
  assert.match(reduced, /\.tilt-card \{ transform: none !important; \}/);
  assert.match(css, /@media \(hover: hover\) and \(pointer: fine\) \{\s*\.tilt-card:hover/);
});

test('pre-paint applies a valid saved or requested preset before CSS, and ignores bad input', () => {
  const body = prePaintScript().replace(/^<script>|<\/script>$/g, '');
  const run = (search, saved, throws = false) => {
    const attributes = { 'data-brand': 'colab' };
    runInNewContext(body, {
      location: { search }, URLSearchParams,
      localStorage: { getItem: (key) => { if (throws) throw new Error('blocked'); return key === STORAGE_KEY ? saved : null; } },
      document: { documentElement: { setAttribute: (name, value) => { attributes[name] = value; } } },
    });
    return attributes['data-brand'];
  };
  assert.equal(run('?brand=anthropic', 'openai'), 'anthropic');
  assert.equal(run('', 'openai'), 'openai');
  assert.equal(run('?brand=voltage-park', null), 'voltagepark');
  assert.equal(run('?brand=__proto__', 'openai'), 'colab');
  assert.equal(run('', null, true), 'colab');
});

test('tilt follows the lab spring and never rotates for touch, coarse pointers or reduced motion', () => {
  assert.deepEqual(tiltTarget(0, 0), { rotateX: 7, rotateY: -7 });
  assert.deepEqual(tiltTarget(1, 1), { rotateX: -7, rotateY: 7 });
  assert.deepEqual(tiltTarget(0.5, 0.5), { rotateX: 0, rotateY: 0 });
  assert.deepEqual(tiltTarget(-3, 4), tiltTarget(0, 1), 'clamped');
  let state = { x: 0, y: 0, vx: 0, vy: 0 };
  for (let i = 0; i < 240 && !state.settled; i += 1) state = springStep(state, { rotateX: TILT.maxDegrees, rotateY: 0 }, 1 / 60);
  assert.equal(state.settled, true);
  assert.equal(state.x, 7);

  const run = ({ reduce, fine, pointerType }) => {
    const listeners = {};
    const style = { props: {}, setProperty(k, v) { this.props[k] = v; }, removeProperty(k) { delete this.props[k]; }, transform: '' };
    const scene = { addEventListener: (event, callback) => { listeners[event] = callback; }, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 }) };
    const card = { parentElement: scene, style };
    let frames = 0;
    initializeTilt({ document: { querySelectorAll: () => [card] }, now: () => 0,
      matchMedia: (query) => ({ matches: query.includes('reduce') ? reduce : fine, addEventListener() {} }),
      requestAnimationFrame: () => { frames += 1; return frames; }, cancelAnimationFrame() {} });
    listeners.pointermove({ clientX: 10, clientY: 10, pointerType });
    return { frames, gop: style.props['--gop'] };
  };
  assert.deepEqual(run({ reduce: false, fine: true, pointerType: 'mouse' }), { frames: 1, gop: '1' });
  assert.deepEqual(run({ reduce: true, fine: true, pointerType: 'mouse' }), { frames: 0, gop: undefined });
  assert.deepEqual(run({ reduce: false, fine: false, pointerType: 'mouse' }), { frames: 0, gop: undefined });
  assert.deepEqual(run({ reduce: false, fine: true, pointerType: 'touch' }), { frames: 0, gop: undefined });
});

test('every page uses the lab footer shell with this project identity and honest attribution', async () => {
  for (const page of ['index', 'paper', 'evidence', 'equivalency']) {
    const html = await read(`docs/${page}.html`);
    const footer = html.slice(html.indexOf('<footer class="site-footer">'));
    assert.match(footer, /<div class="footer-grid">/);
    assert.match(footer, /<p class="footer-label">Navigate<\/p>[\s\S]*<p class="footer-label">Connect<\/p>/);
    assert.match(footer, /<div class="footer-meta">[\s\S]*<div class="footer-legal">/);
    assert.match(footer, /aria-label="Frontier half-life repository on GitHub"/);
    assert.match(footer, /A research project in the Ethical Tech CoLab\./);
    assert.doesNotMatch(footer, /NYU|Microsoft/, 'the lab legal statement is not copied');
    assert.match(html, /<head>\s*<meta charset="utf-8">[\s\S]*<script>\(function\(\)\{try\{var ids=[\s\S]*<link rel="stylesheet" href="assets\/themes\.css">/, 'pre-paint runs before the theme CSS');
  }
  const overview = await read('docs/index.html');
  assert.equal((overview.match(/<div class="tilt-scene"><article class="card tilt-card">/g) || []).length, 3);
});

test('the Dashboard disclosure opens by hover or keyboard, closes on Escape, outside clicks, links and focus loss', async () => {
  const { initializeNavigation, NAV_COLLAPSE_QUERY } = await import('../docs/assets/js/navigation.mjs');
  const handlers = new Map();
  const node = (name, parent = null) => ({
    name, parent, hidden: false, dataset: {}, attributes: {}, open: false,
    addEventListener(event, callback) { handlers.set(`${name}:${event}`, callback); },
    setAttribute(key, value) { this.attributes[key] = value; },
    contains(target) { for (let t = target; t; t = t.parent) if (t === this) return true; return false; },
    focus() { document.activeElement = this; },
  });
  const header = node('header'); const nav = node('nav', header); const container = node('container', nav);
  const button = node('button', container); const panel = node('panel', container); const link = node('link', panel);
  const nodes = { '#masthead': header, '#primary-nav': nav, '#nav-toggle': node('toggle', header), '#theme-control': node('picker', header),
    '#theme-trigger': node('trigger', header), '#dashboard-nav': container, '#dashboard-button': button, '#dashboard-menu': panel };
  const document = { activeElement: null, querySelector: (selector) => nodes[selector],
    addEventListener(event, callback) { handlers.set(`document:${event}:${handlers.has(`document:${event}:0`) ? 1 : 0}`, callback); } };
  const media = { matches: false, addEventListener(event, callback) { handlers.set(`media:${event}`, callback); } };
  let query;
  initializeNavigation({ document, matchMedia: (q) => { query = q; return media; } });
  const keydown = (key) => handlers.get('document:keydown:0')({ key });
  const pointerdown = (target) => { handlers.get('document:pointerdown:0')({ target }); handlers.get('document:pointerdown:1')({ target }); };
  assert.equal(query, NAV_COLLAPSE_QUERY);
  assert.deepEqual([button.hidden, panel.hidden, button.attributes['aria-expanded']], [false, true, 'false']);
  handlers.get('button:click')({ detail: 0 });
  assert.deepEqual([panel.hidden, button.attributes['aria-expanded']], [false, 'true'], 'Enter/Space opens');
  document.activeElement = link;
  keydown('Escape');
  assert.deepEqual([panel.hidden, document.activeElement], [true, button], 'Escape closes and returns focus');
  handlers.get('container:pointerenter')({ pointerType: 'mouse' });
  assert.equal(panel.hidden, false, 'mouse hover opens');
  handlers.get('button:click')({ detail: 1 });
  assert.equal(panel.hidden, false, 'a click after hover-opening keeps it open');
  handlers.get('container:pointerleave')({ pointerType: 'mouse' });
  assert.equal(panel.hidden, true);
  handlers.get('container:pointerenter')({ pointerType: 'touch' });
  assert.equal(panel.hidden, true, 'touch does not hover-open');
  handlers.get('button:click')({ detail: 1 });
  pointerdown({});
  assert.equal(panel.hidden, true, 'outside pointer-down closes');
  handlers.get('button:click')({ detail: 0 });
  handlers.get('panel:click')({ target: { closest: () => link } });
  assert.equal(panel.hidden, true, 'activating a view closes');
  handlers.get('button:click')({ detail: 0 });
  handlers.get('container:focusout')({ relatedTarget: {} });
  assert.equal(panel.hidden, true, 'focus leaving closes');
  media.matches = true;
  handlers.get('media:change')();
  assert.deepEqual([button.hidden, panel.hidden], [true, false], 'collapsed menu lists the views inline');
});
