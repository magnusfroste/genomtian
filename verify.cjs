/* verify.cjs – Genom tian. Körs med `node verify.cjs` i appmappen.
   Kontrollerar uppgifterna mot räkningen själv (oberoende av appens logik),
   svarskorten, förklaringarna, rösttäckningen och att ingen talsyntes finns. */
const fs = require('fs');
const path = require('path');

const PUB = path.join(__dirname, 'public');
const kod = fs.readFileSync(path.join(PUB, 'app.js'), 'utf8') + fs.readFileSync(path.join(PUB, 'data.js'), 'utf8');
const D = {};
new Function('window', fs.readFileSync(path.join(PUB, 'data.js'), 'utf8'))(D);
const GT = D.GT;

const ORD = {
  0: 'noll', 1: 'ett', 2: 'två', 3: 'tre', 4: 'fyra', 5: 'fem', 6: 'sex', 7: 'sju', 8: 'åtta', 9: 'nio', 10: 'tio',
  11: 'elva', 12: 'tolv', 13: 'tretton', 14: 'fjorton', 15: 'femton', 16: 'sexton', 17: 'sjutton', 18: 'arton', 19: 'nitton',
  20: 'tjugo', 30: 'trettio', 40: 'fyrtio', 50: 'femtio', 60: 'sextio', 70: 'sjuttio', 80: 'åttio', 90: 'nittio', 100: 'hundra'
};
function ord(n) {
  if (ORD[n]) return ORD[n];
  if (n < 100) {
    const tiotal = Math.floor(n / 10) * 10, ental = n % 10;
    return ORD[tiotal] + ORD[ental];
  }
  throw new Error('inget ord för ' + n);
}

let fel = [];
function kolla(villkor, text) { if (!villkor) fel.push(text); }

kolla(GT.uppgifter.length === 15, 'antal uppgifter: ' + GT.uppgifter.length);
[1, 2, 3].forEach(function (n) {
  const antal = GT.uppgifter.filter(function (u) { return u.niva === n; }).length;
  kolla(antal === 5, 'nivå ' + n + ' har ' + antal + ' uppgifter');
});

GT.uppgifter.forEach(function (u, i) {
  const namn = 'uppgift ' + (i + 1) + ' (' + u.a + ' ' + u.op + ' ' + u.b + ')';
  kolla([1, 2, 3].indexOf(u.niva) >= 0, namn + ': nivå');
  kolla(u.op === '+' || u.op === '−', namn + ': operator');
  kolla(Number.isInteger(u.a) && Number.isInteger(u.b), namn + ': heltal');
  kolla(u.b === u.x + u.rest, namn + ': b = x + rest');

  /* steg 1: a ± x = 10 (nivå 3: a + x = jämnt tiotal) */
  const s1 = u.steg1, s2 = u.steg2;
  if (u.niva === 3) {
    kolla(u.op === '+', namn + ': nivå 3 är addition');
    kolla(u.tio % 10 === 0, namn + ': jämnt tiotal');
    kolla(u.a + u.x === u.tio, namn + ': a + x = tiotalet');
    kolla(u.tio > u.a && u.tio - u.a < 10, namn + ': tiotalet är nästa tiotal');
    kolla(u.tio + u.rest === u.svar, namn + ': tiotal + rest = svar');
    kolla(s1.text === u.a + ' + ▢ = ' + u.tio, namn + ': steg 1-text');
    kolla(s2.text === u.tio + ' + ' + u.rest + ' = ▢', namn + ': steg 2-text');
  } else {
    kolla(u.a > 10 === (u.niva === 2), namn + ': talområde per nivå');
    if (u.op === '+') kolla(u.a + u.x === 10, namn + ': a + x = 10');
    else kolla(u.a - u.x === 10, namn + ': a − x = 10');
    if (u.op === '+') kolla(10 + u.rest === u.svar, namn + ': 10 + rest = svar');
    else kolla(10 - u.rest === u.svar, namn + ': 10 − rest = svar');
    kolla(s1.text === u.a + ' ' + u.op + ' ▢ = 10', namn + ': steg 1-text');
    kolla(s2.text === '10 ' + u.op + ' ' + u.rest + ' = ▢', namn + ': steg 2-text');
    kolla(u.svar === (u.op === '+' ? u.a + u.b : u.a - u.b), namn + ': svar stämmer med a op b');
  }
  kolla(s1.ratt === u.x, namn + ': steg 1 rätt = x');
  kolla(s2.ratt === u.svar, namn + ': steg 2 rätt = svar');

  [s1, s2].forEach(function (s, k) {
    kolla(s.val.length === 3, namn + ': steg ' + (k + 1) + ' har tre kort');
    kolla(new Set(s.val).size === 3, namn + ': steg ' + (k + 1) + ' unika kort');
    kolla(s.val.filter(function (v) { return v === s.ratt; }).length === 1, namn + ': exakt ett rätt kort');
    kolla(s.val.every(function (v) { return Number.isInteger(v) && v >= 0 && v < 100; }), namn + ': kort inom 0–99');
    kolla(s.text.indexOf('▢') > 0, namn + ': steg ' + (k + 1) + ' har en tom ruta');
  });

  /* förklaringen: alla tal utskrivna med ord, och rätt ordning */
  const f = u.forklaring || '';
  [u.a, u.x, u.niva === 3 ? u.tio : 10, u.rest, u.svar].forEach(function (n) {
    kolla(f.toLowerCase().indexOf(ord(n)) >= 0, namn + ': förklaringen saknar "' + ord(n) + '"');
  });
  kolla(/\.$/.test(f.trim()), namn + ': förklaringen slutar med punkt');
});

/* rösttäckning */
const linesPath = path.join(PUB, 'ljud', 'lines.js');
kolla(fs.existsSync(linesPath), 'ljud/lines.js saknas');
let ROST = {};
if (fs.existsSync(linesPath)) {
  new Function('window', fs.readFileSync(linesPath, 'utf8'))(ROST = {});
  ROST = ROST.__ROST || {};
}
const meningar = [];
Object.keys(GT.fraser).forEach(function (k) { meningar.push(GT.fraser[k]); });
GT.uppgifter.forEach(function (u) { meningar.push(u.forklaring); });
let utanFil = [];
meningar.forEach(function (m) {
  const id = ROST[m];
  if (!id || !fs.existsSync(path.join(PUB, 'ljud', id + '.mp3'))) utanFil.push(m);
});
kolla(utanFil.length === 0, 'repliker utan mp3: ' + utanFil.length + ' – ' + utanFil.slice(0, 3).join(' | '));

kolla(kod.indexOf('speechSynthesis') < 0, 'koden innehåller speechSynthesis');
kolla(/ljud\/lines\.js[\s\S]*ljud\/rosten\.js/.test(fs.readFileSync(path.join(PUB, 'index.html'), 'utf8')),
  'lines.js måste laddas före rosten.js');
kolla(fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').indexOf('kotten.js') > 0, 'kodsnutten kotten.js saknas');
kolla(fs.readFileSync(path.join(PUB, 'index.html'), 'utf8').indexOf('MA.1-3.1.7') > 0, 'Lgr22-punkten saknas i index.html');

console.log(fel.length === 0
  ? '0 fel – ' + GT.uppgifter.length + ' uppgifter, ' + meningar.length + ' repliker, ' + Object.keys(ROST).length + ' röstnycklar'
  : fel.length + ' fel:\n - ' + fel.join('\n - '));
process.exit(fel.length ? 1 : 0);
