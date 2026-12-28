"use strict";
// ---- Texterna på den här sidan. Ingress, fakta, filmer, bilder och de tre rubrikerna ligger i ../innehall.js. ----
const DOSE = {
  sv: { ai: ["AI:n får ordet", "Den här texten är skriven av AI:n, inte av oss."],
    ladda: "Ladda ner gratis", celler: "celler kvar", cell: "cell kvar",
    lagRubrik: "De som är kvar på din sida", lag: [
      ["jag", "DOSE 1 OF 1", "Makrofag", "Du. Du äter, du sliter, du bär."],
      ["generalen", "THE GENERAL", "T-hjälparcell", "Ger orderna. Minns varje infektion patienten har överlevt, och är trött på dem allihop."],
      ["spanaren", "THE SCOUT", "Dendritisk cell", "Såg dig i lungan och tog med sig nyheten hem. Ingen trodde riktigt på den."],
      ["vapensmeden", "THE WEAPONSMITH", "B-cell", "Gör dina antikroppar. De bromsar en fiende, så att du hinner äta upp den."],
      ["soldat", "THE SOLDIERS", "T-mördarceller", "De har namn, och de följer med dig in. Den som dör förblir död."]],
    tips: "Klicka på dem tills de är svaga. Ät dem sedan.", tipsTouch: "Tryck på dem tills de är svaga. Ät dem sedan.", svag: "Den är svag. Ät den.", atna: ["uppäten", "uppätna"],
    fiender: {
      bakterie: ["THE CRAWLER", "Går runt dig, och rusar sedan."],
      virus: ["THE VIRUS", "Svävar, väntar, biter."],
      stafylokock: ["THE CLUSTER", "Spottar syra på långt håll. Ät en, så kan du göra likadant."],
      pneumokock: ["PNEUMOCOCCUS", "Lungans boss. Skalet måste spricka innan den blöder."]
    },
    organ: [
      ["Lungan", "Här började det. Golvet är en av lungblåsorna, och det borde vara torrt."],
      ["Hjärtat", "Du slåss mellan slagen. Varje slag kastar blodet på dig."],
      ["Levern", "Dina släktingar höll den här platsen. Du hittar det som är kvar av dem och tar över muren."],
      ["Benmärgen", "Vaggorna. Varje larm sliter barn ur dem, och någon fejkar larmen."],
      ["Tarmen", "Revet. De som bor här är skygga och rädda för dig. Samla dem, så växer revet tillbaka."],
      ["Njuren", "Rören. När de är torra rör sig ingenting. När floden kommer rör sig allt."]]
  },
  en: { ai: ["A word from the AI", "This text was written by the AI, not by us."],
    ladda: "Download for free", celler: "cells left", cell: "cell left",
    lagRubrik: "The ones still on your side", lag: [
      ["jag", "DOSE 1 OF 1", "Macrophage", "You. You eat, you tear, you carry."],
      ["generalen", "THE GENERAL", "Helper T cell", "Gives the orders. Remembers every infection the patient has survived, and is tired of all of them."],
      ["spanaren", "THE SCOUT", "Dendritic cell", "Saw you in the lung and brought the news home. Nobody quite believed it."],
      ["vapensmeden", "THE WEAPONSMITH", "B cell", "Makes your antibodies. They slow an enemy down, so that you can eat it."],
      ["soldat", "THE SOLDIERS", "Killer T cells", "They have names, and they follow you in. The one who dies stays dead."]],
    tips: "Click them until they are weak. Then eat them.", tipsTouch: "Tap them until they are weak. Then eat them.", svag: "It is weak. Eat it.", atna: ["eaten", "eaten"],
    fiender: {
      bakterie: ["THE CRAWLER", "Circles you, then charges."],
      virus: ["THE VIRUS", "Floats, waits, bites."],
      stafylokock: ["THE CLUSTER", "Spits acid from far away. Eat one and you can do the same."],
      pneumokock: ["PNEUMOCOCCUS", "The boss of the lung. Its shell has to crack before it bleeds."]
    },
    organ: [
      ["The lung", "Where it started. The floor is one of the air sacs, and it should be dry."],
      ["The heart", "You fight between the beats. Every beat throws the blood at you."],
      ["The liver", "Your relatives held this place. You find what is left of them, and take over the wall."],
      ["The marrow", "The cradles. Every alarm tears children out of them, and somebody is faking the alarms."],
      ["The gut", "The reef. Those who live here are shy and afraid of you. Bring them together and the reef grows back."],
      ["The kidney", "The pipes. When they are dry, nothing moves. When the river runs, everything does."]]
  }
};
// Organens bild och plats på kroppen (procent), i den ordning man reser
const ORGAN = [["lunga", 41, 43], ["hjarta", 51.5, 40], ["lever", 43, 56], ["marg", 62.5, 83], ["tarm", 50, 72], ["njure", 64, 62.5]];

{
  const $ = (s) => document.querySelector(s), S = SPEL.find((s) => s.id === "dose");
  const el = (tag, eg = {}, ...barn) => { const e = Object.assign(document.createElement(tag), eg); e.append(...barn); return e; };
  const minns = (lager, namn, v) => { try { if (v) lager().setItem(namn, v); return lager().getItem(namn); } catch { return v || null; } };
  const klam = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const stilla = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sprak = minns(() => localStorage, "sprak") || (/^(sv|nb|nn|no|da)/i.test(navigator.language) ? "sv" : "en");
  if (!TEXT[sprak]) sprak = "sv";
  let vuxen = minns(() => sessionStorage, "arton") === "ja", alla = false;
  const D = () => DOSE[sprak];

  // ---- Våra egna texter (texter.js), samma regler som i sida.js ----
  const texter = (del) => ((window.TEXTER || {}).dose || {})[del] || [];
  const ord = (x, f) => (sprak === "en" && x.en && x.en[f]) || x[f] || "";
  const datum = (d) => new Intl.DateTimeFormat(sprak === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d + "T12:00"));
  const artikel = (x) => el("article", { lang: sprak !== "sv" && !(x.en && x.en.text) ? "sv" : sprak },
    ...(x.utkast ? [el("span", { className: "utkast", textContent: "Utkast, syns bara på din dator" })] : []),
    ...(x.datum ? [el("time", { dateTime: x.datum, textContent: datum(x.datum) })] : []),
    el("h3", { textContent: ord(x, "rubrik") }),
    ...ord(x, "text").split(/\n\s*\n/).map((r) => r.trim()).filter(Boolean).map((r) => el("p", { textContent: r })),
    ...(x.av ? [el("p", { className: "av", textContent: ord(x, "av") })] : []),
    ...(x.bild ? [el("figure", {}, el("img", { src: "../" + x.bild, alt: ord(x, "bildtext"), loading: "lazy" }), el("figcaption", { textContent: ord(x, "bildtext") }))] : []));
  const visaDel = (id, rubrik, lista) => { $("#" + id).hidden = !lista.length; $(`#${id} h2`).textContent = rubrik; $(`#${id} .lista`).replaceChildren(...lista.map(artikel)); };

  // ---- Allt som har med språk att göra ----
  const rita = () => {
    const t = TEXT[sprak], d = D(), om = S.om[sprak];
    document.documentElement.lang = sprak;
    document.title = `${S.namn} – ${STUDIO}`;
    $("meta[name=description]").content = S.text[sprak];
    $("#hem").textContent = STUDIO; $("#hem").title = t.start;
    $("#sprak").textContent = t.sprak; $("#sprak").lang = t.sprakKod;
    $("#fraga").textContent = t.fraga; $("#svar").textContent = t.svar;
    $("#ingress").textContent = S.text[sprak];
    $("#sefilm").textContent = t.seFilm; $("#sen").textContent = d.ladda; $("#sen").href = S.lank;
    $("#fakta").replaceChildren(...S.fakta[sprak].map((f) => el("li", { textContent: f })));
    $("#ned h2").textContent = om[0][0]; $("#ned .text p").textContent = om[0][1];
    $("#film h2").textContent = om[1][0]; $("#film .text p").textContent = om[1][1];
    if (vuxen) {
      document.querySelectorAll("#filmer video").length || $("#filmer").replaceChildren(...S.filmer.map((f) => {
        const v = el("video", { controls: true, playsInline: true, preload: "none", poster: "../" + f.omslag, src: "../" + f.fil });
        v.onplay = () => { document.querySelectorAll("#filmer video").forEach((x) => x !== v && x.pause()); Blod.lugn = true; };
        v.onpause = v.onended = () => { Blod.lugn = false; };
        return el("div", {}, v);
      }));
      document.querySelectorAll("#filmer video").forEach((v, i) => v.setAttribute("aria-label", S.filmer[i].namn[sprak]));
      document.querySelectorAll("#galleri figure").forEach((f) => f.remove());
      $("#galleri").append(...S.bilder.map(([fil, text]) => el("figure", {}, el("a", { href: "../" + fil }, el("img", { src: "../" + fil, alt: text[sprak], width: 1280, height: 720, loading: "lazy" })), el("figcaption", { textContent: text[sprak] }))));
    }
    $("#lag h2").textContent = d.lagRubrik;
    $("#lag ul").replaceChildren(...d.lag.map(([bild, namn, sort, text], i) => {
      const li = el("li", {}, el("img", { src: `../bild/dose/cell/${bild}.webp`, alt: "" }), el("div", {}, el("h3", { textContent: namn, lang: "en" }), el("p", { className: "sort", textContent: sort }), el("p", { textContent: text })));
      li.style.setProperty("--i", i); return li;
    }));
    $("#jakt h2").textContent = matchMedia("(pointer: coarse)").matches ? d.tipsTouch : d.tips;
    $("#jakt .text p").textContent = "";
    $("#raknare span").textContent = d.atna[atna === 1 ? 0 : 1]; $("#traff").replaceChildren();
    fiender.forEach((f) => f.e.setAttribute("aria-label", d.fiender[f.sort][0]));
    $("#om h2").textContent = om[2][0];
    $("#om ol").replaceChildren(...d.organ.map(([namn, text], i) => el("li", {}, el("img", { src: `../bild/dose/organ/${ORGAN[i][0]}.webp`, alt: "" }), el("h3", { textContent: namn }), el("p", { textContent: text }))));
    $(".stopp").replaceChildren(...d.organ.map(([namn], i) => { const b = el("button", { type: "button" }); b.setAttribute("aria-label", namn); b.style.left = ORGAN[i][1] + "%"; b.style.top = ORGAN[i][2] + "%"; b.onclick = () => tillOrgan(i); return b; }));
    nuOrgan = -1;
    $("#galleri h2").textContent = t.bilder; $("#galleri>p").textContent = om[2][1];
    visaDel("tankar", t.tankar, texter("tankar")); visaDel("ai", d.ai[0], texter("ai")); $("#ai .vem").textContent = d.ai[1];
    const dagar = [...texter("dagbok")].sort((a, b) => b.datum.localeCompare(a.datum));
    visaDel("dagbok", t.dagbok, dagar.slice(0, alla ? undefined : 6));
    $("#aldre").hidden = alla || dagar.length <= 6; $("#aldre").textContent = t.aldre;
    $("#fler h2").textContent = t.fler;
    $("#fler nav").replaceChildren(...SPEL.filter((s) => s.visa && s !== S).map((s) => el("a", { href: `../${s.id}/` }, el("img", { src: "../" + s.bild.replace("{sprak}", sprak), alt: "", className: s.pixlar ? "pixlar" : "", loading: "lazy" }), el("span", { textContent: s.namn }))));
    $("#slut").textContent = `© ${new Date().getFullYear()} ${STUDIO}`;
    rulla();
  };

  // ---- Nio miljoner blir en ----
  const slumpa = (() => { let s = 7; return () => (s = (s * 16807) % 2147483647) / 2147483647; })();
  const duk = $("#ned canvas"), c = duk.getContext("2d"), cellbild = new Image(); cellbild.src = "../bild/dose/cell/soldat.webp";
  const flackar = Array.from({ length: 5 }, () => { // stänkfläckar med blank kant
    const d = document.createElement("canvas"), q = d.getContext("2d"); d.width = d.height = 240;
    const klick = []; for (let i = 0; i < 9; i++) { const v = slumpa() * 7, l = slumpa() * 30; klick.push([120 + Math.cos(v) * l, 120 + Math.sin(v) * l, 16 + slumpa() * 26]); }
    for (let i = 0; i < 26; i++) { const v = slumpa() * 7, l = 50 + slumpa() * 62; klick.push([120 + Math.cos(v) * l, 120 + Math.sin(v) * l, 1.5 + slumpa() * 6]); }
    for (const [farg, dx, dy, kr] of [["#1d0204", 0, 5, 1.04], ["#8a0e14", -1, -2, 1], ["#4d060a", 1, 2, 0.93]]) { q.fillStyle = farg; q.beginPath(); for (const [x, y, r] of klick) { q.moveTo(x + dx + r * kr, y + dy); q.arc(x + dx, y + dy, r * kr, 0, 7); } q.fill(); }
    q.fillStyle = "#ff9d9455"; q.beginPath(); q.ellipse(106, 98, 15, 5, -0.4, 0, 7); q.fill();
    return d;
  });
  let celler = [], talNu = "";
  const matt = () => {
    duk.width = duk.clientWidth; duk.height = duk.clientHeight;
    const yta = duk.width * duk.height, n = Math.round(klam(yta / 11500, 46, 190));
    celler = Array.from({ length: n }, () => ({ x: slumpa(), y: slumpa(), r: 0.6 + slumpa() * 0.9, dor: 0.06 + slumpa() * 0.66, f: slumpa() * 9 })).sort((a, b) => a.y - b.y);
  };
  const ritaNed = (p, nu) => {
    const B = duk.width, H = duk.height, bas = Math.sqrt(B * H) / 15;
    c.clearRect(0, 0, B, H);
    for (const z of celler) {
      const dod = klam((p - z.dor) / 0.05), x = z.x * B, y = z.y * H * 1.04, s = bas * z.r * (0.75 + z.y * 0.5);
      if (dod > 0) { // en fläck blir kvar
        const w = s * 2.3 * (0.4 + 0.6 * dod); c.globalAlpha = dod;
        c.drawImage(flackar[Math.floor(z.f * 9) % flackar.length], x - w / 2, y + s * 0.22 - w * 0.2, w, w * 0.4);
      }
      if (dod < 1 && cellbild.complete) {
        const g = stilla ? 0 : Math.sin(nu / 420 + z.f) * 0.05;
        c.globalAlpha = 1 - dod; c.drawImage(cellbild, x - s * (0.5 + dod * 0.4), y - s * (0.3 - dod * 0.25) - g * s, s * (1 + dod * 0.8), s * 0.61 * (1 - dod * 0.7 + g));
      }
    }
    c.globalAlpha = 1;
    const kvar = Math.max(1, Math.round(9e6 * Math.pow(klam(1 - p / 0.74), 2.2)));
    const tal = kvar.toLocaleString(sprak === "sv" ? "sv-SE" : "en-GB");
    if (tal + sprak !== talNu) { talNu = tal + sprak; $(".tal b").textContent = tal; $(".tal span").textContent = kvar === 1 ? D().cell : D().celler; }
    const s = klam((p - 0.76) / 0.13); $("#ned").style.setProperty("--s", s * s * (3 - 2 * s)); $("#ned").style.setProperty("--o", klam((p - 0.86) / 0.07));
  };

  // ---- Resan genom kroppen ----
  let nuOrgan = -1;
  const vag = $(".vag"), gatt = $(".gatt"), langder = [];
  {
    let d = `M${ORGAN[0][1]} ${ORGAN[0][2]}`;
    for (let i = 1; i < ORGAN.length; i++) {
      const [, x0, y0] = ORGAN[i - 1], [, x, y] = ORGAN[i], b = (i % 2 ? 1 : -1) * 0.22;
      d += ` Q${((x0 + x) / 2 - (y - y0) * b).toFixed(1)} ${((y0 + y) / 2 + (x - x0) * b).toFixed(1)} ${x} ${y}`;
      vag.setAttribute("d", d); langder[i] = vag.getTotalLength();
    }
    langder[0] = 0; gatt.setAttribute("d", d);
  }
  const ritaOm = (p) => {
    const n = ORGAN.length, f = klam(p * n, 0, n - 0.001), i = Math.floor(f), in_ = f - i;
    // stannar i varje organ, reser vidare den sista biten
    const res = i < n - 1 ? klam((in_ - 0.68) / 0.32) : 0, l = langder[i] + ((langder[i + 1] ?? langder[i]) - langder[i]) * res;
    const pkt = vag.getPointAtLength(l), du = $(".du");
    du.style.left = pkt.x + "%"; du.style.top = pkt.y + "%";
    gatt.style.strokeDasharray = `${l} 999`; gatt.style.opacity = l > 0 ? 1 : 0;
    if (i !== nuOrgan) {
      nuOrgan = i;
      document.querySelectorAll("#om li").forEach((e, j) => e.classList.toggle("nu", j === i));
      const k = $(".karta"); k.style.setProperty("--ox", ORGAN[i][1] + "%"); k.style.setProperty("--oy", ORGAN[i][2] + "%"); k.style.setProperty("--z", 1.32);
    }
  };
  const tillOrgan = (i) => { const o = $("#om"); scrollTo({ top: o.getBoundingClientRect().top + scrollY + (o.offsetHeight - innerHeight) * ((i + 0.3) / ORGAN.length), behavior: stilla ? "instant" : "smooth" }); };

  const del = (id) => { const r = $(id).getBoundingClientRect(); return { syns: r.bottom > 0 && r.top < innerHeight, p: klam(-r.top / (r.height - innerHeight)), r }; };
  const rulla = () => { if (!vuxen) return; const o = del("#om"); if (o.syns || nuOrgan < 0) ritaOm(o.p); };

  // ---- Jakten ----
  const fiender = [], ruta = $("#fiender"), du = $("#jag"), jag = { x: 0, y: 0, mx: null, my: 0, gap: 0, at: 1, byte: null, svans: 0 };
  const STORLEK = { bakterie: 1, virus: 0.86, stafylokock: 0.9, pneumokock: 1.35 };
  let atna = 0, tidigare = false;
  const slump = (a, b) => a + Math.random() * (b - a);
  const nyFiende = (sort, start) => {
    const e = el("button", { type: "button", className: "fiende" }, el("img", { src: `../bild/dose/cell/${sort}.webp`, alt: "", draggable: false }));
    const f = { e, sort, liv: sort === "pneumokock" ? 3 : 2, v: slump(0, 7), fart: slump(16, 44), x: 0, y: 0, start, fas: slump(0, 9), dor: 0, vantar: 0 };
    e.setAttribute("aria-label", D().fiender[sort][0]);
    e.onclick = () => slag(f);
    fiender.push(f); ruta.append(e);
  };
  const lagUt = (f, B, H, kant) => { f.w = klam(B * 0.125, 88, 250) * STORLEK[f.sort]; f.e.style.setProperty("--w", f.w + "px"); if (kant) { f.x = Math.random() < 0.5 ? -f.w : B + f.w; f.y = slump(H * 0.36, H * 0.74); f.v = f.x < 0 ? 0 : Math.PI; } else { f.x = B * f.start[0]; f.y = H * f.start[1]; } };
  const slag = (f) => {
    if (f.dor || f.vantar) return;
    const r = ruta.parentElement.getBoundingClientRect(), [namn, text] = D().fiender[f.sort];
    if (f.liv > 0) {
      f.liv--; Blod.stank(r.left + f.x, r.top + f.y, 0.8);
      f.e.classList.remove("slagen"); void f.e.offsetWidth; f.e.classList.add("slagen");
      if (!f.liv) f.e.classList.add("svag");
    } else jag.byte = f;
    jag.gap = 0.25;
    $("#traff").replaceChildren(el("b", { textContent: namn, lang: "en" }), f.liv ? text : D().svag);
  };
  const jaga = (d, nu) => {
    const r = ruta.parentElement, B = r.clientWidth, H = r.clientHeight;
    if (!tidigare) { tidigare = true; fiender.forEach((f) => lagUt(f, B, H)); jag.x = B * 0.5; jag.y = H * 0.6; }
    for (const f of fiender) {
      if (f.vantar > 0) { f.vantar -= d; if (f.vantar <= 0) { f.vantar = 0; f.dor = 0; f.liv = f.sort === "pneumokock" ? 3 : 2; f.e.classList.remove("svag", "slagen"); f.e.style.visibility = ""; lagUt(f, B, H, true); } continue; }
      if (f.dor) { // sugs in i munnen
        f.dor += d * 3.2; f.x += (jag.x - f.x) * klam(d * 12); f.y += (jag.y - f.y) * klam(d * 12);
        if (f.dor >= 2) { const q = r.getBoundingClientRect(); Blod.stank(q.left + jag.x, q.top + jag.y, 1.25); f.vantar = slump(2.5, 5); f.e.style.visibility = "hidden"; jag.at = 0; $("#raknare b").textContent = ++atna; $("#raknare span").textContent = D().atna[atna === 1 ? 0 : 1]; $("#traff").replaceChildren(); continue; }
      } else {
        const svag = f.liv === 0, fart = stilla ? 0 : f.fart * (svag ? 0.25 : 1);
        f.v += Math.sin(nu / 1700 + f.fas) * d * 0.5; f.x += Math.cos(f.v) * fart * d; f.y += Math.sin(f.v) * fart * d * 0.6;
        if (f.x < f.w * 0.4) f.v = Math.abs(f.v % 1); if (f.x > B - f.w * 0.4) f.v = Math.PI + 0.3 * Math.sin(f.fas);
        if (f.y < H * 0.36) f.y += 30 * d; if (f.y > H * 0.76) f.y -= 30 * d;
      }
      const g = stilla ? 0 : Math.sin(nu / 500 + f.fas), krymp = f.dor ? klam(2 - f.dor) : 1;
      f.e.style.transform = `translate(${f.x}px,${f.y}px) translate(-50%,-50%) rotate(${g * 4 + (f.liv ? 0 : 24)}deg) scale(${krymp * (0.82 + 0.3 * (f.y / H))})`;
    }
    const m = jag.byte;
    const tx = m ? m.x : jag.mx ?? B * (0.5 + 0.16 * Math.sin(nu / 2600)), ty = m ? m.y : jag.mx === null ? H * 0.62 : jag.my;
    const dx = tx - jag.x, dy = ty - jag.y, avst = Math.hypot(dx, dy), nara = m ? m.w * 0.35 : 150;
    if (avst > nara) { const v = Math.min(m ? 1500 : 620, avst * (m ? 9 : 2.6)) * d / avst; jag.x += dx * v; jag.y += dy * v; } else if (m) { m.dor = 1; m.y -= 1; jag.byte = null; }
    jag.y = klam(jag.y, H * 0.3, H * 0.84);
    jag.at = Math.min(1, jag.at + d * 2.4);
    const tugg = jag.at < 1 ? Math.sin(jag.at * Math.PI * 3) * (1 - jag.at) * 0.35 : 0, hopp = stilla ? 0 : Math.abs(Math.sin(nu / 240)) * klam(avst / 300) * 0.06;
    if (Math.abs(dx) > 30) jag.svans = dx < 0 ? -1 : 1;
    du.style.transform = `translate(${jag.x}px,${jag.y}px) translate(-50%,-50%) scale(${(jag.svans || 1) * (1 + tugg + hopp)},${1 - tugg - hopp})`;
  };
  [["bakterie", 0.14, 0.55], ["virus", 0.3, 0.7], ["pneumokock", 0.8, 0.52], ["stafylokock", 0.62, 0.42], ["virus", 0.9, 0.74], ["bakterie", 0.66, 0.74], ["stafylokock", 0.12, 0.74], ["virus", 0.44, 0.45]]
    .slice(0, innerWidth < 800 ? 5 : 8).forEach(([s, x, y]) => nyFiende(s, [x, y]));
  $("#jakt").addEventListener("pointermove", (e) => { const r = $("#jakt").getBoundingClientRect(); jag.mx = e.clientX - r.left; jag.my = e.clientY - r.top; });
  $("#jakt").addEventListener("pointerleave", () => { jag.mx = null; });

  // ---- Gång ----
  const scen = $("#scen");
  let forra = 0;
  const varv = (nu) => {
    requestAnimationFrame(varv);
    const d = Math.min(0.05, (nu - forra) / 1000); forra = nu;
    const n = del("#ned"); if (n.syns) ritaNed(n.p, nu);
    if (del("#jakt").syns) jaga(d, nu);
    const s = del("#start").syns; if (s && scen.paused && !stilla) scen.play().catch(() => {}); else if (!s && !scen.paused) scen.pause();
  };
  const visa = () => {
    vuxen = true; $("#sparr").hidden = true; $("#allt").hidden = false;
    scen.poster = "../bild/dose/start.webp"; scen.src = "../film/dose-start.mp4";
    rita(); matt(); Blod.start(); requestAnimationFrame(varv);
    if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  };
  $("#svar").onclick = () => { $("#svar").disabled = true; minns(() => sessionStorage, "arton", "ja"); Blod.rida(() => { visa(); $("#sen").focus({ preventScroll: true }); }); };
  $("#sprak").onclick = () => { sprak = TEXT[sprak].sprakKod; minns(() => localStorage, "sprak", sprak); rita(); };
  $("#sefilm").onclick = (e) => { e.preventDefault(); $("#film").scrollIntoView({ behavior: stilla ? "instant" : "smooth" }); };
  $("#aldre").onclick = () => { alla = true; rita(); };
  addEventListener("scroll", rulla, { passive: true });
  addEventListener("resize", () => { if (vuxen) { matt(); tidigare = false; rulla(); } });
  addEventListener("texter", rita); // skrivsidan säger till när något har sparats
  vuxen ? visa() : rita();
}
