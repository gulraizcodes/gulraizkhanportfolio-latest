// Pure "state -> template values" functions, ported 1:1 from the Claude Design
// prototype's logic class (wordVals, prVals, faqVals, aiVals, tqVals, mobVals,
// fdVals, btVals). Used at build time (initial markup) and at runtime (binder).
//
// `act` supplies the side effects; at build time it is a no-op object.

export const initialState = () => ({ wh: null, iText: 'imagination', spoke: false });

const U = 'unconventional'.split('');
const ROT = [-9, 7, -4, 12, -7, 4, -11, 8, -3, 10, -8, 5, -6, 9];
const DY = [-3, 2, -5, 1, 4, -2, 3, -4, 2, -1, 5, -3, 1, -2];

function wordVals(st, act) {
  const h = st.wh;
  const set = (k) => () => { act.clearWordTimer(); act.setState({ wh: k }); if (k === 'i') act.scramble(); };
  return {
    gIn: set('g'), dIn: set('d'), cIn: set('c'), uIn: set('u'), iIn: set('i'),
    out: () => { act.clearWordTimer(); const g = h === 'g'; if (g) act.wordTimer(() => act.setState({ wh: null }), 220); else act.setState({ wh: null }); },
    speak: () => act.speak(),
    gO: h === 'g' ? 1 : 0, gY: h === 'g' ? '0px' : '6px',
    gHint: st.speaking ? 'PLAYING…' : st.spoke ? 'PLAY AGAIN' : 'PLAY PRONUNCIATION',
    gP: h === 'g' ? 'auto' : 'none', gB: st.speaking ? 'rgb(244,243,237)' : 'rgb(213,247,138)',
    dO: h === 'd' ? 1 : 0,
    cW: h === 'c' ? '100%' : '0%', cC: h === 'c' ? 'rgb(32,33,30)' : 'rgb(244,243,237)',
    uChars: U.map((c0, i) => ({
      c0,
      t: h === 'u' ? 'rotate(' + ROT[i] + 'deg) translateY(' + DY[i] + 'px)' : 'none',
      c: h === 'u' ? (i % 3 === 0 ? 'rgb(93,223,249)' : i % 3 === 1 ? 'rgb(200,166,237)' : 'rgb(244,204,86)') : 'rgb(244,243,237)',
    })),
    iC: h === 'i' ? 'rgb(213,247,138)' : 'rgb(244,243,237)',
  };
}

function fdVals(st, act) {
  const h = st.fdH ?? null, o = { off: () => act.setState({ fdH: null }) };
  for (let k = 0; k < 5; k++) {
    const on = h === k;
    o['on' + k] = () => act.setState({ fdH: k });
    o['s' + k] = on ? 1.18 : 1; o['bo' + k] = on ? 1 : 0; o['by' + k] = on ? '0px' : '6px';
    o['lo' + k] = h == null || on ? 1 : 0.35; o['z' + k] = on ? 20 : 3;
  }
  return o;
}

function aiVals(st, act) {
  const h = st.aiH ?? null, N = ['ChatGPT', 'Claude', 'Perplexity', 'Gemini', 'Grok'];
  const o = {
    hint: h !== null ? 'ASK ' + N[h].toUpperCase() + ' ↗' : 'PICK ONE · OPENS WITH A QUESTION ABOUT MY WORK',
    hc: h !== null ? 'rgb(213,247,138)' : 'rgb(120,124,110)',
    off: () => act.setState({ aiH: null }),
  };
  N.forEach((n, k) => { o['on' + k] = () => act.setState({ aiH: k }); });
  return o;
}

function faqVals(st, act) {
  const a = st.fqA !== undefined ? st.fqA : 0, o = {};
  for (let i = 0; i < 6; i++) {
    o['r' + i] = a === i ? '1fr' : '0fr';
    o['x' + i] = a === i ? 'rotate(45deg)' : 'rotate(0deg)';
    o['t' + i] = () => act.setState({ fqA: a === i ? -1 : i });
  }
  return o;
}

function prVals(st, act) {
  const w = st.pwA ?? 0, c = st.pwC ?? 0;
  const o = {
    wy: 'translateY(' + (-w * 100 / 3) + '%)',
    cy: 'translateY(' + (-c * 50) + '%)',
    ...Object.fromEntries(['1500', '2600', '3800'][w].split('').map((d, i) => ['wd' + i, 'translateY(' + (-d * 10) + '%)'])),
    ...Object.fromEntries(['5500', '8500'][c].split('').map((d, i) => ['cd' + i, 'translateY(' + (-d * 10) + '%)'])),
  };
  for (let i = 0; i < 3; i++) {
    o['wb' + i] = w === i ? 'rgb(255,255,255)' : 'transparent';
    o['wc' + i] = w === i ? 'rgb(32,33,30)' : 'rgb(101,102,94)';
    o['ws' + i] = w === i ? '0 1px 3px rgba(0,0,0,0.1)' : 'none';
    o['wt' + i] = () => act.setState({ pwA: i });
  }
  for (let i = 0; i < 2; i++) {
    o['lb' + i] = c === i ? 'rgb(255,255,255)' : 'transparent';
    o['lc' + i] = c === i ? 'rgb(32,33,30)' : 'rgb(101,102,94)';
    o['ls' + i] = c === i ? '0 1px 3px rgba(0,0,0,0.1)' : 'none';
    o['ct' + i] = () => act.setState({ pwC: i });
  }
  return o;
}

function btVals(st, act) {
  const b = st.btH ?? null, o = { off: () => act.setState({ btH: null }) };
  for (let k = 0; k < 8; k++) {
    const on = b === k;
    o['on' + k] = () => act.setState({ btH: k });
    o['t' + k] = on ? 'translateY(-18px)' : 'translateY(0px)';
    o['a' + k] = on ? 'translate(14px,-18px)' : 'translate(0px,0px)';
    o['b' + k] = on ? 'translate(0px,0px)' : 'translate(-14px,18px)';
    o['s' + k] = on ? 'translateY(-14px)' : 'translateY(0px)';
    o['a' + k + 's'] = on ? 'translate(12px,-12px)' : 'translate(0px,0px)';
    o['b' + k + 's'] = on ? 'translate(0px,0px)' : 'translate(-12px,12px)';
  }
  return o;
}

export const PEOPLE = [
  ['Alex Morgan', 'COO · BALLOGY', 'AM', 'rgb(213,247,138)'],
  ['Taylor Reed', 'CPO · VITALSYNC', 'TR', 'rgb(142,220,242)'],
  ['Jordan Lee', 'VP OPERATIONS · FITTRACK', 'JL', 'rgb(244,204,86)'],
  ['Morgan Blake', 'VP PRODUCT · HEALTHPULSE', 'MB', 'rgb(200,166,237)'],
];

function tqVals(st, act) {
  const i = st.tqI ?? 0, hv = !!st.tqH, p = PEOPLE[i];
  return {
    tap: () => act.tapTestimonial(),
    on: () => act.setState({ tqH: true }),
    off: () => act.setState({ tqH: false }),
    name: p[0], role: p[1], ini: p[2], bg: p[3], ho: hv ? 1 : 0, hy: hv ? '0px' : '4px',
  };
}

function mobVals(st, act) {
  const m = !!st.mMenu;
  return {
    menu: () => act.setState({ mMenu: !m }),
    mr: m ? '1fr' : '0fr', mbg: m ? 'rgb(213,247,138)' : 'rgb(17,17,16)', mfg: m ? 'rgb(17,17,16)' : 'rgb(244,243,237)',
    mic: m ? 'ph-x' : 'ph-list', gr: st.wh === 'g' ? '1fr' : '0fr', dO: st.wh === 'd' ? 'rgb(61,67,255)' : 'transparent',
  };
}

export function renderVals(st, act) {
  return { mob: mobVals(st, act), tq: tqVals(st, act), bt: btVals(st, act), pr: prVals(st, act), fq: faqVals(st, act), ai: aiVals(st, act), fd: fdVals(st, act), w: wordVals(st, act) };
}

export function resolve(vals, path) {
  return path.trim().split('.').reduce((o, k) => (o == null ? undefined : o[k]), vals);
}

// Build-time values: every action is inert.
const NOOP = new Proxy({}, { get: () => () => {} });
export const buildVals = () => renderVals(initialState(), NOOP);
