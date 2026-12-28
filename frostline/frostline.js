"use strict";
// ---- Texterna på den här sidan. Ingress, fakta, film, bilder och de tre rubrikerna ligger i ../innehall.js. ----
const FL = {
  sv: { ai: ["AI:n får ordet", "Insändare. Skriven av AI:n, inte av redaktionen."],
    mal: "MÅL!", period: "P",
    serier: ["Länsserien", "Trean", "Tvåan", "Ettan", "Elitligan"],
    steg: [null, // första steget är "Börja längst ner" ur innehall.js
      ["Vinn gruppen", "Gruppvinnaren går upp. Slutar du sist åker du ur igen."],
      ["Bygg ut", "Fler i publiken behöver fler platser. Varje läktare är ett bygge som tar tid."],
      ["Arenan måste räcka", "Elitligan släpper bara in klubbar med minst 4 000 platser och en ekonomi som håller."],
      ["Matchkväll", "Publiken är på väg in. Nu är det bara SM-guldet kvar."]],
    ort: "Var ligger din klubb?", farg: "Klubbfärger",
    drag: "Dra de blå magneterna tills pucken når målet.", stopp: "Bruten!", gick: "Mål!", magnet: "Blå spelare", dagar: ["Tisdag", "Torsdag", "Lördag"],
    topp: (k) => `${k} klart för Elitligan`, toppText: "Så kan det stå i Isbladet om du lyckas. Tidningen skriver om omgången efter matcherna.",
    fakta: "Kort om spelet", annonser: "Annonser", foto: "Bilder ur spelet", ishall: "ishall"
  },
  en: { ai: ["A word from the AI", "Letter to the editor. Written by the AI, not by the editors."],
    mal: "GOAL!", period: "P",
    serier: ["County League", "Third Division", "Second Division", "First Division", "Elite League"],
    steg: [null,
      ["Win the group", "The group winner goes up. Finish last and you go back down."],
      ["Build", "A bigger crowd needs more seats. Every stand is a construction project that takes time."],
      ["The arena has to be big enough", "The Elite League only lets in clubs with at least 4,000 seats and finances that hold."],
      ["Game night", "The crowd is on its way in. Only the national title is left."]],
    ort: "Where is your club from?", farg: "Club colours",
    drag: "Drag the blue magnets until the puck reaches the goal.", stopp: "Intercepted!", gick: "Goal!", magnet: "Blue player", dagar: ["Tuesday", "Thursday", "Saturday"],
    topp: (k) => `${k} promoted to the Elite League`, toppText: "That is what Isbladet could say if you make it. The paper covers the round after the games.",
    fakta: "The game in short", annonser: "Advertisements", foto: "Pictures from the game", ishall: "ishall"
  }
};
// Samma smeknamn, färger och regel som spelet använder när det döper en klubb efter sin ort
const SMEK = ["Forsen", "Älvarna", "Björnarna", "Vargarna", "Lodjuren", "Granen", "Isvargarna", "Stormen", "Bergslagen", "Falkarna", "Örnarna", "Tjädern", "Kronan", "Gnistan", "Bävrarna", "Hjortarna", "Vikingarna", "Fjällen", "Vågen", "Ekarna", "Ugglorna", "Smeden", "Hammaren", "Polstjärnan", "Kometen", "Blixten", "Järven", "Myran", "Svanen", "Lärken"];
const FARG = [["#1e3a8a", "#fbbf24"], ["#7f1d1d", "#f5f5f4"], ["#064e3b", "#facc15"], ["#312e81", "#e0e7ff"], ["#134e4a", "#f97316"], ["#4c1d95", "#fde68a"], ["#0c4a6e", "#e2e8f0"], ["#78350f", "#fef3c7"], ["#1f2937", "#22c55e"], ["#831843", "#f8fafc"], ["#365314", "#fde047"], ["#0f172a", "#ef4444"]];
const SKYLT = [[[.46833, .63418], [.51421, .66009], [.46833, .64121]], [[.31079, .55216], [.39338, .59879], [.31079, .56387]], [[.30162, .53937], [.40256, .59636], [.30162, .55459]], [[.29703, .51365], [.40715, .57582], [.29703, .53121]], [[.29703, .51365], [.40715, .57582], [.29703, .53121]]];

{
  const $ = (s) => document.querySelector(s), S = SPEL.find((s) => s.id === "frostline");
  const el = (tag, eg = {}, ...barn) => { const e = Object.assign(document.createElement(tag), eg); e.append(...barn); return e; };
  const minns = (namn, v) => { try { if (v) localStorage.setItem(namn, v); return localStorage.getItem(namn); } catch { return v || null; } };
  const klam = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const stilla = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sprak = minns("sprak") || (/^(sv|nb|nn|no|da)/i.test(navigator.language) ? "sv" : "en");
  if (!TEXT[sprak]) sprak = "sv";
  let alla = false;
  const F = () => FL[sprak], fil = (f) => "../" + f.replace("{sprak}", sprak);

  // ---- Våra egna texter (texter.js), samma regler som i sida.js ----
  const texter = (del) => ((window.TEXTER || {}).frostline || {})[del] || [];
  const ord = (x, f) => (sprak === "en" && x.en && x.en[f]) || x[f] || "";
  const datum = (d) => new Intl.DateTimeFormat(sprak === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
  const artikel = (x) => el("article", { lang: sprak !== "sv" && !(x.en && x.en.text) ? "sv" : sprak },
    ...(x.utkast ? [el("span", { className: "utkast", textContent: "Utkast, syns bara på din dator" })] : []),
    ...(x.datum ? [el("time", { dateTime: x.datum, textContent: datum(new Date(x.datum + "T12:00")) })] : []),
    el("h3", { textContent: ord(x, "rubrik") }),
    ...ord(x, "text").split(/\n\s*\n/).map((r) => r.trim()).filter(Boolean).map((r) => el("p", { textContent: r })),
    ...(x.av ? [el("p", { className: "av", textContent: ord(x, "av") })] : []),
    ...(x.bild ? [el("figure", {}, el("img", { src: "../" + x.bild, alt: ord(x, "bildtext"), loading: "lazy" }), el("figcaption", { textContent: ord(x, "bildtext") }))] : []));
  const visaDel = (id, rubrik, lista) => { $("#" + id).hidden = !lista.length; $(`#${id} h2`).textContent = rubrik; $(`#${id} .lista`).replaceChildren(...lista.map(artikel)); };

  // ---- Din klubb ----
  const hs = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  let ort = "Arvidsjaur", vald = null;
  const klubb = () => {
    const o = ort.trim().replace(/\s+/g, " ") || "Arvidsjaur", O = o[0].toUpperCase() + o.slice(1), smek = SMEK[hs(O) % SMEK.length], namn = `${O} ${smek}`;
    return { ort: O, namn, kort: (O.replace(/[^\p{L}]/gu, "").slice(0, 2) + smek[0]).toUpperCase(), farg: FARG[vald ?? hs(namn) % FARG.length], nr: hs(namn) };
  };
  const marke = (k) => { // spelets klubbmärken: fyra former och fem symboler
    const [p, s] = k.farg;
    const form = ['<path d="M50 6 92 20V58C92 85 73 101 50 108 27 101 8 85 8 58V20Z"/>', '<circle cx="50" cy="55" r="45"/>', '<path d="M50 8 91 31V79L50 102 9 79V31Z"/>', '<path d="M10 8H90V70L50 106 10 70Z"/>'][k.nr % 4];
    const symbol = [`<path d="M22 52 50 28 78 52" stroke="${s}" stroke-width="7" fill="none" stroke-linejoin="round"/>`, `<path d="M50 22 55 35H69L58 43 62 56 50 48 38 56 42 43 31 35H45Z" fill="${s}"/>`, `<path d="M20 44Q35 34 50 44T80 44M20 54Q35 44 50 54T80 54" stroke="${s}" stroke-width="4.5" fill="none"/>`, `<path d="M18 56 38 30 50 44 62 26 82 56Z" fill="${s}"/>`, `<path d="M22 30H78M22 40H78" stroke="${s}" stroke-width="5"/>`][(k.nr >>> 3) % 5];
    return `<svg viewBox="0 0 100 114" aria-hidden="true"><g fill="${p}" stroke="${s}" stroke-width="5">${form}</g>${symbol}<text x="50" y="84" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-size="27" font-weight="700" fill="${s}"></text></svg>`;
  };
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const BREDD = innerWidth < 821 ? 900 : 1500, HOJD = Math.round(BREDD * 1100 / 1500);
  const ladda = (src) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = src; });
  const pixlar = (bild) => { const d = document.createElement("canvas"); d.width = BREDD; d.height = HOJD; const q = d.getContext("2d", { willReadFrequently: true }); q.drawImage(bild, 0, 0, BREDD, HOJD); return q.getImageData(0, 0, BREDD, HOJD); };
  const hallar = [0, 1, 2, 3, 4].map((i) => { const d = el("canvas", { width: BREDD, height: HOJD }); $("#hallar").append(d); return { d, ut: null, in: null, delar: [], i }; });
  const hamta = async (h) => { // råbild + de bildpunkter som ska få klubbens färg
    if (h.in) return h.in;
    h.in = Promise.all([ladda(`../bild/frostline/hall${h.i + 1}.webp`), ladda(`../bild/frostline/hall${h.i + 1}-m.webp`)]).then(([a, b]) => {
      if (!a || !b) return; h.ut = pixlar(a); const m = pixlar(b).data, r = h.ut.data;
      for (let i = 0; i < m.length; i += 4) if (m[i] + m[i + 1] > 14 && r[i + 3]) h.delar.push(i, r[i], r[i + 1], r[i + 2], m[i] / 255, m[i + 1] / 255);
    });
    return h.in;
  };
  const mala = (h) => {
    if (!h.ut) return; const k = klubb(), P = rgb(k.farg[0]), Q = rgb(k.farg[1]), u = h.ut.data, D = h.delar, c = h.d.getContext("2d");
    for (let n = 0; n < D.length; n += 6) { const i = D[n], r = D[n + 4], g = D[n + 5], kvar = Math.max(0, 1 - r - g); for (let f = 0; f < 3; f++) { const v = D[n + 1 + f]; u[i + f] = v * kvar + Math.min(255, v * P[f] * 1.15) * r + Math.min(255, v * Q[f] * 1.15) * g; } }
    c.setTransform(1, 0, 0, 1, 0, 0); c.putImageData(h.ut, 0, 0);
    const [a, b, d] = SKYLT[h.i].map(([x, y]) => [x * BREDD, y * HOJD]), text = `${k.ort} ${h.i > 2 ? "arena" : "ishall"}`.toUpperCase();
    c.setTransform((b[0] - a[0]) / 200, (b[1] - a[1]) / 200, (d[0] - a[0]) / 24, (d[1] - a[1]) / 24, a[0], a[1]);
    c.font = "700 21px 'Barlow Condensed',sans-serif"; const w = c.measureText(text).width; if (w > 186) c.font = `700 ${21 * 186 / w}px 'Barlow Condensed',sans-serif`;
    c.fillStyle = k.farg[1]; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 100, 13); c.setTransform(1, 0, 0, 1, 0, 0);
    if (h.i === 4) { const f = $("#toppen canvas"); f.width = BREDD; f.height = Math.round(HOJD * 0.74); f.getContext("2d").drawImage(h.d, 0, -HOJD * 0.12); }
  };
  const ritaKlubb = () => {
    const k = klubb();
    $("#marke").innerHTML = marke(k); $("#marke text").textContent = k.kort;
    $("#klubbnamn").textContent = k.namn; $("#toppen h2").textContent = F().topp(k.namn);
    $("#toppen canvas").setAttribute("aria-label", `${k.ort} arena`);
    document.querySelectorAll("#farger button").forEach((b, i) => b.setAttribute("aria-pressed", FARG[i] === k.farg));
  };
  let klocka; const nyKlubb = () => { ritaKlubb(); clearTimeout(klocka); klocka = setTimeout(() => hallar.forEach(mala), 120); };
  $("#ort").value = ort; $("#ort").oninput = (e) => { ort = e.target.value; nyKlubb(); };
  $("#klubb").onsubmit = (e) => { e.preventDefault(); $("#ort").blur(); };
  $("#farger").append(...FARG.map(([a, b], i) => { const k = el("button", { type: "button", onclick: () => { vald = i; nyKlubb(); } }); k.style.setProperty("--a", a); k.style.setProperty("--b", b); return k; }));

  // ---- Vägen upp ----
  let nu = -1;
  const del = (id) => { const r = $(id).getBoundingClientRect(); return { syns: r.bottom > 0 && r.top < innerHeight, p: klam(-r.top / (r.height - innerHeight)) }; };
  const ritaResa = (p) => {
    const f = klam(p * 5, 0, 4.999), i = Math.floor(f), in_ = f - i, byt = i < 4 ? klam((in_ - 0.62) / 0.38) : 0;
    hallar.forEach((h, j) => {
      const s = h.d.style, v = j === i ? 1 : j === i + 1 ? byt : 0; s.visibility = v ? "visible" : "hidden";
      // nästa hall dras fram från vänster längs med sluttningen, och den gamla försvinner i samma kant
      const x = -45 + byt * 190; s.clipPath = j === i + 1 ? `polygon(-60% 0,${x}% 0,${x - 45}% 100%,-60% 100%)` : j === i && byt ? `polygon(${x}% 0,220% 0,220% 100%,${x - 45}% 100%)` : "none";
    });
    $("#resa .fast").style.setProperty("--natten", i === 4 ? 1 : i === 3 ? byt : 0);
    const visat = byt > 0.5 ? i + 1 : i;
    if (visat !== nu) { nu = visat; for (const lista of ["#steg", "#stege"]) document.querySelectorAll(lista + " li").forEach((e, j) => e.classList.toggle("nu", j === nu)); document.querySelectorAll("#stege button").forEach((b, j) => b.setAttribute("aria-current", j === nu ? "step" : "false")); }
  };
  const tillSteg = (i) => { const o = $("#resa"); scrollTo({ top: o.getBoundingClientRect().top + scrollY + (o.offsetHeight - innerHeight) * ((i + 0.25) / 5), behavior: stilla ? "instant" : "smooth" }); };

  // ---- Taktiktavlan: passa er fram till mål utan att de röda når pucken ----
  const vi = [[17, 47, 4], [40, 16, 19], [70, 42, 21]], dem = [[29, 32], [55, 29], [80, 37]], BUR = [91.5, 31], tavla = $(".tavlan"), magneter = $("#magneter");
  let puck = { bit: 0, u: 0, vila: 0.8 };
  const plats = (e, [x, y]) => { e.style.left = x + "%"; e.style.top = y / 0.62 + "%"; };
  const vag = () => $(".penna").setAttribute("d", "M" + [...vi, BUR].map(([x, y]) => `${x} ${y}`).join("L"));
  const flytta = (m, x, y) => { m[0] = klam(x, 5, 88); m[1] = klam(y, 6, 56); plats(m.e, m); vag(); };
  vi.forEach((m) => {
    m.e = el("button", { type: "button", textContent: m[2] }); magneter.append(m.e); let tar = null;
    m.e.onpointerdown = (e) => { m.e.setPointerCapture(e.pointerId); const r = magneter.parentElement.querySelector("svg").getBoundingClientRect(); tar = { r, x: m[0] - (e.clientX - r.left) / r.width * 100, y: m[1] - (e.clientY - r.top) / r.width * 100 }; };
    m.e.onpointermove = (e) => { if (tar) flytta(m, tar.x + (e.clientX - tar.r.left) / tar.r.width * 100, tar.y + (e.clientY - tar.r.top) / tar.r.width * 100); };
    m.e.onpointerup = m.e.onpointercancel = () => { tar = null; };
    m.e.onkeydown = (e) => { const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (d) { e.preventDefault(); flytta(m, m[0] + d[0], m[1] + d[1]); } };
    plats(m.e, m);
  });
  dem.forEach((m) => { m.e = el("i", { textContent: "X" }); magneter.append(m.e); plats(m.e, m); }); vag();
  const spela = (d) => {
    const pkt = [...vi, BUR], p = $(".puck"); let a = pkt[puck.bit], b = pkt[puck.bit + 1];
    if (puck.vila > 0) { puck.vila -= d; if (puck.vila <= 0 && puck.klar) { puck = { bit: 0, u: 0, vila: 0.7 }; tavla.classList.remove("ok", "fel"); $("#svarstavla").textContent = ""; } if (puck.klar) return; }
    else {
      puck.u += d * 46 / Math.max(6, Math.hypot(b[0] - a[0], b[1] - a[1]));
      if (puck.u >= 1) { puck.bit++; puck.u = 0; if (puck.bit === 3) { puck = { bit: 2, u: 1, vila: 1.8, klar: true }; tavla.classList.add("ok"); $("#svarstavla").textContent = F().gick; } else puck.vila = 0.28; a = pkt[puck.bit]; b = pkt[puck.bit + 1]; }
    }
    const x = a[0] + (b[0] - a[0]) * puck.u, y = a[1] + (b[1] - a[1]) * puck.u; p.setAttribute("cx", x + (puck.u === 0 ? 6.2 : 0)); p.setAttribute("cy", y);
    const tog = !puck.klar && puck.u > 0 && dem.find((m) => Math.hypot(m[0] - x, m[1] - y) < 5);
    if (tog) { puck.klar = true; puck.vila = 1.6; tavla.classList.add("fel"); $("#svarstavla").textContent = F().stopp; tog.e.classList.remove("stopp"); void tog.e.offsetWidth; tog.e.classList.add("stopp"); }
  };

  // ---- Allt som har med språk att göra ----
  const rita = () => {
    const t = TEXT[sprak], d = F(), om = S.om[sprak];
    document.documentElement.lang = sprak; document.title = `${S.namn} – ${STUDIO}`; $("meta[name=description]").content = S.text[sprak];
    $("#hem").textContent = STUDIO; $("#hem").title = t.start; $("#sprak").textContent = t.sprak; $("#sprak").lang = t.sprakKod;
    $("#ingress").textContent = S.text[sprak]; $("#sefilm").textContent = t.seFilm;
    document.querySelectorAll(".spela").forEach((a) => { a.href = S.lank; a.textContent = t["knapp-spela"]; });
    $("#mal b").textContent = d.mal;
    $("#steg").replaceChildren(...d.steg.map((s, i) => { const [r, x] = s || om[0]; return el("li", {}, el("h2", { textContent: r }), el("p", { textContent: x })); }));
    $("#stege").replaceChildren(...d.serier.map((s, i) => el("li", {}, el("button", { type: "button", textContent: s, onclick: () => tillSteg(i) }))));
    $("label[for=ort]").textContent = d.ort; document.querySelectorAll("#farger button").forEach((b, i) => b.setAttribute("aria-label", `${d.farg} ${i + 1}`));
    $("#lag h2").textContent = om[1][0]; $("#lag .text p").textContent = om[1][1]; $("#lag .text p+p").textContent = d.drag;
    vi.forEach((m) => m.e.setAttribute("aria-label", `${d.magnet} ${m[2]}`)); $("#svarstavla").textContent = "";
    $("#lampor").querySelectorAll("li").forEach((l, i) => { l.textContent = d.dagar[i]; });
    $("#matchkvall h2").textContent = om[2][0]; $("#matchkvall .text p").textContent = om[2][1];
    const f = S.filmer[0], v = el("video", { controls: true, playsInline: true, preload: "none", poster: fil(f.omslag), src: fil(f.fil) }); v.setAttribute("aria-label", f.namn[sprak]); $("#film").replaceChildren(v);
    $("#idag").textContent = datum(new Date()); $("#toppen p").textContent = d.toppText;
    $("#fakta h2").textContent = d.fakta; $("#fakta ul").replaceChildren(...S.fakta[sprak].map((x) => el("li", { textContent: x })));
    $("#galleri h2").textContent = d.foto;
    $("#galleri>div").replaceChildren(...S.bilder.map(([b, text]) => el("figure", {}, el("a", { href: fil(b) }, el("img", { src: fil(b), alt: text[sprak], width: 1280, height: 720, loading: "lazy" })), el("figcaption", { textContent: text[sprak] }))));
    visaDel("tankar", t.tankar, texter("tankar")); visaDel("ai", d.ai[0], texter("ai")); $("#ai .vem").textContent = d.ai[1];
    const dagar = [...texter("dagbok")].sort((a, b) => b.datum.localeCompare(a.datum)); visaDel("dagbok", t.dagbok, dagar.slice(0, alla ? undefined : 6));
    $("#aldre").hidden = alla || dagar.length <= 6; $("#aldre").textContent = t.aldre;
    $("#fler h2").textContent = d.annonser;
    $("#fler nav").replaceChildren(...SPEL.filter((s) => s.visa && s !== S).map((s) => el("a", { href: `../${s.id}/` }, el("img", { src: fil(s.bild), alt: "", className: s.pixlar ? "pixlar" : "", loading: "lazy" }), el("span", { textContent: s.namn }))));
    $("#slut").textContent = `© ${new Date().getFullYear()} ${STUDIO}`;
    ritaKlubb(); nu = -1; rulla(); Isen.storlek();
  };

  const rulla = () => {
    const r = del("#resa"); if (r.syns || nu < 0) ritaResa(r.p);
    const m = del("#matchkvall"); if (m.syns) { document.querySelectorAll("#lampor li").forEach((l, i) => l.classList.toggle("pa", stilla || m.p > 0.06 + i * 0.16)); $("#film").classList.toggle("pa", stilla || m.p > 0.38); }
  };

  // ---- Gång ----
  let forra = 0, spelar = false;
  const varv = (n) => {
    requestAnimationFrame(varv); const d = Math.min(0.05, (n - forra) / 1000); forra = n;
    if (del("#start").syns) Isen.steg(d); if (del("#lag").syns) spela(d);
  };
  Isen.tak = () => $("#start .text").offsetTop;
  Isen.vid = (vad, K, tid, mal) => {
    if (vad === "tid") { const p = Math.floor(tid / 1200), kvar = Math.max(0, Math.ceil((p + 1) * 1200 - tid)); const s = `${F().period}${p + 1}  ${Math.floor(kvar / 60)}:${String(kvar % 60).padStart(2, "0")}`; if ($("#tavla .tid").textContent !== s) $("#tavla .tid").textContent = s; const st = K.st.map((v, i) => v + (mal && i === K.l ? 1 : 0)).join(" – "); if ($("#tavla b").textContent !== st) $("#tavla b").textContent = st; return; }
    const e = $(vad === "mal" ? "#mal" : "#svep"); if (vad === "mal") $("#mal span").textContent = Isen.LAG[K.l].namn;
    e.classList.remove("pa"); void e.offsetWidth; e.classList.add("pa");
  };
  $("#start").addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") Isen.mus(e.clientX, e.clientY + scrollY); });
  $("#start").addEventListener("pointerleave", () => Isen.mus(null));
  $("#sprak").onclick = () => { sprak = TEXT[sprak].sprakKod; minns("sprak", sprak); rita(); };
  $("#sefilm").onclick = (e) => { e.preventDefault(); const o = $("#matchkvall"); scrollTo({ top: o.offsetTop + (o.offsetHeight - innerHeight) * 0.6, behavior: stilla ? "instant" : "smooth" }); };
  $("#aldre").onclick = () => { alla = true; rita(); };
  addEventListener("scroll", rulla, { passive: true });
  let storlek; addEventListener("resize", () => { clearTimeout(storlek); storlek = setTimeout(() => { Isen.storlek(); rulla(); }, 150); });
  addEventListener("texter", rita); // skrivsidan säger till när något har sparats
  rita();
  const blad = $(".blad"), hopp = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
  if (hopp) hopp.scrollIntoView({ behavior: "instant" });
  else if (!stilla) { blad.classList.add("vantar"); new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); blad.classList.replace("vantar", "snurr"); } }, { rootMargin: "0px 0px -35% 0px" }).observe($("#isbladet")); }
  document.fonts.load("italic 800 100px 'Barlow Condensed'").catch(() => {}).then(() => { Isen.start($("#is")); stilla ? Isen.stilla() : requestAnimationFrame(varv); });
  // hallarna hämtas i tur och ordning, den första först
  document.fonts.load("700 20px 'Barlow Condensed'").catch(() => {}).then(async () => { for (const h of hallar) { await hamta(h); mala(h); } });
}
