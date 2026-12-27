"use strict";
// Staden uppifrån, renderad ur spelet i två lägen: första dagen, och midvinter när zonen är som störst.
// Gränsen däremellan flyttas med samma mått som i spelet: från 520 till 400 meter på 50 dagar.
const Stan = (() => {
  const B = 2080, H0 = 1440, HEM = [536, 598], BRUK = [1724, 1080], R = [0.673, 0.74];
  let c, q, bild, W, H, skala, kam = [0, 0];
  const mjuk = (v) => v * v * (3 - 2 * v), klam = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const vag = (s) => 14 * Math.sin(s / 310 * 6.283 + 1) + 6 * Math.sin(s / 97 * 6.283 + 2) + 2.5 * Math.sin(s / 41 * 6.283) + 0.9 * Math.sin(s / 13 * 6.283 + 4);
  const ladda = (n) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = `../bild/frost/${n}.webp`; });
  const storlek = () => {
    if (!c) return; const r = c.parentElement.getBoundingClientRect(); skala = Math.max(2, Math.ceil(r.height / 640)); W = c.width = Math.ceil(r.width / skala); H = c.height = Math.ceil(r.height / skala);
    c.style.width = W * skala + "px"; c.style.height = H * skala + "px";
  };
  const kant = (dag) => { const L = 520 - 120 * dag / 50, p = []; for (let s = -520; s <= 420; s += 1.5) { const u = L + vag(s) + (Math.abs(Math.floor(s / 1.5) * 7919 % 5) - 2) * 0.35; p.push([Math.round((R[0] * u - R[1] * s) * 4), Math.round((R[1] * u + R[0] * s - 90) * 4)]); } return p; };
  const ringar = (x, y, rader, farg) => { q.globalCompositeOperation = "lighter"; q.fillStyle = farg; for (const [r, a] of rader) { q.globalAlpha = a; q.beginPath(); q.arc(x, y, r, 0, 7); q.fill(); } q.globalAlpha = 1; q.globalCompositeOperation = "source-over"; };
  return {
    storlek, HEM, BRUK,
    async start(canvas) { c = canvas; q = c.getContext("2d"); const [a, b] = await Promise.all([ladda("stad"), ladda("stad-zon")]); if (!a || !b) return false; bild = { a, b }; storlek(); return true; },
    rita(p, tid) {
      if (!bild) return; const dag = 50 * klam((p - 0.04) / 0.92), f = mjuk(klam((p - 0.1) / 0.78)), sidled = W > 420 ? W * 0.12 : 0;
      kam = [klam(HEM[0] + (BRUK[0] - HEM[0]) * f - W / 2 - sidled * (1 - 2 * f) * -1, 0, B - W), klam(HEM[1] + (BRUK[1] - HEM[1]) * mjuk(klam((p - 0.3) / 0.6)) - H / 2, 0, H0 - H)].map(Math.round);
      q.setTransform(1, 0, 0, 1, -kam[0], -kam[1]); q.drawImage(bild.a, ...kam, W, H, ...kam, W, H);
      const k = kant(dag); q.save(); q.beginPath(); k.forEach((x, i) => q[i ? "lineTo" : "moveTo"](...x)); q.lineTo(k[k.length - 1][0] + 3000, k[k.length - 1][1] + 3000); q.lineTo(k[0][0] + 3000, k[0][1] + 3000); q.closePath(); q.clip(); q.drawImage(bild.b, ...kam, W, H, ...kam, W, H); q.restore();
      q.globalCompositeOperation = "multiply"; q.fillStyle = `rgba(20,26,66,${0.42 + 0.4 * dag / 50})`; q.fillRect(...kam, W, H); q.globalCompositeOperation = "source-over";
      q.beginPath(); k.forEach((x, i) => q[i ? "lineTo" : "moveTo"](...x)); q.lineJoin = "round"; const puls = 0.75 + 0.25 * Math.sin(tid * 1.4);
      q.globalCompositeOperation = "lighter"; for (const [b, a] of [[26, 0.07], [12, 0.13], [6, 0.3]]) { q.lineWidth = b; q.strokeStyle = `rgba(150,84,255,${a * puls})`; q.stroke(); } q.globalCompositeOperation = "source-over"; q.lineWidth = 2; q.strokeStyle = "#0d0818"; q.stroke();
      ringar(...HEM, [[46, 0.1], [28, 0.2], [12, 0.42]], "#ff9a3c"); ringar(...BRUK, [[90, 0.05 * puls], [52, 0.09 * puls]], "#9a54ff");
      q.setTransform(1, 0, 0, 1, 0, 0); return dag;
    },
    paSkarm: ([x, y]) => [(x - kam[0]) * skala, (y - kam[1]) * skala]
  };
})();
