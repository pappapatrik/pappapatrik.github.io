"use strict";
// Gatan: strömmen går, och sedan är det bara ficklampan kvar. Allt ritas i spelets egna bildpunkter och förstoras jämnt.
// Bilderna är tagna ur spelet: samma gata med ström, utan ström och i fullt ljus.
const Gatan = (() => {
  const B = 960, H0 = 540, DU = [448, 362], HALV = 0.42, LANGD = 330;
  const FRUSNA = [[[232, 238], [640, 222], [256, 478], [752, 462]], [[304, 278], [584, 254], [328, 446], [624, 462]], [[384, 326], [512, 318], [392, 407], [512, 414]]];
  const LYKTOR = [[136, 347], [328, 235], [504, 347], [872, 347]];
  const PLATSER = [[160, 306], [550, 424], [640, 308], [488, 160], [217, 160], [328, 336]]; // var det går att leta, i samma ordning som sakerna i saker.png
  let c, q, k, bild, ljus, W, H, skala, kam = [0, 0], mus = null, sikte = 0.5, tid = 0, slut = 0, snosteg = 0;
  const flingor = Array.from({ length: 150 }, () => [Math.random() * B, Math.random() * H0, 5 + Math.random() * 13, Math.random() * 9]);
  const de = FRUSNA[0].map(() => ({ steg: 0, kvar: 5 + Math.random() * 4, sedd: false }));
  const klam = (v, a, b) => Math.min(b, Math.max(a, v));
  const ladda = (n) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `../bild/frost/${n}.webp`; });
  const skil = (a, b) => Math.abs(Math.atan2(Math.sin(a - b), Math.cos(a - b)));
  const belyst = ([x, y]) => slut > 0.6 && Math.hypot(x - DU[0], y - DU[1]) < LANGD && skil(Math.atan2(y - DU[1], x - DU[0]), sikte) < HALV;

  const storlek = () => {
    if (!c) return;
    const r = c.parentElement.getBoundingClientRect();
    skala = Math.max(2, Math.ceil(Math.max(r.width / B, r.height / H0))); W = Math.ceil(r.width / skala); H = Math.ceil(r.height / skala);
    c.width = W; c.height = H; c.style.width = W * skala + "px"; c.style.height = H * skala + "px"; kamera(1);
  };
  const kamera = (hur) => {
    const vidd = Math.min(170, Math.max(12, (640 - W) / 2)), x = klam((W < 400 ? 448 : 420) - W / 2 + (mus ? mus[0] / (W * skala) - 0.5 : 0) * 2 * vidd, 0, B - W), y = klam(100, 0, H0 - H);
    kam[0] += (x - kam[0]) * hur; kam[1] += (y - kam[1]) * hur;
  };
  const ljusbild = () => { // gatan i fullt ljus, med de Frusna där de står just nu
    const g = ljus.getContext("2d"); g.drawImage(bild.ljus, 0, 0);
    de.forEach((f, i) => { const [x, y] = FRUSNA[f.steg][i], a = x - 13, b = Math.max(176, y - 30); g.drawImage(bild.frusna, a, b - 176 + 364 * f.steg, 26, y + 8 - b, a, b, 26, y + 8 - b); });
  };
  const friskar = () => { // bara figuren själv ska ligga över ljuskäglan, så det som är lika med gatan bakom tas bort
    const d = document.createElement("canvas"); d.width = 128; d.height = 96; const g = d.getContext("2d", { willReadFrequently: true }), pix = () => g.getImageData(0, 0, 128, 96);
    for (let i = 0; i < 4; i++) { g.drawImage(bild.morker, 432, 332, 32, 48, i * 32, 0, 32, 48); g.drawImage(bild.ljus, 432, 332, 32, 48, i * 32, 48, 32, 48); }
    const bak = pix().data; g.drawImage(bild.du, 0, 0); const fram = pix(), f = fram.data, lika = (n) => Math.abs(f[n] - bak[n]) + Math.abs(f[n + 1] - bak[n + 1]) + Math.abs(f[n + 2] - bak[n + 2]) < 12;
    for (let y = 0; y < 48; y++) for (let x = 0; x < 128; x++) { const a = (y * 128 + x) * 4, b = a + 48 * 128 * 4; if (lika(b)) f[a + 3] = f[b + 3] = 0; }
    g.putImageData(fram, 0, 0); return d;
  };
  const kagla = (halv, r, styrka) => { q.save(); q.beginPath(); q.moveTo(...DU); q.arc(...DU, r, sikte - halv, sikte + halv); q.closePath(); q.clip(); q.globalAlpha = styrka; q.drawImage(ljus, 0, 0); q.restore(); };
  const blink = (nar) => tid < nar ? 1 : tid < nar + 0.45 ? (Math.floor(tid * 22 + nar * 9) % 3 ? 0 : 0.8) : 0;

  const rita = () => {
    q.setTransform(1, 0, 0, 1, -Math.round(kam[0]), -Math.round(kam[1])); q.globalAlpha = 1; q.drawImage(bild.morker, 0, 0);
    if (!slut) {
      for (let i = 0; i < 10; i++) { q.globalAlpha = blink(1.2 + i * 0.13 + (i % 3) * 0.07); if (q.globalAlpha) q.drawImage(bild.strom, i * 96, 0, 96, 176, i * 96, 0, 96, 176); }
      LYKTOR.forEach(([x, y], i) => { const a = blink(2.1 + i * 0.22); if (!a) return; q.save(); q.beginPath(); q.rect(0, 176, B, H0); q.clip(); q.beginPath(); q.arc(x, y, 106, 0, 7); q.clip(); q.globalAlpha = a; q.drawImage(bild.strom, 0, 0); q.restore(); });
    } else {
      const tand = slut < 0.6 ? 0 : slut < 1.1 ? (Math.floor(slut * 18) % 3 ? 0.25 : 1) : 1;
      if (tand) { kagla(1.1, 74, 0.22 * tand); kagla(HALV, LANGD, 0.4 * tand); kagla(HALV, LANGD * 0.65, 0.42 * tand); kagla(HALV, LANGD * 0.35, 0.72 * tand); }
      const hall = ((Math.round(sikte / (Math.PI / 2)) % 4) + 4) % 4; // öster, söder, väster, norr
      q.globalAlpha = 1; q.drawImage(bild.du, hall * 32, 0, 32, 48, 432, 332, 32, 48);
      if (tand) { q.globalAlpha = 0.6 * tand; q.drawImage(bild.du, hall * 32, 48, 32, 48, 432, 332, 32, 48); }
    }
    q.setTransform(1, 0, 0, 1, 0, 0);
    for (const f of flingor) {
      const x = Math.floor(((f[0] + snosteg * 4 + Math.sin(snosteg * 0.7 + f[3]) * 5 - kam[0]) % W + W) % W), y = Math.floor(((f[1] + snosteg * f[2] - kam[1]) % H + H) % H);
      q.globalAlpha = belyst([x + kam[0], y + kam[1]]) ? 0.95 : 0.3; q.fillStyle = "#dfe8f6"; q.fillRect(x, y, 1, 1);
    }
    q.globalAlpha = 1;
  };
  const steg = (d) => {
    if (!bild) return;
    tid += d; snosteg += d;
    if (!slut && tid > 3.4) { slut = 0.001; api.morkt(); } else if (slut) slut += d;
    kamera(1 - Math.exp(-d * 4));
    const mal = mus ? Math.atan2(mus[1] / skala + kam[1] - DU[1], mus[0] / skala + kam[0] - DU[0]) : Math.PI / 2 + Math.sin(snosteg * 0.45) * 2.2;
    sikte += Math.atan2(Math.sin(mal - sikte), Math.cos(mal - sikte)) * (1 - Math.exp(-d * (mus ? 11 : 4)));
    let ny = false; // de rör sig bara när ljuset är någon annanstans
    if (slut > 3) de.forEach((f, i) => { if (belyst(FRUSNA[f.steg][i])) { f.sedd = true; return; } f.kvar -= d * (f.sedd ? 1.6 : 1); if (f.kvar < 0 && f.steg < 2) { f.steg++; f.sedd = false; f.kvar = 7 + Math.random() * 6; ny = true; } });
    if (ny) ljusbild();
    rita(); api.ruta();
  };
  const api = {
    PLATSER, belyst, steg, storlek, morkt() {}, ruta() {},
    async start(canvas) {
      c = canvas; q = c.getContext("2d"); ljus = document.createElement("canvas"); ljus.width = B; ljus.height = H0;
      const n = ["strom", "morker", "ljus", "frusna", "du"], b = await Promise.all(n.map((x) => ladda("gata-" + x))); if (b.some((x) => !x)) return false;
      bild = Object.fromEntries(n.map((x, i) => [x, b[i]])); bild.du = friskar(); ljusbild(); storlek(); return true;
    },
    stilla() { tid = 9; slut = 9; sikte = 0.35; api.morkt(); rita(); api.ruta(); },
    hoppa() { if (!slut) tid = 9; },
    sikta(x, y) { mus = x === null ? null : [x, y]; },
    siktaPa(i) { const [x, y] = PLATSER[i]; mus = [(x - kam[0]) * skala, (y - kam[1]) * skala]; if (stillaLage) { sikte = Math.atan2(y - DU[1], x - DU[0]); rita(); api.ruta(); } },
    paSkarm: ([x, y]) => [klam((x - Math.round(kam[0])) * skala, 56, W * skala - 70), klam((y - Math.round(kam[1])) * skala, 24, H * skala - 30)]
  };
  const stillaLage = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return api;
})();
