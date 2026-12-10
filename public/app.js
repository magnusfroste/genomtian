/* app.js – Genom tian.
   Huvudräkning genom tian för förskoleklass och åk 1–3 (Lgr22 MA.1-3.1.7).
   Två tryck per uppgift: fyll tian, lägg sedan till resten.
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3 via __rost. */
(function () {
'use strict';
const D = window.GT;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, steg: 0, forsok: 0, stjarnor: [0, 0, 0],
  fas: 'vila', t: 0, puls: 0, ljud: true, klart: false
};

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}
function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten (samma figur som i hela familjen) ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- ljud (WebAudio, skapas vid första tryck) ---------- */
let AC = null;
function pip(frek, dur, typ) {
  if (!S.ljud) return;
  try {
    if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = typ || 'sine';
    o.frequency.value = frek;
    g.gain.value = 0.06;
    o.connect(g); g.connect(AC.destination);
    const n = AC.currentTime;
    o.start(n);
    g.gain.exponentialRampToValueAtTime(0.0008, n + dur);
    o.stop(n + dur + 0.02);
  } catch (e) {}
}

/* ---------- canvas och layout ---------- */
let duk, ctx, scen;
const L = { w: 0, h: 0, kort: [], ram: null, eqY: 0, uppgY: 0, kortY: 0, kortH: 0 };

function layout() {
  if (!scen) return;
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  L.w = r.width; L.h = r.height;
  const w = L.w, h = L.h;

  L.uppgY = Math.max(28, h * 0.09);
  L.ram = { x: 0, y: h * 0.19, cell: 0, celler: 0 };
  const cell = Math.max(18, Math.min(w * 0.082, h * 0.062));
  L.ram.cell = cell;
  L.eqY = h * 0.19 + cell * 2 + h * 0.10;

  L.kortH = Math.max(88, Math.min(h * 0.22, 132));
  L.kortY = h - L.kortH - Math.max(10, h * 0.035);
  const gap = Math.max(10, w * 0.022);
  const kw = (w * 0.92 - gap * 2) / 3;
  const x0 = (w - (kw * 3 + gap * 2)) / 2;
  L.kort = [0, 1, 2].map(function (k) {
    return { x: x0 + k * (kw + gap), y: L.kortY, w: kw, h: L.kortH };
  });
}

function ruta(x, y, w, h, r) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

function uppgift() { return D.uppgifter[S.iGlobal]; }

/* ---------- tio-ramen (nivå 1–2) ---------- */
function ritaRam(n, accentFran, borttagna) {
  const u = uppgift();
  const celler = (u.a > 10 || n > 10) ? 20 : 10;
  const c = L.ram.cell, w = L.w;
  const ramBredd = 5 * c, ramHojd = 2 * c;
  const mellan = c * 0.45;
  const antalRamar = celler / 10;
  const totW = antalRamar * ramBredd + (antalRamar - 1) * mellan;
  const x0 = (w - totW) / 2, y0 = L.ram.y;

  for (let k = 0; k < celler; k += 1) {
    const ram = Math.floor(k / 10), inne = k % 10;
    const kol = inne % 5, rad = Math.floor(inne / 5);
    const x = x0 + ram * (ramBredd + mellan) + kol * c;
    const y = y0 + rad * c;
    ruta(x + 2, y + 2, c - 4, c - 4, Math.max(4, c * 0.16));
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#E3D9C7';
    ctx.lineWidth = 2;
    ctx.stroke();
    if (k < n) {
      const ärBorta = borttagna > 0 && k >= n - borttagna;
      const cx = x + c / 2, cy = y + c / 2, rr = c * 0.30;
      if (ärBorta) {
        ctx.strokeStyle = '#B9AE9A';
        ctx.lineWidth = Math.max(2, c * 0.06);
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(cx - rr * 0.8, cy - rr * 0.8); ctx.lineTo(cx + rr * 0.8, cy + rr * 0.8);
        ctx.moveTo(cx + rr * 0.8, cy - rr * 0.8); ctx.lineTo(cx - rr * 0.8, cy + rr * 0.8);
        ctx.stroke();
      } else {
        ctx.fillStyle = (accentFran != null && k >= accentFran) ? '#2A6F7F' : '#8A5A33';
        ctx.beginPath(); ctx.arc(cx, cy, rr, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
}

/* ---------- tallinjen (nivå 3) ---------- */
function ritaLinje(n) {
  const w = L.w, h = L.h;
  const x0 = w * 0.08, x1 = w * 0.92;
  const y = L.ram.y + Math.max(30, h * 0.09);
  const u = uppgift();
  const max = Math.ceil((u.svar + 5) / 10) * 10;
  const steg = 10;
  ctx.strokeStyle = '#D8CCB6';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(x1, y); ctx.stroke();
  const fx = function (v) { return x0 + (v / max) * (x1 - x0); };
  for (let v = 0; v <= max; v += steg) {
    const x = fx(v);
    ctx.beginPath(); ctx.moveTo(x, y - 8); ctx.lineTo(x, y + 8); ctx.stroke();
    ctx.fillStyle = '#6E6758';
    ctx.font = '600 ' + Math.round(Math.min(w * 0.028, 22)) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(String(v), x, y + 12);
  }
  /* fylld sträcka från 0 till n */
  ctx.strokeStyle = '#2A6F7F';
  ctx.lineWidth = Math.max(6, h * 0.012);
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(fx(n), y); ctx.stroke();
  ctx.fillStyle = '#2A6F7F';
  ctx.beginPath(); ctx.arc(fx(n), y, Math.max(9, h * 0.016), 0, Math.PI * 2); ctx.fill();
}

/* ---------- ekvation med pulserande tom ruta ---------- */
function ritaEkvation(text, y, storlek, puls) {
  const delar = text.split('▢');
  const font = '800 ' + Math.round(storlek) + 'px system-ui, -apple-system, sans-serif';
  ctx.font = font;
  ctx.textBaseline = 'middle';
  const fore = delar[0] || '';
  const efter = delar[1] || '';
  const bf = ctx.measureText(fore).width;
  const be = ctx.measureText(efter).width;
  const boxW = storlek * 0.78, boxH = storlek * 1.02;
  const tot = bf + boxW + be;
  let x = (L.w - tot) / 2;
  ctx.fillStyle = '#2C2A26';
  ctx.textAlign = 'left';
  ctx.fillText(fore, x, y);
  x += bf;
  ruta(x, y - boxH / 2, boxW, boxH, storlek * 0.16);
  ctx.fillStyle = 'rgba(42,111,127,.07)';
  ctx.fill();
  const a = puls ? (0.45 + 0.4 * Math.sin(S.puls / 300)) : 0.9;
  ctx.strokeStyle = 'rgba(42,111,127,' + a.toFixed(3) + ')';
  ctx.lineWidth = Math.max(3, storlek * 0.06);
  ctx.setLineDash(puls ? [] : [8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);
  x += boxW;
  ctx.fillStyle = '#2C2A26';
  ctx.fillText(efter, x, y);
}

/* ---------- text som bryts ---------- */
function ritaText(text, y, storlek, farg) {
  const maxW = L.w * 0.9;
  ctx.font = '600 ' + Math.round(storlek) + 'px system-ui, sans-serif';
  const ord = text.split(' ');
  const rader = [];
  let rad = '';
  ord.forEach(function (o) {
    const test = rad ? rad + ' ' + o : o;
    if (ctx.measureText(test).width > maxW && rad) { rader.push(rad); rad = o; }
    else rad = test;
  });
  if (rad) rader.push(rad);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillStyle = farg;
  rader.forEach(function (r, k) { ctx.fillText(r, L.w / 2, y + k * storlek * 1.25); });
}

/* ---------- rita hela scenen ---------- */
function rita() {
  const w = L.w, h = L.h;
  ctx.clearRect(0, 0, w, h);
  if (!L.w) return;
  const u = uppgift();
  const steg = u[S.steg === 0 ? 'steg1' : 'steg2'];

  /* uppgiften högst upp */
  const upStor = Math.min(w * 0.13, h * 0.15, 96);
  ctx.font = '800 ' + Math.round(upStor) + 'px system-ui, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillStyle = '#2C2A26';
  ctx.fillText(u.a + ' ' + u.op + ' ' + u.b, w / 2, L.uppgY);

  /* två stegprickar */
  const dr = Math.max(5, upStor * 0.08);
  for (let k = 0; k < 2; k += 1) {
    ctx.beginPath();
    ctx.arc(w / 2 - dr * 2 + k * dr * 4, L.uppgY + upStor * 0.62, dr, 0, Math.PI * 2);
    ctx.fillStyle = (k < S.steg || S.fas === 'ratt') ? '#2A6F7F' : '#E3D9C7';
    ctx.fill();
  }

  /* bilden av talet */
  if (S.niva === 2) {
    ritaLinje(S.steg === 0 ? u.a : u.tio);
  } else if (S.steg === 0) {
    ritaRam(u.a, null, 0);
  } else if (u.op === '+') {
    ritaRam(u.a + u.x, u.a, 0);
  } else {
    ritaRam(u.a - u.x, null, 0);
  }

  /* ekvationen */
  const eqStor = Math.min(w * 0.085, h * 0.10, 66);
  ritaEkvation(steg.text, L.eqY, eqStor, S.fas === 'spela');

  /* förklaringen efter rätt svar (också för den som spelar utan ljud) */
  if (S.fas === 'ratt') {
    ritaText(u.forklaring, L.eqY + eqStor * 0.95, Math.max(17, Math.min(w * 0.032, 26)), '#4F8F52');
  }

  /* korten */
  L.kort.forEach(function (b, k) {
    const rätt = steg.val[k] === steg.ratt;
    ctx.save();
    ruta(b.x, b.y, b.w, b.h, Math.max(12, b.h * 0.18));
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(44,42,38,.10)';
    ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fill();
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#E3D9C7';
    ctx.lineWidth = 3;
    ctx.stroke();
    if (S.fas === 'spela' && S.forsok >= 2 && rätt) {
      const a = 0.45 + 0.4 * Math.sin(S.puls / 260);
      ctx.strokeStyle = 'rgba(232,185,74,' + a.toFixed(3) + ')';
      ctx.lineWidth = 6;
      ruta(b.x - 5, b.y - 5, b.w + 10, b.h + 10, Math.max(14, b.h * 0.2));
      ctx.stroke();
    }
    if (S.fas === 'ratt' && rätt) {
      ctx.strokeStyle = '#4F8F52'; ctx.lineWidth = 5;
      ruta(b.x - 4, b.y - 4, b.w + 8, b.h + 8, Math.max(14, b.h * 0.2));
      ctx.stroke();
    }
    ctx.fillStyle = '#2C2A26';
    ctx.font = '800 ' + Math.round(Math.min(b.h * 0.52, b.w * 0.46)) + 'px system-ui, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(String(steg.val[k]), b.x + b.w / 2, b.y + b.h / 2);
    ctx.restore();
  });
}

/* ---------- spel ---------- */
S.iGlobal = 0;

function indexFor(niva) {
  return D.uppgifter.map(function (u, k) { return k; })
    .filter(function (k) { return D.uppgifter[k].niva === niva + 1; });
}

function startaNiva(nr) {
  S.niva = nr;
  S.stjarnor[nr] = 0;
  S.klart = false;
  $('#nivaKnapp').textContent = String(nr + 1);
  $('#ruta').hidden = true;
  $('#spel').hidden = false;
  $('#hud').hidden = false;
  startaUppgift(0);
}

function startaUppgift(idx) {
  const lista = indexFor(S.niva);
  S.i = idx;
  S.iGlobal = lista[idx];
  S.steg = 0;
  S.forsok = 0;
  S.fas = 'spela';
  S.t = 0;
  layout();
  rita();
  uppdateraHud();
  skicka('round_start');
  if (idx === 0) tala(D.fraser['n' + (S.niva + 1)]);
}

function uppdateraHud() {
  const lista = indexFor(S.niva);
  let sum = 0;
  S.stjarnor.forEach(function (v) { sum += v; });
  $('#stjarnText').textContent = String(sum);
  const p = $('#prickar');
  p.innerHTML = '';
  for (let k = 0; k < lista.length; k += 1) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'fylld';
    p.appendChild(i);
  }
}

function svara(k) {
  if (S.fas !== 'spela') return false;
  const u = uppgift();
  const steg = u[S.steg === 0 ? 'steg1' : 'steg2'];
  if (k < 0 || k > 2) return false;
  if (steg.val[k] === steg.ratt) {
    S.t = 0;
    if (S.steg === 0) {
      S.steg = 1;
      S.forsok = 0;
      pip(660, 0.14, 'triangle');
      tala(D.fraser.ratt1);
      skicka('round_done', 50);
      rita();
      return true;
    }
    /* hela uppgiften rätt */
    S.fas = 'ratt';
    if (S.forsok === 0) S.stjarnor[S.niva] += 1;
    pip(660, 0.16, 'triangle');
    setTimeout(function () { pip(880, 0.22, 'triangle'); }, 150);
    tala(u.forklaring);
    skicka('round_done', 100);
    uppdateraHud();
    rita();
    return true;
  }
  S.forsok += 1;
  pip(210, 0.22, 'sine');
  tala(D.fraser.fel);
  skicka('hint');
  rita();
  return false;
}

function nasta() {
  const lista = indexFor(S.niva);
  if (S.i + 1 < lista.length) startaUppgift(S.i + 1);
  else nivaKlar();
}

function nivaKlar() {
  const sista = S.niva === 2;
  tala(sista ? D.fraser.slut : D.fraser['klar' + (S.niva + 1)]);
  skicka('level', S.niva + 1);
  S.fas = 'vila';
  let sum = 0;
  S.stjarnor.forEach(function (v) { sum += v; });
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? 'Alla nivåer är klara!' : '';
  $('#rutaSiffra').textContent = '★ ' + sum + (sista ? '/15' : '/' + (S.niva + 1) * 5);
  $('#ruta').hidden = false;
  $('#rutaKnapp').focus();
  if (sista) { S.klart = true; skicka('round_done', 100); }
}

/* ---------- klocka ---------- */
let sistaTid = 0;
let sistaFrame = Date.now();
function step(ms) {
  S.puls += ms;
  if (S.fas === 'spela') {
    S.t += ms;
  } else if (S.fas === 'ratt') {
    S.t += ms;
    /* vänta in den inspelade förklaringen (och det som väntar i kön) innan nästa uppgift */
    const spelar = window.__rostTyst && !window.__rostTyst();
    if (S.t > 1400 && (!spelar || S.t > 30000)) { S.t = 0; nasta(); }
  }
}

function loop(ts) {
  const dt = sistaTid ? Math.min(120, ts - sistaTid) : 16;
  sistaTid = ts;
  sistaFrame = Date.now();
  if (S.fas !== 'vila') step(dt);
  if (S.fas === 'spela') rita();
  requestAnimationFrame(loop);
}

/* vakt: i en flik i bakgrunden stannar rAF, då driver intervallet klockan */
setInterval(function () {
  if (document.hidden) return;
  if (Date.now() - sistaFrame > 320 && S.fas !== 'vila') step(100);
}, 120);

/* ---------- inmatning ---------- */
function punkt(ev) {
  const r = duk.getBoundingClientRect();
  return { x: ev.clientX - r.left, y: ev.clientY - r.top };
}
function inne(b, p) {
  return p.x >= b.x && p.x <= b.x + b.w && p.y >= b.y && p.y <= b.y + b.h;
}
function tryck(p) {
  if (S.fas !== 'spela') return false;
  for (let k = 0; k < L.kort.length; k += 1) {
    if (inne(L.kort[k], p)) return svara(k);
  }
  return false;
}

function koppla() {
  scen = $('#duk');
  duk = $('#duk');
  ctx = duk.getContext('2d');

  duk.addEventListener('pointerdown', function (ev) {
    ev.preventDefault();
    if (!AC && S.ljud) pip(1, 0.01, 'sine');
    tryck(punkt(ev));
  }, { passive: false });

  window.addEventListener('resize', function () { layout(); if (S.fas !== 'vila') rita(); });
  window.addEventListener('orientationchange', function () { setTimeout(function () { layout(); if (S.fas !== 'vila') rita(); }, 250); });

  $('#spela').addEventListener('click', function () {
    $('#startskarm').hidden = true;
    $('#hud').hidden = false;
    $('#spel').hidden = false;
    layout();
    tala(D.fraser.start);
    startaNiva(0);
  });

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % 3);
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', S.ljud ? 'true' : 'false');
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) { if (window.__rostStopp) window.__rostStopp(); skicka('sound_off'); }
  });

  $('#rutaKnapp').addEventListener('click', function () {
    if (S.niva < 2) startaNiva(S.niva + 1);
    else startaNiva(0);
  });

  requestAnimationFrame(loop);
}

document.addEventListener('DOMContentLoaded', function () {
  $('#startkotte').innerHTML = kotten('glad');
  koppla();
  layout();
});

/* för test: window.__gt */
window.__gt = {
  S: S, L: L, startaNiva: startaNiva, startaUppgift: startaUppgift, step: step,
  svara: svara, nasta: nasta, rita: rita, layout: layout,
  uppgift: function () { return uppgift(); },
  steg: function () { return uppgift()[S.steg === 0 ? 'steg1' : 'steg2']; }
};
})();
