"use strict";
// Kaminen: bränslet brinner ner, kylan kryper in från skärmens kanter, och ljuset syns från gatan om fönstret är bart.
const Varmen = (() => {
  const B = 320, H0 = 140;
  let c, q, is, iq, ute, uq, bild, W, H, vag = [], ritat = 0, tid = 0, grad = 17, brans = 0.55, filt = false, lockade = 0, glod = 1;
  const ladda = (n) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `../bild/frost/${n}.webp`; });
  const klam = (v) => Math.min(1, Math.max(0, v));
  // Iskristaller: grenar som växer inåt från kanten. Varje bildpunkt har en tid då den fryser till.
  const vaxIs = () => {
    vag = []; const upp = new Set(), djup = Math.min(W, H) * (W < 300 ? 0.26 : 0.36), antal = Math.round((W + H) / 7);
    const gren = (x, y, v, langd, t, niva) => {
      const boj = (Math.random() - 0.5) * (niva ? 0.05 : 0.035);
      for (let i = 0; i < langd; i++) {
        v += boj; x += Math.cos(v); y += Math.sin(v); const X = Math.round(x), Y = Math.round(y), n = Y * W + X; t += 0.9 / djup;
        if (X >= 0 && Y >= 0 && X < W && Y < H && !upp.has(n)) { upp.add(n); vag.push([X, Y, t, niva ? 0.34 : 0.62]); }
        if (niva < 2 && i > 2 && i % (niva ? 5 : 4) === 0) for (const s of [-1, 1]) gren(x, y, v + s * Math.PI / 3, (langd - i) * (niva ? 0.3 : 0.42) * (0.6 + Math.random() * 0.5), t, niva + 1);
      }
    };
    for (let i = 0; i < antal; i++) {
      const s = Math.random() * 2 * (W + H), [x, y, v] = s < W ? [s, 0, Math.PI / 2] : s < W + H ? [W, s - W, Math.PI] : s < 2 * W + H ? [s - W - H, H, -Math.PI / 2] : [0, s - 2 * W - H, 0];
      gren(x, y, v + (Math.random() - 0.5) * 0.9, djup * (0.25 + Math.random() ** 2 * 0.85), Math.random() * 0.25, 0);
    }
    vag.sort((a, b) => a[2] - b[2]); ritat = 0;
  };
  const storlek = () => {
    if (!is) return; const r = is.getBoundingClientRect(), w = Math.ceil(r.width / 3), h = Math.ceil(r.height / 3); if (w === W && h === H) return;
    W = is.width = w; H = is.height = h; iq = is.getContext("2d"); iq.fillStyle = "#cfe2ff"; vaxIs();
  };
  const isTill = (kyla) => { // rita bara det som har frusit eller smält sedan sist
    const t = kyla * 1.3; while (ritat < vag.length && vag[ritat][2] <= t) { const p = vag[ritat++]; iq.globalAlpha = p[3]; iq.fillRect(p[0], p[1], 1, 1); }
    while (ritat > 0 && vag[ritat - 1][2] > t) { const p = vag[--ritat]; iq.clearRect(p[0], p[1], 1, 1); }
  };
  const steg = (d) => {
    if (!bild) return; tid += d; brans = Math.max(0, brans - d / 34);
    grad += ((brans > 0 ? 19 : -9) - grad) * (1 - Math.exp(-d * (brans > 0 ? 0.55 : 0.11)));
    const mal = brans > 0.3 ? 1 : brans > 0 ? 0.35 : 0; glod += (mal - glod) * (1 - Math.exp(-d * 5));
    q.globalAlpha = 1; q.drawImage(bild.kall, 0, 0); if (glod > 0.02) { q.globalAlpha = klam(glod * 3); q.drawImage(bild.lag, 0, 0); q.globalAlpha = klam((glod - 0.35) / 0.65) * (0.94 + 0.06 * Math.sin(tid * 9) * Math.sin(tid * 3.7)); q.drawImage(bild.varm, 0, 0); }
    isTill(klam((15 - grad) / 19));
    const syns = brans > 0 && !filt; lockade = klam(lockade + d * (syns ? 0.16 : -0.12));
    uq.globalAlpha = 1; uq.drawImage(bild.morker, 150, 138, 160, 100, 0, 0, 160, 100); uq.globalAlpha = klam(lockade * 2 - 0.6); uq.drawImage(bild.lockade, 0, 0);
    if (syns) { uq.globalAlpha = 0.55 + 0.45 * glod; uq.drawImage(bild.strom, 158, 140, 20, 16, 8, 2, 20, 16); }
    api.vid({ grad, brans, filt, lockade });
  };
  const api = {
    steg, storlek, vid() {},
    async start(rum, isen, ut) {
      c = rum; q = c.getContext("2d"); c.width = B; c.height = H0; is = isen; ute = ut; uq = ute.getContext("2d");
      const n = { varm: "hem-varm", lag: "hem-lag", kall: "hem-kall", morker: "gata-morker", strom: "gata-strom", lockade: "gata-lockade" }, b = await Promise.all(Object.values(n).map(ladda));
      if (b.some((x) => !x)) return false; bild = Object.fromEntries(Object.keys(n).map((k, i) => [k, b[i]])); storlek(); steg(0); return true;
    },
    fyll() { brans = 1; }, hang() { filt = !filt; return filt; }
  };
  return api;
})();
