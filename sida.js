"use strict";
{
  const $ = (s) => document.querySelector(s);
  const el = (tag, egenskaper = {}, ...barn) => {
    const e = Object.assign(document.createElement(tag), egenskaper);
    e.append(...barn);
    return e;
  };
  const minns = (lager, namn, v) => { try { if (v) lager().setItem(namn, v); return lager().getItem(namn); } catch { return v || null; } };

  const spel = SPEL.filter((s) => s.visa);
  const detta = SPEL.find((s) => s.id === document.body.dataset.spel); // tomt på startsidan
  const bas = detta ? "../" : "";
  let sprak = minns(() => localStorage, "sprak") || (/^(sv|nb|nn|no|da)/i.test(navigator.language) ? "sv" : "en");
  if (!TEXT[sprak]) sprak = "sv";
  let vuxen = minns(() => sessionStorage, "arton") === "ja";

  const vag = (fil) => bas + fil.replace("{sprak}", sprak);
  const arton = (s) => (s.arton ? [" ", el("span", { className: "arton", textContent: "18+" })] : []);
  const punkter = (s) => el("ul", { className: "fakta" }, ...s.fakta[sprak].map((f) => el("li", { textContent: f })));
  const spelbild = (s, alt) => el("img", { src: vag(s.bild), alt, className: s.pixlar ? "pixlar" : "" });
  const namn = (s) => [s.logga ? el("img", { src: vag(s.logga), alt: s.namn, className: "logga" }) : s.namn, ...arton(s)];

  // Startsidan: ett helt fält per spel, i spelets egen färg
  const falt = (s) => {
    const t = TEXT[sprak];
    const bild = el("a", { className: "ram", href: s.id + "/", tabIndex: -1 }, spelbild(s, s.alt[sprak]));
    bild.setAttribute("aria-hidden", "true");
    return el("article", { className: "falt s-" + s.id }, bild,
      el("div", { className: "text" }, ...(s.lank && (s.grupp === "annat" || s.grupp === "program") ? [] : [el("p", { className: "lage", textContent: s.lank ? t[s.grupp] : t.pagang })]),
        el("h2", {}, ...namn(s)), el("p", { textContent: s.text[sprak] }),
        el("a", { className: "knapp", href: s.id + "/", textContent: t.knappSida.replace("{namn}", s.namn) }), ...senast(s)));
  };

  // Spel som är på gång: tre bilder, en kort text och tack till dem som ska nämnas
  const kommer = (s) => el("article", { className: "kommer k-" + s.id },
    el("div", { className: "bilder" }, ...s.bilder.map(([fil, text]) => el("a", { href: fil }, el("img", { src: fil, alt: text[sprak], width: 1280, height: 720, loading: "lazy" })))),
    el("div", { className: "text" }, el("h3", { textContent: s.namn, lang: s.id === "vantade" ? "en" : "sv" }), el("p", { textContent: s.text[sprak] }),
      el("p", { className: "lage", textContent: TEXT[sprak].ingetDatum })),
    el("p", { className: "tack", textContent: s.tack[sprak] }));

  // Våra egna texter (texter.js). Saknas engelska visas svenskan.
  const texter = (s, del) => ((window.TEXTER || {})[s.id] || {})[del] || [];
  const ord = (x, falt) => (sprak === "en" && x.en && x.en[falt]) || x[falt] || "";
  const svenska = (x) => (sprak !== "sv" && !(x.en && x.en.text) ? "sv" : sprak);
  const stycken = (text) => text.split(/\n\s*\n/).map((r) => r.trim()).filter(Boolean).map((r) => el("p", { textContent: r }));
  const datum = (d) => new Intl.DateTimeFormat(sprak === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d + "T12:00"));
  const dagbok = (s) => [...texter(s, "dagbok")].sort((a, b) => b.datum.localeCompare(a.datum));
  const utkast = (x) => (x.utkast ? [el("span", { className: "utkast", textContent: "Utkast, syns bara på din dator" })] : []);
  const senast = (s) => dagbok(s).slice(0, 1).map((x) => el("p", { className: "senast" },
    el("a", { href: s.id + "/#dagbok", textContent: `${datum(x.datum)}: ${ord(x, "rubrik")}` })));
  const egenBild = (s, x) => (x.bild && (!s.arton || vuxen)
    ? [el("figure", {}, el("img", { src: bas + x.bild, alt: ord(x, "bildtext"), loading: "lazy" }), ...(ord(x, "bildtext") ? [el("figcaption", { textContent: ord(x, "bildtext") })] : []))] : []);
  const visaDel = (id, rubrik, lista) => {
    $("#" + id).hidden = !lista.length;
    $(`#${id} h2`).textContent = rubrik;
    $(`#${id} .lista`).replaceChildren(...lista);
  };
  let alla = false; // hela dagboken, eller bara de senaste

  const remsor = (lista) => lista.map((s) => el("a", { href: `${bas}${s.id}/`, className: "s-" + s.id }, spelbild(s, ""), el("span", {}, ...namn(s))));

  const ritaStart = (t) => {
    document.title = STUDIO;
    $("meta[name=description]").content = t.beskrivning;
    $("#namn").textContent = STUDIO;
    $("#ingress").textContent = t.ingress;
    $("#spel").replaceChildren(...spel.filter((s) => s.grupp !== "annat").map(falt));
    const pagang = PAGANG.filter((s) => s.visa);
    $("#pagang").hidden = !pagang.length;
    $("#pagang h2").textContent = t.kommande;
    $("#pagang div").replaceChildren(...pagang.map(kommer));
    const program = PROGRAM.filter((s) => s.visa);
    $("#program").hidden = !program.length;
    $("#program h2").textContent = t.program;
    $("#program div").replaceChildren(...program.map(falt));
    const annat = spel.filter((s) => s.grupp === "annat");
    $("#annat").hidden = !annat.length;
    $("#annat h2").textContent = t.annat;
    $("#annatlista").replaceChildren(...annat.map(falt));
  };

  const bildruta = (fil, text) => el("figure", {},
    el("a", { href: vag(fil) }, el("img", { src: vag(fil), alt: text, width: 1280, height: 720, loading: "lazy" })), el("figcaption", { textContent: text }));

  const film = (f) => {
    const v = el("video", { controls: true, playsInline: true, preload: "none", poster: vag(f.omslag), src: vag(f.fil) });
    v.setAttribute("aria-label", f.namn[sprak]);
    // Bara en film i taget
    v.onplay = () => document.querySelectorAll("video").forEach((x) => { if (x !== v) x.pause(); });
    return v;
  };

  const ritaSpel = (s, t) => {
    document.title = `${s.namn} – ${STUDIO}`;
    $("meta[name=description]").content = s.text[sprak];
    $("#hem").textContent = STUDIO;
    $("#hem").title = t.start;
    $("#ram").replaceChildren(spelbild(s, s.alt[sprak]));
    $("#namn").replaceChildren(...namn(s));
    $("#ingress").textContent = s.text[sprak];
    $("#start").replaceChildren(s.lank
      ? el("a", { className: "knapp", href: s.lank, textContent: t["knapp-" + s.grupp] })
      : el("span", { className: "knapp av", textContent: t.knappSen }),
      el("a", { className: "knapp tyst", href: "#film", textContent: t.seFilm }));
    $("#fakta").replaceChildren(punkter(s), ...(s.varning ? [el("p", { className: "liten", textContent: s.varning[sprak] })] : []));

    const visa = !s.arton || vuxen;
    const ruta = $("#filmer");
    ruta.className = s.filmer.some((f) => f.staende) ? "staende" : "";
    const kvar = visa ? [...(s.mellan || [])] : [];
    visaDel("tankar", t.tankar, texter(s, "tankar").map((x) => el("article", { lang: svenska(x) },
      ...utkast(x), el("h3", { textContent: ord(x, "rubrik") }), ...stycken(ord(x, "text")).flatMap((p) => {
        const i = kvar.findIndex(([ordet]) => p.textContent.toLowerCase().includes(ordet));
        if (i < 0) return [p];
        const [, fil, text] = kvar.splice(i, 1)[0];
        return [p, bildruta(fil, text[sprak])];
      }), ...egenBild(s, x))));
    const visade = visa ? (s.mellan || []).filter((m) => !kvar.includes(m)).map((m) => m[1]) : [];
    const bilder = s.bilder.filter(([fil]) => !visade.includes(fil));
    $("#galleri").hidden = !visa || !bilder.length;
    if (visa) {
      ruta.replaceChildren(...s.filmer.map(film));
      $("#galleri h2").textContent = t.bilder;
      $("#bilder").replaceChildren(...bilder.map(([fil, text]) => bildruta(fil, text[sprak])));
    } else {
      const knapp = el("button", { type: "button", className: "knapp", textContent: t.svar });
      knapp.onclick = () => { vuxen = true; minns(() => sessionStorage, "arton", "ja"); rita(); $("#filmer video").focus(); };
      ruta.replaceChildren(el("div", { className: "fraga" }, el("p", { textContent: t.fraga }), knapp));
    }

    $("#om").replaceChildren(...s.om[sprak].map(([rubrik, text]) => el("div", {}, el("h2", { textContent: rubrik }), el("p", { textContent: text }))));
    const dagar = dagbok(s);
    visaDel("dagbok", t.dagbok, dagar.slice(0, alla ? undefined : 6).map((x) => el("article", { lang: svenska(x) },
      el("time", { dateTime: x.datum, textContent: datum(x.datum) }),
      el("div", {}, ...utkast(x), el("h3", { textContent: ord(x, "rubrik") }), ...stycken(ord(x, "text")), ...egenBild(s, x)))));
    $("#aldre").hidden = alla || dagar.length <= 6;
    $("#aldre").textContent = t.aldre;
    $("#aldre").onclick = () => { alla = true; rita(); };
    // Innehållsraden visar bara delar som finns
    $("#delar").replaceChildren(...[["film", t.film], ["tankar", t.tankar], ["om", s.grupp === "annat" ? s.namn : t.om], ["galleri", t.bilder], ["dagbok", t.dagbok]]
      .filter(([id]) => !$("#" + id).hidden).map(([id, namn]) => el("a", { href: "#" + id, textContent: namn })));
    $("#fler h2").textContent = t.fler;
    $("#remsor").replaceChildren(...remsor(spel.filter((x) => x !== s)));
    const tack = s.tack ? s.tack[sprak] : [];
    $("#tack").textContent = tack.length ? t.tack : "";
    $("#tacklista").replaceChildren(...tack.map(([vad, vem]) => el("div", {}, el("dt", { textContent: vad }), el("dd", { textContent: vem }))));
  };

  const rita = () => {
    const t = TEXT[sprak];
    document.documentElement.lang = sprak;
    $("#sprak").textContent = t.sprak;
    $("#sprak").lang = t.sprakKod;
    detta ? ritaSpel(detta, t) : ritaStart(t);
    $("#slut").textContent = `© ${new Date().getFullYear()} ${STUDIO}`;
  };

  $("#sprak").onclick = () => { sprak = TEXT[sprak].sprakKod; minns(() => localStorage, "sprak", sprak); rita(); };
  addEventListener("texter", rita); // skrivsidan säger till när något har sparats
  rita();
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
