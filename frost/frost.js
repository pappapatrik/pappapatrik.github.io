"use strict";
// ---- Texterna på den här sidan. Ingress, fakta, film, bilder och de tre rubrikerna ligger i ../innehall.js. ----
// Sakerna, replikerna och kapitlen är spelets egna ord.
const FR = {
  sv: { ai: ["AI:n får ordet", "Skrivet av AI:n, inte av Patrik och Walter"],
    leta: "Leta", vaska: "Ryggsäck",
    saker: [["Fotogendunk", "Bränsle till kaminen."], ["Ved", "Kluvna vedträn."], ["Batteri", "Laddar ficklampan full."], ["Blåbärssoppa", "Från förra sommarens skog."], ["Filt", "Svep den om dig."], ["Mjölkchoklad", "Snabb energi."]],
    varme: "Värme", bransle: "Fotogen", fyll: "Fyll på", hang: "Häng för fönstret", taner: "Ta ner filten", utifran: "Fönstret sett från gatan",
    rune: { varm: "Får jag stå vid kaminen en stund? Kylan sätter sig i lederna.", syns: "Vi borde hänga för fönstren. Ljuset drar dem till sig.", slut: "Kaminen har slocknat. Utan värme klarar vi inte natten.", kall: "Du skakar. Kom in i värmen, eller ta på dig mer." },
    hemma: "Hemma", bruket: "Bruket", manad: ["nov", "dec"],
    kapitel: [[0, "Första veckan"], [7, "Vintern"], [15, "Första kölden"], [24, "Mörkret"], [49.5, "Midvinter"]], sist: "Årets längsta natt. Härifrån blir det bara ljusare.",
    ladda: "Klara vintern själv", bilder: "Bilder ur spelet"
  },
  en: { ai: ["A word from the AI", "Written by the AI, not by Patrik and Walter"],
    leta: "Search", vaska: "Backpack",
    saker: [["Kerosene can", "Fuel for the heater."], ["Firewood", "Split logs."], ["Battery", "Fully charges the flashlight."], ["Blueberry soup", "From last summer's forest."], ["Blanket", "Wrap it around you."], ["Milk chocolate", "Quick energy."]],
    varme: "Warmth", bransle: "Kerosene", fyll: "Refuel", hang: "Cover the window", taner: "Take the blanket down", utifran: "The window seen from the street",
    rune: { varm: "Can I stand by the heater a while? The cold gets into my joints.", syns: "We should cover the windows. The light draws them.", slut: "The heater's gone out. Without heat we won't last the night.", kall: "You're shaking. Get into the warm, or put more on." },
    hemma: "Home", bruket: "The mill", manad: ["Nov", "Dec"],
    kapitel: [[0, "The first week"], [7, "The winter"], [15, "The first cold"], [24, "The dark"], [49.5, "Midwinter"]], sist: "The longest night of the year. From here it only gets lighter.",
    ladda: "Survive the winter yourself", bilder: "Pictures from the game"
  }
};

{
  const $ = (s) => document.querySelector(s), S = SPEL.find((s) => s.id === "frost");
  const el = (tag, eg = {}, ...barn) => { const e = Object.assign(document.createElement(tag), eg); e.append(...barn); return e; };
  const minns = (namn, v) => { try { if (v) localStorage.setItem(namn, v); return localStorage.getItem(namn); } catch { return v || null; } };
  const klam = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const stilla = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sprak = minns("sprak") || (/^(sv|nb|nn|no|da)/i.test(navigator.language) ? "sv" : "en");
  if (!TEXT[sprak]) sprak = "sv";
  let alla = false;
  const F = () => FR[sprak], fil = (f) => "../" + f.replace("{sprak}", sprak);
  const del = (id) => { const r = $(id).getBoundingClientRect(); return { syns: r.bottom > 0 && r.top < innerHeight, p: klam(-r.top / Math.max(1, r.height - innerHeight)) }; };

  // ---- Våra egna texter (texter.js), samma regler som i sida.js ----
  const texter = (d) => ((window.TEXTER || {}).frost || {})[d] || [];
  const ord = (x, f) => (sprak === "en" && x.en && x.en[f]) || x[f] || "";
  const datum = (d) => new Intl.DateTimeFormat(sprak === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(d);
  const ruta = ([, b, text]) => el("figure", {}, el("img", { src: fil(b), alt: "", width: 1280, height: 720, loading: "lazy" }), el("figcaption", { textContent: text[sprak] }));
  const artikel = (x, mellan) => el("article", { lang: sprak !== "sv" && !(x.en && x.en.text) ? "sv" : sprak },
    ...(x.utkast ? [el("span", { className: "utkast", textContent: "Utkast, syns bara på din dator" })] : []),
    ...(x.datum ? [el("time", { dateTime: x.datum, textContent: datum(new Date(x.datum + "T12:00")) })] : []),
    el("h3", { textContent: ord(x, "rubrik") }),
    ...ord(x, "text").split(/\n\s*\n/).map((r) => r.trim()).filter(Boolean).flatMap((r) => { // en bild får stå vid stycket den hör till
      const i = mellan.findIndex(([o]) => new RegExp(o === "zon" ? "\\b(Zonen|the Zone)\\b" : o === "prototyp" ? "prototyp" : o, "i").test(r)); return [el("p", { textContent: r }), ...(i < 0 ? [] : [ruta(mellan.splice(i, 1)[0])])];
    }),
    ...(x.av ? [el("p", { className: "av", textContent: ord(x, "av") })] : []),
    ...(x.bild ? [ruta([0, x.bild, { [sprak]: ord(x, "bildtext") }])] : []));
  const visaDel = (id, rubrik, lista, mellan = []) => { $("#" + id).hidden = !lista.length; $(`#${id} h2`).textContent = rubrik; $(`#${id} .lista`).replaceChildren(...lista.map((x) => artikel(x, mellan))); };

  // ---- Leta på gatan ----
  const tagna = [];
  const vaska = () => {
    $("#vaska h2").textContent = `${F().vaska} ${tagna.length}/6`;
    $("#vaska ol").replaceChildren(...Array.from({ length: 6 }, (_, i) => { const s = tagna[i], li = el("li"); if (s !== undefined) { li.style.setProperty("--i", s); li.className = "full"; li.title = F().saker[s][0]; li.append(el("span", { className: "dold", textContent: F().saker[s][0] })); } return li; }));
    const n = tagna[tagna.length - 1]; $("#fynd").replaceChildren(...(n === undefined ? [] : [el("b", { textContent: F().saker[n][0] }), " ", F().saker[n][1]]));
  };
  const ta = (i) => { if (tagna.includes(i)) return; const fokus = document.activeElement === knappar[i]; tagna.push(i); knappar[i].hidden = true; vaska(); if (fokus) (knappar.find((k) => !k.hidden) || $("#start .ladda")).focus({ preventScroll: true }); };
  const knappar = Gatan.PLATSER.map((_, i) => { const k = el("button", { type: "button", className: "leta", onclick: () => ta(i), onfocus: () => { if (k.matches(":focus-visible")) Gatan.siktaPa(i); } }); $("#platser").append(k); return k; });
  Gatan.ruta = () => knappar.forEach((k, i) => { if (k.hidden) return; const p = Gatan.PLATSER[i], [x, y] = Gatan.paSkarm(p); k.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%)`; k.classList.toggle("lyst", Gatan.belyst(p)); });
  Gatan.morkt = () => $("#start").classList.add("morkt");
  addEventListener("keydown", (e) => { if (e.key.toLowerCase() !== "e" || e.ctrlKey || e.metaKey || e.altKey || !del("#start").syns) return; const i = knappar.findIndex((k) => !k.hidden && k.classList.contains("lyst")); if (i >= 0) ta(i); });
  const pek = (e) => { const r = $("#start").getBoundingClientRect(); Gatan.sikta(e.clientX - r.left, e.clientY - r.top); };
  $("#start").addEventListener("pointermove", pek); $("#start").addEventListener("pointerdown", pek);

  // ---- Kaminen ----
  let lage = "", filten = false;
  Varmen.vid = ({ grad, brans, filt, lockade }) => {
    $("#m-varme").style.width = klam((grad + 9) / 28) * 100 + "%"; $("#m-bransle").style.width = brans * 100 + "%";
    const g = `${Math.round(grad)} °C`.replace("-", "–"), l = `${(brans * 3).toFixed(1).replace(".", sprak === "sv" ? "," : ".")} l`;
    if ($("#grader").textContent !== g) $("#grader").textContent = g; if ($("#liter").textContent !== l) $("#liter").textContent = l;
    const ny = grad < 4 && !brans ? "kall" : !brans ? "slut" : lockade > 0.45 && !filt ? "syns" : "varm";
    if (ny !== lage) { lage = ny; $("#rune span").textContent = F().rune[lage]; $("#varmen").classList.toggle("slut", !brans); }
  };
  $("#fyll").onclick = () => { Varmen.fyll(); if (stilla) Varmen.steg(6); };
  const filtknapp = () => { $("#filt").textContent = filten ? F().taner : F().hang; };
  $("#filt").onclick = () => { filten = Varmen.hang(); filtknapp(); if (stilla) Varmen.steg(6); };

  // ---- Staden ----
  let nyss = "";
  const ritaStan = (tid) => {
    const { syns, p } = del("#stan"); if (!syns) return; const dag = Stan.rita(p, tid); if (dag === undefined) return;
    for (const [id, vad] of [["#s-hem", Stan.HEM], ["#s-bruk", Stan.BRUK]]) { const [x, y] = Stan.paSkarm(vad); $(id).style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px) translate(-50%,-190%)`; }
    const n = Math.min(50, Math.floor(dag + 0.01)), d = n < 30 ? `${n + 1} ${F().manad[0]}` : `${n - 29} ${F().manad[1]}`, k = F().kapitel.filter(([fran]) => fran <= dag).pop()[1], steg = p < 0.36 ? 0 : p < 0.88 ? 1 : 2;
    if (d + k + steg !== nyss) { nyss = d + k + steg; $("#datum b").textContent = d; $("#datum span").textContent = k; document.querySelectorAll("#kapitel>div").forEach((e, i) => e.classList.toggle("nu", i === steg)); }
  };

  // ---- Allt som har med språk att göra ----
  const rita = () => {
    const t = TEXT[sprak], d = F(), om = S.om[sprak];
    document.documentElement.lang = sprak; document.title = `${S.namn} – ${STUDIO}`; $("meta[name=description]").content = S.text[sprak];
    $("#hem").textContent = STUDIO; $("#hem").title = t.start; $("#sprak").textContent = t.sprak; $("#sprak").lang = t.sprakKod;
    $("#ingress").textContent = S.text[sprak]; $("#sefilm").textContent = t.seFilm;
    document.querySelectorAll(".knapp.ladda").forEach((a) => { a.href = S.lank; a.textContent = t["knapp-ladda"]; });
    knappar.forEach((k) => k.replaceChildren(el("kbd", { textContent: "E" }), d.leta)); vaska();
    $("#varmen h2").textContent = om[0][0]; $("#varmen .om").textContent = om[0][1]; $("#n-varme").textContent = d.varme; $("#n-bransle").textContent = d.bransle; $("#fyll").textContent = d.fyll; filtknapp(); $("#utifran figcaption").textContent = d.utifran; if (lage) $("#rune span").textContent = d.rune[lage];
    $("#s-hem").textContent = d.hemma; $("#s-bruk").textContent = d.bruket; nyss = "";
    [om[1], om[2], [d.kapitel[4][1], d.sist]].forEach(([r, x], i) => { const e = document.querySelectorAll("#kapitel>div")[i]; e.querySelector("h2").textContent = r; e.querySelector("p").textContent = x; });
    const egna = texter("tankar"); visaDel("tankar", t.tankar, egna, [...S.mellan]); visaDel("ai", d.ai[0], texter("ai")); $("#ai .vem").textContent = d.ai[1];
    const f = S.filmer[0], v = el("video", { controls: true, playsInline: true, preload: "none", poster: fil(f.omslag), src: fil(f.fil) }); v.setAttribute("aria-label", f.namn[sprak]); $("#trailer h2").textContent = t.film; $("#film").replaceChildren(v);
    $("#ladda h2").textContent = d.ladda; $("#fakta").replaceChildren(...S.fakta[sprak].map((x) => el("li", { textContent: x }))); $("#varning").textContent = S.varning[sprak];
    const visade = egna.length ? S.mellan.map((m) => m[1]) : [];
    $("#galleri h2").textContent = d.bilder; $("#galleri>div").replaceChildren(...S.bilder.filter(([b]) => !visade.includes(b)).map(([b, text]) => el("figure", {}, el("a", { href: fil(b) }, el("img", { src: fil(b), alt: text[sprak], width: 1280, height: 720, loading: "lazy" })), el("figcaption", { textContent: text[sprak] }))));
    const dagar = [...texter("dagbok")].sort((a, b) => b.datum.localeCompare(a.datum)); visaDel("dagbok", t.dagbok, dagar.slice(0, alla ? undefined : 6));
    $("#aldre").hidden = alla || dagar.length <= 6; $("#aldre").textContent = t.aldre;
    $("#tack h2").textContent = t.tack; $("#tack dl").replaceChildren(...S.tack[sprak].map(([a, b]) => el("div", {}, el("dt", { textContent: a }), el("dd", { textContent: b }))));
    $("#fler h2").textContent = t.fler;
    $("#fler nav").replaceChildren(...SPEL.filter((s) => s.visa && s !== S).map((s) => el("a", { href: `../${s.id}/` }, el("img", { src: fil(s.bild), alt: "", loading: "lazy" }), el("span", { textContent: s.namn }))));
    $("#slut").textContent = `© ${new Date().getFullYear()} ${STUDIO}`;
    ritaStan(0);
  };

  // ---- Gång ----
  let forra = 0;
  const varv = (n) => {
    requestAnimationFrame(varv); const d = klam((n - forra) / 1000, 0, 0.25); forra = n;
    if (del("#start").syns) Gatan.steg(d); if (del("#varmen").syns) Varmen.steg(d); ritaStan(n / 1000);
  };
  $("#sprak").onclick = () => { sprak = TEXT[sprak].sprakKod; minns("sprak", sprak); rita(); };
  $("#sefilm").onclick = (e) => { e.preventDefault(); $("#trailer").scrollIntoView({ behavior: stilla ? "instant" : "smooth", block: "center" }); };
  $("#aldre").onclick = () => { alla = true; rita(); };
  let klocka; addEventListener("resize", () => { clearTimeout(klocka); klocka = setTimeout(() => { Gatan.storlek(); Varmen.storlek(); Stan.storlek(); if (stilla) { Gatan.stilla(); Varmen.steg(0); ritaStan(0); } }, 120); });
  addEventListener("texter", rita); // skrivsidan säger till när något har sparats
  rita();
  const hopp = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (hopp) hopp.scrollIntoView({ behavior: "instant" });
  if (scrollY > 50) Gatan.hoppa();
  Promise.all([Gatan.start($("#gata")).then((ok) => { if (!ok || stilla) { Gatan.morkt(); if (ok) Gatan.stilla(); } }), Varmen.start($("#rum"), $("#isen"), $("#utifran canvas")), Stan.start($("#karta")).then(() => ritaStan(0))]);
  if (stilla) addEventListener("scroll", () => ritaStan(0), { passive: true }); else requestAnimationFrame(varv);
}
