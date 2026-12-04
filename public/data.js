/* data.js – Genom tian. Allt innehåll på ett ställe.
   Varje uppgift har två steg: först fylls tian (eller tiotalet), sedan läggs resten till.
   Steg 1: a + x = 10 (plus) eller a − x = 10 (minus). Steg 2: 10 + rest = svar. */
window.GT = {
  nivaer: [
    { nr: 1, intro: 'Nivå ett. Plus. Fyll tian först.' },
    { nr: 2, intro: 'Nivå två. Minus. Fyll tian först.' },
    { nr: 3, intro: 'Nivå tre. Avrunda till ett jämnt tiotal.' }
  ],

  uppgifter: [
    /* ---------- nivå 1: addition genom tian ---------- */
    { niva: 1, a: 7, op: '+', b: 5, svar: 12, x: 3, rest: 2,
      steg1: { text: '7 + ▢ = 10', ratt: 3, val: [2, 3, 4] },
      steg2: { text: '10 + 2 = ▢', ratt: 12, val: [11, 12, 13] },
      forklaring: 'Sju plus tre är tio. Tio plus två är tolv.' },
    { niva: 1, a: 8, op: '+', b: 5, svar: 13, x: 2, rest: 3,
      steg1: { text: '8 + ▢ = 10', ratt: 2, val: [1, 2, 3] },
      steg2: { text: '10 + 3 = ▢', ratt: 13, val: [12, 13, 14] },
      forklaring: 'Åtta plus två är tio. Tio plus tre är tretton.' },
    { niva: 1, a: 9, op: '+', b: 6, svar: 15, x: 1, rest: 5,
      steg1: { text: '9 + ▢ = 10', ratt: 1, val: [1, 2, 3] },
      steg2: { text: '10 + 5 = ▢', ratt: 15, val: [14, 15, 16] },
      forklaring: 'Nio plus ett är tio. Tio plus fem är femton.' },
    { niva: 1, a: 6, op: '+', b: 8, svar: 14, x: 4, rest: 4,
      steg1: { text: '6 + ▢ = 10', ratt: 4, val: [3, 4, 5] },
      steg2: { text: '10 + 4 = ▢', ratt: 14, val: [13, 14, 15] },
      forklaring: 'Sex plus fyra är tio. Tio plus fyra är fjorton.' },
    { niva: 1, a: 9, op: '+', b: 8, svar: 17, x: 1, rest: 7,
      steg1: { text: '9 + ▢ = 10', ratt: 1, val: [1, 2, 3] },
      steg2: { text: '10 + 7 = ▢', ratt: 17, val: [16, 17, 18] },
      forklaring: 'Nio plus ett är tio. Tio plus sju är sjutton.' },

    /* ---------- nivå 2: subtraktion genom tian ---------- */
    { niva: 2, a: 15, op: '−', b: 8, svar: 7, x: 5, rest: 3,
      steg1: { text: '15 − ▢ = 10', ratt: 5, val: [4, 5, 6] },
      steg2: { text: '10 − 3 = ▢', ratt: 7, val: [6, 7, 8] },
      forklaring: 'Femton minus fem är tio. Tio minus tre är sju.' },
    { niva: 2, a: 14, op: '−', b: 6, svar: 8, x: 4, rest: 2,
      steg1: { text: '14 − ▢ = 10', ratt: 4, val: [3, 4, 5] },
      steg2: { text: '10 − 2 = ▢', ratt: 8, val: [7, 8, 9] },
      forklaring: 'Fjorton minus fyra är tio. Tio minus två är åtta.' },
    { niva: 2, a: 13, op: '−', b: 7, svar: 6, x: 3, rest: 4,
      steg1: { text: '13 − ▢ = 10', ratt: 3, val: [2, 3, 4] },
      steg2: { text: '10 − 4 = ▢', ratt: 6, val: [5, 6, 7] },
      forklaring: 'Tretton minus tre är tio. Tio minus fyra är sex.' },
    { niva: 2, a: 16, op: '−', b: 9, svar: 7, x: 6, rest: 3,
      steg1: { text: '16 − ▢ = 10', ratt: 6, val: [5, 6, 7] },
      steg2: { text: '10 − 3 = ▢', ratt: 7, val: [6, 7, 8] },
      forklaring: 'Sexton minus sex är tio. Tio minus tre är sju.' },
    { niva: 2, a: 17, op: '−', b: 9, svar: 8, x: 7, rest: 2,
      steg1: { text: '17 − ▢ = 10', ratt: 7, val: [6, 7, 8] },
      steg2: { text: '10 − 2 = ▢', ratt: 8, val: [7, 8, 9] },
      forklaring: 'Sjutton minus sju är tio. Tio minus två är åtta.' },

    /* ---------- nivå 3: avrunda till jämnt tiotal ---------- */
    { niva: 3, a: 38, op: '+', b: 7, svar: 45, x: 2, rest: 5, tio: 40,
      steg1: { text: '38 + ▢ = 40', ratt: 2, val: [1, 2, 3] },
      steg2: { text: '40 + 5 = ▢', ratt: 45, val: [44, 45, 46] },
      forklaring: 'Trettioåtta plus två är fyrtio. Fyrtio plus fem är fyrtiofem.' },
    { niva: 3, a: 47, op: '+', b: 5, svar: 52, x: 3, rest: 2, tio: 50,
      steg1: { text: '47 + ▢ = 50', ratt: 3, val: [2, 3, 4] },
      steg2: { text: '50 + 2 = ▢', ratt: 52, val: [51, 52, 53] },
      forklaring: 'Fyrtiosju plus tre är femtio. Femtio plus två är femtiotvå.' },
    { niva: 3, a: 29, op: '+', b: 6, svar: 35, x: 1, rest: 5, tio: 30,
      steg1: { text: '29 + ▢ = 30', ratt: 1, val: [1, 2, 3] },
      steg2: { text: '30 + 5 = ▢', ratt: 35, val: [34, 35, 36] },
      forklaring: 'Tjugonio plus ett är trettio. Trettio plus fem är trettiofem.' },
    { niva: 3, a: 56, op: '+', b: 8, svar: 64, x: 4, rest: 4, tio: 60,
      steg1: { text: '56 + ▢ = 60', ratt: 4, val: [3, 4, 5] },
      steg2: { text: '60 + 4 = ▢', ratt: 64, val: [63, 64, 65] },
      forklaring: 'Femtiosex plus fyra är sextio. Sextio plus fyra är sextiofyra.' },
    { niva: 3, a: 68, op: '+', b: 7, svar: 75, x: 2, rest: 5, tio: 70,
      steg1: { text: '68 + ▢ = 70', ratt: 2, val: [1, 2, 3] },
      steg2: { text: '70 + 5 = ▢', ratt: 75, val: [74, 75, 76] },
      forklaring: 'Sextioåtta plus två är sjuttio. Sjuttio plus fem är sjuttiofem.' }
  ],

  fraser: {
    start: 'Genom tian. Först fyller du tian, sedan lägger du till resten.',
    n1: 'Nivå ett. Plus. Fyll tian först.',
    n2: 'Nivå två. Minus. Fyll tian först.',
    n3: 'Nivå tre. Avrunda till ett jämnt tiotal.',
    ratt1: 'Rätt. Nu är tian full.',
    ratt2: 'Rätt!',
    fel: 'Nästan. Prova igen.',
    klar1: 'Nivå ett är klar!',
    klar2: 'Nivå två är klar!',
    klar3: 'Nivå tre är klar!',
    slut: 'Alla nivåer är klara! Du räknar genom tian.'
  }
};
