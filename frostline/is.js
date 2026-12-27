"use strict";
// Isen i toppen: fyra mål ur matchen i match.js, ritade som i spelets matchvy. Rinken är 200 × 85 fot med mitten i 0,0.
const Isen = (() => {
  const M = window.FROSTLINE_MATCH, DT = 0.2, FART = 1.15;
  const LAG = [{ namn: "Skellefteå Kopparna", fyll: "#6a1b9a", ring: "#e3e6ee", text: "#fff" }, { namn: "Sundsvall Fyren", fyll: "#f2c230", ring: "#1f3a93", text: "#14213d" }];
  let duk, c, bas, spar, sc, B = 0, H = 0, S = 1, mitt = 0, staende = false, klipp = 0, t = 0, bytt = false, malat = false, mus = null, forraMus = null, matt = 0, forra = new Map(), svans = [];
  let slumpfro = 3; const slump = () => (slumpfro = (slumpfro * 16807) % 2147483647) / 2147483647;
  // på stående skärm vänds rinken så att målet alltid görs högst upp, där inget ligger i vägen
  const till = (x, y) => staende ? [B / 2 - y * S, mitt + (M[klipp].k[M[klipp].g * 2] > 0 ? -x : x) * S] : [B / 2 + x * S, mitt + y * S];
  const cond = (px, kursiv) => `${kursiv ? "italic 800" : "700"} ${px}px "Barlow Condensed","Arial Narrow",sans-serif`;

  const bygg = () => { // allt som står still målas en gång
    bas = document.createElement("canvas"); bas.width = B; bas.height = H; const g = bas.getContext("2d");
    slumpfro = 3; g.fillStyle = "#0b1626"; g.fillRect(0, 0, B, H);
    const farg = ["#6a1b9a", "#f2c230", "#c9d1d9", "#3b4656", "#8d3fbd", "#26364d"];
    for (let i = 0, n = Math.min(5200, B * H / (S * S) / 3.2); i < n; i++) { g.globalAlpha = 0.3 + slump() * 0.5; g.fillStyle = farg[Math.floor(slump() * 6)]; g.beginPath(); g.arc(slump() * B, slump() * H, S * (0.55 + slump() * 0.4), 0, 7); g.fill(); }
    g.globalAlpha = 1;
    g.save(); g.translate(B / 2, mitt); if (staende) g.rotate(Math.PI / 2); g.scale(S, S);
    const ram = (m, r) => { g.beginPath(); g.roundRect(-100 - m, -42.5 - m, 200 + 2 * m, 85 + 2 * m, r); };
    ram(2.4, 30); g.fillStyle = "#0b1626"; g.fill(); ram(1.3, 29); g.fillStyle = "#f7f9fb"; g.fill();
    ram(0, 28); g.save(); g.clip(); g.fillStyle = "#ecf3f8"; g.fillRect(-100, -43, 200, 86);
    const ljus = g.createRadialGradient(0, 0, 8, 0, 0, 105); ljus.addColorStop(0, "#ffffff"); ljus.addColorStop(1, "#ffffff00"); g.fillStyle = ljus; g.fillRect(-100, -43, 200, 86);
    const ring = (x, y, r, f, fyll) => { g.beginPath(); g.arc(x, y, r, 0, 7); g[fyll ? "fillStyle" : "strokeStyle"] = f; g.lineWidth = 0.35; fyll ? g.fill() : g.stroke(); };
    const R = "#c8323c", BL = "#2f62c9";
    for (const [x, f, w] of [[0, R, 1], [-25, BL, 1], [25, BL, 1], [-89, R, 0.35], [89, R, 0.35]]) { g.fillStyle = f; g.fillRect(x - w / 2, -43, w, 86); }
    ring(0, 0, 15, BL);
    for (const x of [-69, 69]) for (const y of [-22, 22]) { ring(x, y, 15, R); ring(x, y, 1, R, true); }
    for (const x of [-20, 20]) for (const y of [-22, 22]) ring(x, y, 1, R, true);
    for (const d of [-1, 1]) { g.save(); g.scale(d, 1); g.beginPath(); g.moveTo(89, -4); g.lineTo(85.5, -4); g.quadraticCurveTo(81.5, 0, 85.5, 4); g.lineTo(89, 4); g.closePath(); g.fillStyle = "#4682dc47"; g.fill(); g.strokeStyle = R; g.lineWidth = 0.35; g.stroke();
      g.fillStyle = "#ffffffd9"; g.beginPath(); g.roundRect(89, -3, 3.8, 6, 1); g.fill(); g.strokeStyle = "#8c96a08c"; g.lineWidth = 0.1; for (let i = 0; i < 13; i++) { g.beginPath(); g.moveTo(89, -3 + i / 2); g.lineTo(92.8, -3 + i / 2); g.stroke(); } g.strokeStyle = "#d0202e"; g.lineWidth = 0.55; g.beginPath(); g.moveTo(89, -3); g.lineTo(92, -3); g.quadraticCurveTo(93, 0, 92, 3); g.lineTo(89, 3); g.stroke(); g.restore(); }
    g.restore(); g.restore();
    // spelets namn är målat i isen, och flyttas upp om textrutan annars skulle täcka det
    g.save(); g.font = cond(100, true); g.textAlign = "center"; g.textBaseline = "alphabetic";
    const bredd = Math.min(staende ? 80 * S : 152 * S, B * 0.9), m = g.measureText("FROSTLINE"), k = bredd / (m.width + 4), hojd = m.actualBoundingBoxAscent * k; g.translate(B / 2, Math.min(mitt, api.tak() * B / duk.clientWidth - hojd / 2 - S * 2.5)); g.scale(k, k);
    const y = m.actualBoundingBoxAscent / 2; g.lineJoin = "round"; g.lineWidth = 9; g.strokeStyle = "#f6fafd"; g.strokeText("FROSTLINE", -2, y); g.fillStyle = "#12294a"; g.fillText("FROSTLINE", -2, y); g.restore();
    // skridskorepor ovanpå färgen
    g.save(); g.translate(B / 2, mitt); if (staende) g.rotate(Math.PI / 2); g.scale(S, S); ram(0, 28); g.clip();
    for (let i = 0; i < 330; i++) { const x = -100 + slump() * 200, y0 = -42 + slump() * 84, a = slump() * 6.3, l = 5 + slump() * 16, b = (slump() - 0.5) * 9; g.strokeStyle = i % 3 ? "#ffffff66" : "#7896b426"; g.lineWidth = 0.1 + slump() * 0.12; g.beginPath(); g.moveTo(x, y0); g.quadraticCurveTo(x + Math.cos(a) * l / 2 - Math.sin(a) * b, y0 + Math.sin(a) * l / 2 + Math.cos(a) * b, x + Math.cos(a) * l, y0 + Math.sin(a) * l); g.stroke(); }
    ram(0, 28); g.restore(); g.save(); g.translate(B / 2, mitt); if (staende) g.rotate(Math.PI / 2); g.scale(S, S); ram(0, 28); g.lineWidth = 1.1; g.strokeStyle = "#c4ced8"; g.stroke(); g.restore();
    spar = document.createElement("canvas"); spar.width = Math.ceil(B / 2); spar.height = Math.ceil(H / 2); sc = spar.getContext("2d");
  };
  const storlek = () => {
    if (!duk) return;
    const s = Math.min(1.5, devicePixelRatio || 1, 2600 / duk.clientWidth); B = duk.width = Math.round(duk.clientWidth * s); H = duk.height = Math.round(duk.clientHeight * s);
    staende = H > B; const l = Math.max(B, H), k = Math.min(B, H); S = Math.min(Math.max(l / 208, k / 94), k / 78); mitt = H / 2 + (staende && innerWidth < 821 ? 50 * s : 0); forra.clear(); bygg(); rita();
  };
  const las = (a, i, u) => { // mjuk kurva mellan fyra sparade lägen
    const n = a.length / 2, p = (j) => { const q = Math.min(n - 1, Math.max(0, j)) * 2; return a[q] === 999 ? null : [a[q], a[q + 1]]; };
    let p1 = p(i), p2 = p(i + 1); if (!p1 && !p2) return null; p1 = p1 || p2; p2 = p2 || p1; const p0 = p(i - 1) || p1, p3 = p(i + 2) || p2;
    return [0, 1].map((d) => 0.25 * (2 * p1[d] + (p2[d] - p0[d]) * u + (2 * p0[d] - 5 * p1[d] + 4 * p2[d] - p3[d]) * u * u + (3 * p1[d] - p0[d] - 3 * p2[d] + p3[d]) * u ** 3));
  };
  const rispa = (a, b, f, w) => { sc.strokeStyle = f; sc.lineWidth = w; sc.beginPath(); sc.moveTo(a[0] / 2, a[1] / 2); sc.lineTo(b[0] / 2, b[1] / 2); sc.stroke(); };
  const rita = () => {
    const K = M[klipp], f = Math.min(K.k.length / 2 - 1.01, t / DT), i = Math.floor(f), u = f - i, g = c;
    if (mus && forraMus) { rispa(forraMus, mus, "#ffffffd0", S * 0.28); rispa([forraMus[0], forraMus[1] + S * 0.5], [mus[0], mus[1] + S * 0.5], "#6f93b38c", S * 0.16); } forraMus = mus;
    const pucken = []; { const j = i * 2; for (const d of [0, 1]) pucken.push((K.k[j + d] + (K.k[j + 2 + d] - K.k[j + d]) * u) / 2); }
    const alla = K.p.map(([lag, nr, mv, a], n) => { const p = las(a, i, u); if (!p) return null; const xy = till(p[0], p[1]), q = forra.get(n); if (q && Math.hypot(q[0] - xy[0], q[1] - xy[1]) < S * 6) rispa(q, xy, "#8aa9c43d", S * 0.13); forra.set(n, xy); return { lag, nr, mv, n, xy, q }; }).filter(Boolean);
    g.drawImage(bas, 0, 0); g.drawImage(spar, 0, 0, B, H);
    const P = till(pucken[0], pucken[1]); svans.push(P); if (svans.length > 9) svans.shift();
    g.strokeStyle = "#14141438"; g.lineWidth = S * 0.6; g.beginPath(); svans.forEach((p, n) => g[n ? "lineTo" : "moveTo"](p[0], p[1])); g.stroke();
    const har = K.h[i]; alla.sort((a, b) => b.mv - a.mv || (a.n === har) - (b.n === har));
    g.textAlign = "center"; g.textBaseline = "middle"; const r = S * (staende ? 3.3 : 2.7);
    for (const s of alla) {
      const l = LAG[s.lag], [x, y] = s.xy, fyll = s.mv ? l.ring : l.fyll, ring = s.mv ? l.fyll : l.ring;
      g.fillStyle = "#0a142333"; g.beginPath(); g.arc(x + r * 0.14, y + r * 0.2, r, 0, 7); g.fill();
      g.beginPath(); g.arc(x, y, r, 0, 7); g.fillStyle = fyll; g.fill(); g.lineWidth = r * (s.mv ? 0.25 : 0.17); g.strokeStyle = ring; g.stroke();
      if (s.n === har) { g.beginPath(); g.arc(x, y, r * 1.34, 0, 7); g.strokeStyle = "#ffb41ef2"; g.lineWidth = r * 0.17; g.stroke(); }
      g.fillStyle = s.mv ? (s.lag ? "#fff" : "#2b0f3d") : l.text; g.font = cond(r * 1.15); g.fillText(s.nr, x, y + r * 0.08);
    }
    g.beginPath(); g.arc(P[0], P[1], S * 0.95, 0, 7); g.fillStyle = "#0a0a0a"; g.fill(); g.lineWidth = S * 0.25; g.strokeStyle = "#ffffffd9"; g.stroke();
    const efter = t - K.g * DT; if (efter > 0 && efter < 1.1) for (const d of [0, 0.25]) { const e = efter - d; if (e > 0) { g.beginPath(); g.arc(P[0], P[1], S * (4 + e * 26), 0, 7); g.globalAlpha = Math.max(0, 1 - e / 0.85); g.strokeStyle = "#e01e2e"; g.lineWidth = S * 1.1; g.stroke(); g.globalAlpha = 1; } }
  };
  const api = {
    LAG, vid: () => {}, tak: () => 1e5, start(d) { duk = d; c = duk.getContext("2d", { alpha: false }); storlek(); }, storlek, rita,
    mus: (x, y) => { if (x === null) { mus = forraMus = null; return; } const k = B / duk.clientWidth; mus = [x * k, y * k]; },
    stilla() { t = M[0].g * DT - 1.2; rita(); api.vid("tid", M[0], M[0].t[Math.floor(t)]); },
    steg(d) {
      const K = M[klipp], slut = K.k.length / 2 * DT - 0.3; t += d * FART; matt += d;
      if (matt > 0.5) { matt = 0; sc.globalCompositeOperation = "destination-out"; sc.fillStyle = "#00000012"; sc.fillRect(0, 0, spar.width, spar.height); sc.globalCompositeOperation = "source-over"; }
      if (!malat && t >= K.g * DT) { malat = true; api.vid("mal", K); }
      if (!bytt && t > slut - 0.55) { bytt = true; api.vid("svep", K); }
      if (t > slut) { klipp = (klipp + 1) % M.length; t = 0; bytt = malat = false; forra.clear(); svans = []; sc.clearRect(0, 0, spar.width, spar.height); }
      const N = M[klipp]; api.vid("tid", N, N.t[Math.min(N.t.length - 1, Math.floor(t))], malat); rita();
    }
  };
  return api;
})();
