#!/usr/bin/env node
// Converts the Claude Design prototypes (project/Portfolio Site Desktop.dc.html and
// project/Portfolio Site Mobile.dc.html) into Astro section components.
//
// The markup and its inline styles are kept verbatim so the output matches the
// design pixel for pixel. Prototype-only syntax is translated:
//   style-hover / style-active / style-focus-visible  -> generated classes in src/styles/pseudo.css
//   style="...{{ x.y }}..."                           -> initial value + data-bs (re-bound at runtime)
//   class="...{{ x.y }}..."                           -> initial value + data-bc
//   <el>{{ x.y }}</el>                                -> initial text + data-bt
//   onClick/onMouseEnter/... ="{{ x.y }}"             -> data-on="click:x.y|..."
//   <sc-for list="{{ a.b }}" as="c">                  -> expanded statically
//
// Usage: node scripts/convert-design.mjs
import fs from 'node:fs';
import path from 'node:path';
import { parseFragment } from 'parse5';
import { buildVals, resolve } from '../src/scripts/vals.js';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const vals = buildVals();

const SOURCES = [
  {
    file: 'project/Portfolio Site Desktop.dc.html', dir: 'desktop', site: 'DesktopSite',
    names: { 'Nav': 'Nav', 'Hero': 'Hero', 'Experience & partners': 'Experience', 'Selected work': 'SelectedWork', 'About': 'About', 'Pricing': 'Pricing', 'FAQ': 'Faq', 'CTA & footer': 'Footer' },
  },
  {
    file: 'project/Portfolio Site Mobile.dc.html', dir: 'mobile', site: 'MobileSite',
    names: { 'M Nav': 'Nav', 'M Hero': 'Hero', 'M Experience': 'Experience', 'M Selected work': 'SelectedWork', 'M About': 'About', 'M Pricing': 'Pricing', 'M FAQ': 'Faq', 'M Footer': 'Footer' },
  },
];

const ICONS = {
  'https://cdn.jsdelivr.net/npm/simple-icons@9.21.0/icons/openai.svg': '/icons/openai.svg',
  'https://cdn.simpleicons.org/claude/f4f3ed': '/icons/claude.svg',
  'https://cdn.simpleicons.org/perplexity/f4f3ed': '/icons/perplexity.svg',
  'https://cdn.simpleicons.org/googlegemini/f4f3ed': '/icons/googlegemini.svg',
  'https://cdn.simpleicons.org/x/f4f3ed': '/icons/x.svg',
};

const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const escAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\{/g, '&#123;').replace(/\}/g, '&#125;');
const val = (p) => { const v = resolve(vals, p); if (v === undefined || typeof v === 'function') throw new Error('No initial value for ' + p); return v; };
const fill = (raw) => raw.replace(/\{\{\s*([\w.]+)\s*\}\}/g, (_, p) => escAttr(val(p)));

// ---- pseudo-class sheet (same semantics as the prototype runtime: `.cls:pseudo{decl !important}`) ----
const pseudo = new Map();
const importantify = (css) => css.split(';').map((d) => d.trim()).filter(Boolean).map((d) => (/!\s*important$/i.test(d) ? d : d + ' !important')).join(';');
const pseudoClass = (kind, css) => {
  const k = kind + '|' + css;
  if (!pseudo.has(k)) pseudo.set(k, { cls: 'dc-' + pseudo.size.toString(36), rule: `:${kind}{${importantify(css)}}` });
  return pseudo.get(k).cls;
};

const EVENTS = { onclick: 'click', onmouseenter: 'mouseenter', onmouseleave: 'mouseleave', onfocus: 'focusin', onblur: 'focusout' };

function rewriteTag(tag, attrStr, selfClose) {
  const attrs = [...attrStr.matchAll(/\s+([^\s=>/]+)(?:="([^"]*)")?/g)].map((m) => [m[1], m[2]]);
  const out = [], classes = [], on = [];
  let classAttr = null;
  for (const [name, raw] of attrs) {
    const lname = name.toLowerCase();
    if (lname.startsWith('style-')) { classes.push(pseudoClass(lname.slice(6), unescape(raw))); continue; }
    if (lname === 'ref') continue;
    if (EVENTS[lname]) { const m = raw.match(/^\{\{\s*([\w.]+)\s*\}\}$/); if (!m) throw new Error('bad handler ' + raw); on.push(EVENTS[lname] + ':' + m[1]); continue; }
    if (raw === undefined) { out.push(' ' + name); continue; }
    let v = raw;
    if (lname === 'src' && ICONS[unescape(v)]) v = ICONS[unescape(v)];
    else if (lname === 'src' && v.startsWith('fig/assets/')) v = '/assets/' + v.slice('fig/assets/'.length);
    if (v.includes('{{')) {
      if (lname === 'style') { out.push(` data-bs="${v}"`, ` style="${fill(v)}"`); continue; }
      if (lname === 'class') { classAttr = fill(v); out.push(` data-bc="${v}"`); continue; }
      throw new Error(`binding in unsupported attribute ${name}="${v}"`);
    }
    if (lname === 'class') { classAttr = v; continue; }
    out.push(` ${name}="${v}"`);
  }
  const cls = [classAttr, ...classes].filter(Boolean).join(' ');
  if (cls) out.unshift(` class="${cls}"`);
  if (on.length) out.push(` data-on="${on.join('|')}"`);
  return `<${tag}${out.join('')}${selfClose ? ' /' : ''}>`;
}

function convert(src) {
  let t = fs.readFileSync(path.join(ROOT, src.file), 'utf8');
  t = t.slice(t.indexOf('<div data-site'), t.lastIndexOf('</x-dc>'));
  // sc-for -> static expansion
  t = t.replace(/<sc-for list="\{\{\s*([\w.]+)\s*\}\}" as="(\w+)"[^>]*>([\s\S]*?)<\/sc-for>/g, (_, list, as, body) =>
    val(list).map((_, i) => body.replace(new RegExp('\\{\\{\\s*' + as + '\\.', 'g'), `{{ ${list}.${i}.`)).join(''));
  // text bindings -> data-bt on the parent
  t = t.replace(/(<[a-zA-Z][^>]*?)>\{\{\s*([\w.]+)\s*\}\}</g, (_, open, p) => `${open} data-bt="${p}">${escText(val(p))}<`);
  if (/>[^<]*\{\{/.test(t)) throw new Error('unhandled text binding');
  // start tags
  t = t.replace(/<([a-zA-Z][\w-]*)((?:\s+[^\s=>/]+(?:="[^"]*")?)*)\s*(\/?)>/g, (_, tag, a, sc) => rewriteTag(tag, a, sc));
  // Astro treats { } in text as expressions; the design has none, but be safe.
  t = t.replace(/>([^<]*)</g, (_, txt) => '>' + txt.replace(/\{/g, '&#123;').replace(/\}/g, '&#125;') + '<');

  const frag = parseFragment(t, { sourceCodeLocationInfo: true });
  const rootEl = frag.childNodes.find((n) => n.tagName);
  const inner = rootEl.childNodes.find((n) => n.tagName);
  const rootOpen = t.slice(rootEl.sourceCodeLocation.startTag.startOffset, rootEl.sourceCodeLocation.startTag.endOffset);
  const innerOpen = t.slice(inner.sourceCodeLocation.startTag.startOffset, inner.sourceCodeLocation.startTag.endOffset);

  const dir = path.join(ROOT, 'src/components', src.dir);
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const imports = [], body = [];
  for (const c of inner.childNodes) {
    if (!c.tagName) continue;
    const L = c.sourceCodeLocation, html = t.slice(L.startOffset, L.endOffset);
    const label = unescape((c.attrs.find((a) => a.name === 'data-screen-label') || {}).value || '');
    const name = src.names[label];
    if (name) {
      fs.writeFileSync(path.join(dir, name + '.astro'), `---\n// ${label} — generated from "${src.file}" by scripts/convert-design.mjs\n---\n${html}\n`);
      imports.push(`import ${name} from './${src.dir}/${name}.astro';`);
      body.push(`    <${name} />`);
    } else if ((c.attrs.find((a) => a.name === 'data-name') || {}).value === 'Seam') {
      const from = c.attrs.find((a) => a.name === 'style').value.match(/linear-gradient\((rgb\([^)]*\)) 50%, (rgb\([^)]*\)) 50%\)/);
      const cv = c.childNodes[0].attrs; const g = (n) => cv.find((a) => a.name === n).value;
      body.push(`    <Seam variant="${src.dir}" from="${g('data-from')}" to="${g('data-to')}" />`);
      if (!from) throw new Error('unexpected seam');
    } else throw new Error('Unknown section: ' + label);
  }
  fs.writeFileSync(path.join(ROOT, 'src/components', src.site + '.astro'),
`---
// Generated from "${src.file}" by scripts/convert-design.mjs
import Seam from './Seam.astro';
${imports.join('\n')}
---
${rootOpen}${innerOpen}
${body.join('\n')}
</div></div>
`);
  console.log(`${src.file}: ${body.length} blocks`);
}

SOURCES.forEach(convert);
fs.writeFileSync(path.join(ROOT, 'src/styles/pseudo.css'),
  '/* Generated by scripts/convert-design.mjs — hover/active/focus states from the design. */\n' +
  [...pseudo.values()].map((p) => `.${p.cls}${p.rule}`).join('\n') + '\n');
console.log(`pseudo classes: ${pseudo.size}`);
