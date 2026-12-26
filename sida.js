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
  const spelbild = (s, alt) => el("img", { src: bas + s.bild, alt, className: s.pixlar ? "pixlar" : "" });

  const kort = (s) => {
    const lank = el("a", { className: "knapp", href: s.id + "/", textContent: TEXT[sprak].knappSida });
    lank.setAttribute("aria-label", `${s.namn}: ${TEXT[sprak].knappSida}`);
    return el("article", {}, el("div", { className: "ram" }, spelbild(s, s.alt[sprak])),
      el("div", { className: "text" }, el("h3", { textContent: s.namn }, ...arton(s)), el("p", { textContent: s.text[sprak] }), punkter(s), lank));
  };

  const remsor = (lista) => lista.map((s) => el("a", { href: `${bas}${s.id}/`, className: "r-" + s.id }, spelbild(s, ""), el("span", { textContent: s.namn })));

  const ritaStart = (t) => {
    document.title = STUDIO;
    $("meta[name=description]").content = t.beskrivning;
    $("#namn").textContent = STUDIO;
    $("#ingress").textContent = t.ingress;
    $("#remsor").replaceChildren(...remsor(spel));
    for (const g of ["spela", "ladda"]) {
      const lista = spel.filter((s) => s.grupp === g);
      const ruta = $("#grupp-" + g);
      ruta.hidden = !lista.length;
      ruta.querySelector("h2").textContent = t[g];
      ruta.querySelector(".kort").replaceChildren(...lista.map(kort));
    }
  };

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
    $("#namn").replaceChildren(s.namn, ...arton(s));
    $("#ingress").textContent = s.text[sprak];
    $("#start").replaceChildren(s.lank
      ? el("a", { className: "knapp", href: s.lank, textContent: s.grupp === "spela" ? t.knappSpela : t.knappLadda })
      : el("span", { className: "knapp av", textContent: t.knappSen }), punkter(s),
      ...(s.varning ? [el("p", { className: "liten", textContent: s.varning[sprak] })] : []));

    const visa = !s.arton || vuxen;
    const ruta = $("#filmer");
    ruta.className = s.filmer.some((f) => f.staende) ? "staende" : "";
    $("#galleri").hidden = !visa;
    if (visa) {
      ruta.replaceChildren(...s.filmer.map(film));
      $("#galleri h2").textContent = t.bilder;
      $("#bilder").replaceChildren(...s.bilder.map(([fil, text]) => el("figure", {},
        el("a", { href: vag(fil) }, el("img", { src: vag(fil), alt: text[sprak], width: 1280, height: 720, loading: "lazy" })), el("figcaption", { textContent: text[sprak] }))));
    } else {
      const knapp = el("button", { type: "button", className: "knapp", textContent: t.svar });
      knapp.onclick = () => { vuxen = true; minns(() => sessionStorage, "arton", "ja"); rita(); $("#filmer video").focus(); };
      ruta.replaceChildren(el("div", { className: "fraga" }, spelbild(s, ""), el("p", { textContent: t.fraga }), knapp));
    }

    $("#om").replaceChildren(...s.om[sprak].map(([rubrik, text]) => el("div", {}, el("h2", { textContent: rubrik }), el("p", { textContent: text }))));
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
  rita();
}
