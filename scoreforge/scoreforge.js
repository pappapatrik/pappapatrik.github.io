"use strict";
// ---- Texterna på den här sidan. Ingressen, länkarna och bilderna ligger i PROGRAM i ../innehall.js. ----
// Visa aldrig våra egna låtar här: inga låtnamn, noter, ljud eller skärmbilder där de syns.
const SF = {
  sv: { ai: ["AI:n får ordet", "Skrivet av AI:n, inte av Patrik och Walter"], ladda: "Ladda ner gratis",
    gor: "Tryck på {toner}. Brickorna väntar på dig.", igen: "Ett till. Tryck på {toner}.", och: " och ", ratt: "Det där var {a}.", slut: "Fyra ackord. De räcker till väldigt många låtar.", slinga: "Hör dem i en slinga", stopp: "Stoppa", om: "En gång till",
    gehor: ["Vart vill låten?", "Först hörs C. Det är hemma. Sedan kommer ett ackord till. Lyfter det, som en dörr som öppnas? Eller spänner det och vill hem igen?"], lyssna: "Lyssna", svar: [["F", "Det lyfter"], ["G", "Det vill hem"]], domen: { ja: "Ja, det var {a}.", nej: "Nej, det var {a}. Lyssna en gång till.", rad: "{n} rätt i rad." },
    gitarr: ["Två fingrar räcker", "På gitarr börjar du med E-moll. Två fingrar på halsen och sex strängar att slå på. Dra över strängarna, uppifrån och ner."], strangar: "Den tjockaste strängen ligger överst, närmast dig, precis som när du håller gitarren.", slaan: "Slå an", bildtext: "Grepp för {a}",
    spela: ["Sedan spelar du med", "Välj en låt eller skriv in ackorden till en du vill kunna. Datorn spelar bandet och du spelar ditt instrument. Pianot hörs genom en USB-kabel och gitarren genom mikrofonen. Med ”Vänta på mig” stannar låten tills du har tagit rätt."],
    mobil: ["Mobilen blir notställ", "Ställ mobilen eller iPaden på pianot. Brickorna faller mot rätt tangent, med tonens namn och vilket finger du kan ta."],
    hamta: "Ladda ner ScoreForge", latar: "Inga låtar följer med. Det finns fem övningslåtar i programmet, och du kan skriva in ackorden till låtar du redan tycker om.",
    paket: [["Windows", "Ladda ner för Windows", "Windows 10 eller 11", ["Högerklicka på zip-filen och välj Extrahera alla.", "Dubbelklicka på Installera ScoreForge.bat.", "Säger Windows att datorn skyddades: klicka på Mer information och sedan Kör ändå.", "Efter några minuter startar programmet. Sedan finns det på skrivbordet."]],
      ["Mac", "Ladda ner för Mac", "macOS 11 eller nyare", ["Packa upp zip-filen om datorn inte redan har gjort det.", "Dubbelklicka på Installera ScoreForge.command.", "Säger datorn att filen inte kan kontrolleras: öppna Systeminställningar, Integritet och säkerhet och klicka på Öppna ändå.", "Efter några minuter startar programmet. Sedan finns det bland dina andra program."]]],
    behov: "Bra att veta", lista: ["Gratis. Inget konto, och allt sparas på din egen dator.", "Programmet är på svenska.", "Du behöver Chrome eller Edge. På Mac behövs Chrome.", "Installationen hämtar Python och några paket från internet, ungefär 200 MB.", "Filerna är inte signerade hos Microsoft eller Apple. Därför frågar datorn en extra gång.", "Du kan börja utan piano och klicka på tangenterna på skärmen.", "ScoreForge är ett hobbyprojekt och byggs fortfarande."],
    bilder: "Bilder ur programmet", spel: "Våra spel" },
  en: { ai: ["A word from the AI", "Written by the AI, not by Patrik and Walter"], ladda: "Download for free",
    gor: "Press {toner}. The tiles will wait for you.", igen: "One more. Press {toner}.", och: " and ", ratt: "That was {a}.", slut: "Four chords. They are enough for a great many songs.", slinga: "Hear them in a loop", stopp: "Stop", om: "Once more",
    gehor: ["Where does the song want to go?", "First you hear C. That is home. Then comes one more chord. Does it lift, like a door opening? Or is it tense, wanting to go home again?"], lyssna: "Listen", svar: [["F", "It lifts"], ["G", "It wants home"]], domen: { ja: "Yes, that was {a}.", nej: "No, that was {a}. Listen once more.", rad: "{n} right in a row." },
    gitarr: ["Two fingers will do", "On guitar you start with E minor. Two fingers on the neck and six strings to strum. Drag across the strings, from top to bottom."], strangar: "The thickest string is at the top, closest to you, just as when you hold the guitar.", slaan: "Strum", bildtext: "Chord shape for {a}",
    spela: ["Then you play along", "Pick a song or type in the chords to one you want to learn. The computer plays the band and you play your instrument. It hears the piano through a USB cable and the guitar through the microphone. With “Wait for me” on, the song stops until you get it right."],
    mobil: ["Your phone becomes the music stand", "Put your phone or iPad on the piano. The tiles fall towards the right key, with the name of the note and which finger to use."],
    hamta: "Download ScoreForge", latar: "No songs are included. There are five practice songs in the program, and you can type in the chords to songs you already like.",
    paket: [["Windows", "Download for Windows", "Windows 10 or 11", ["Right-click the zip file and choose Extract All.", "Double-click Installera ScoreForge.bat.", "If Windows says it protected your PC: click More info and then Run anyway.", "The program starts after a few minutes. After that you will find it on the desktop."]],
      ["Mac", "Download for Mac", "macOS 11 or later", ["Unpack the zip file if your Mac has not already done so.", "Double-click Installera ScoreForge.command.", "If your Mac says the file cannot be checked: open System Settings, Privacy & Security and click Open Anyway.", "The program starts after a few minutes. After that you will find it among your other apps."]]],
    behov: "Good to know", lista: ["Free. No account, and everything is saved on your own computer.", "The program is in Swedish only.", "You need Chrome or Edge. On a Mac you need Chrome.", "The installer fetches Python and a few packages from the internet, about 200 MB.", "The files are not signed with Microsoft or Apple. That is why your computer asks an extra time.", "You can start without a piano and click the keys on the screen.", "ScoreForge is a hobby project and still being built."],
    bilder: "Pictures from the program", spel: "Our games" }
};

{
  const $ = (s) => document.querySelector(s), P = PROGRAM.find((p) => p.id === "scoreforge");
  const el = (tag, eg = {}, ...barn) => { const e = Object.assign(document.createElement(tag), eg); e.append(...barn); return e; };
  const minns = (namn, v) => { try { if (v) localStorage.setItem(namn, v); return localStorage.getItem(namn); } catch { return v || null; } };
  const stilla = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let sprak = minns("sprak") || (/^(sv|nb|nn|no|da)/i.test(navigator.language) ? "sv" : "en");
  if (!TEXT[sprak]) sprak = "sv";
  let alla = false;
  const F = () => SF[sprak], bild = (f) => "../" + f;

  // ---- Våra egna texter (texter.js), samma regler som på de andra sidorna ----
  const texter = (d) => ((window.TEXTER || {}).scoreforge || {})[d] || [];
  const ord = (x, f) => (sprak === "en" && x.en && x.en[f]) || x[f] || "";
  const datum = (d) => new Intl.DateTimeFormat(sprak === "sv" ? "sv-SE" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(new Date(d + "T12:00"));
  const artikel = (x) => el("article", { lang: sprak !== "sv" && !(x.en && x.en.text) ? "sv" : sprak },
    ...(x.utkast ? [el("span", { className: "utkast", textContent: "Utkast, syns bara på din dator" })] : []),
    ...(x.datum ? [el("time", { dateTime: x.datum, textContent: datum(x.datum) })] : []),
    el("h3", { textContent: ord(x, "rubrik") }),
    ...ord(x, "text").split(/\n\s*\n/).map((r) => r.trim()).filter(Boolean).map((r) => el("p", { textContent: r })),
    ...(x.av ? [el("p", { className: "av", textContent: ord(x, "av") })] : []),
    ...(x.bild ? [el("figure", {}, el("img", { src: bild(x.bild), alt: "", loading: "lazy" }), el("figcaption", { textContent: ord(x, "bildtext") }))] : []));
  const visaDel = (id, rubrik, lista) => { $("#" + id).hidden = !lista.length; $(`#${id} h2`).textContent = rubrik; $(`#${id} .lista`).replaceChildren(...lista.map(artikel)); };

  // ---- Klaviaturen: två oktaver och en ters, från C3. På små skärmar visas bara den övre delen. ----
  const TONER = ["C", "C♯", "D", "D♯", "E", "F", "F♯", "G", "G♯", "A", "A♯", "B"], C3 = 48, ANTAL = 29;
  const ACKORD = [["C", [60, 64, 67]], ["G", [67, 71, 74]], ["Am", [69, 72, 76]], ["F", [65, 69, 72]]];
  const tangenter = new Map(); let steg = 0, lage = "vantar", nere = new Set(), vantan = 0, slinga = 0;
  { let vita = 0;
    for (let m = C3; m < C3 + ANTAL; m++) {
      const namn = TONER[m % 12], svart = namn.length > 1, e = el("button", { type: "button", className: "tangent " + (svart ? "svart" : "vit") + (m < 60 ? " lag" : "") });
      e.setAttribute("aria-label", namn + (Math.floor(m / 12) - 1)); if (m === 48 || m === 60 || m === 72) e.append(el("span", { textContent: namn }));
      if (svart) { e.style.setProperty("--x", vita); e.style.setProperty("--xs", vita - 7); } else vita++;
      e.onpointerdown = (h) => { h.preventDefault(); e.setPointerCapture?.(h.pointerId); e.releasePointerCapture?.(h.pointerId); tryck(m); };
      e.onclick = (h) => { if (!h.detail) tryck(m); }; // tangentbordet: Enter och mellanslag
      tangenter.set(m, e); $("#klaviatur").append(e);
    } }
  const lys = (m, ms = 260) => { const e = tangenter.get(m); e.classList.add("nere"); clearTimeout(e.t); if (ms) e.t = setTimeout(() => { if (!nere.has(m)) e.classList.remove("nere"); }, ms); };
  const plats = (m) => { const k = tangenter.get(m).getBoundingClientRect(), b = $("#banor").getBoundingClientRect(); return k.left + k.width / 2 - b.left; };
  const brickor = (toner, snabb) => toner.map((m, i) => {
    const b = el("div", { className: "bricka" + (snabb ? " snabb" : "") }, el("b", { textContent: TONER[m % 12] }), el("i", { textContent: [1, 3, 5][i] }));
    b.m = m; b.style.left = plats(m) + "px"; b.style.setProperty("--d", i * 0.12 + "s"); $("#banor").append(b); return b;
  });
  const bricka = (m) => [...$("#banor").children].find((b) => b.m === m && !b.classList.contains("tagen"));
  const ta = (b) => { if (!b) return; b.classList.add("tagen"); setTimeout(() => b.remove(), 450); };
  const rad = (toner) => toner.map((m) => TONER[m % 12]).join(", ").replace(/, (?=[^,]*$)/, F().och);
  const sag = () => {
    const [a, toner] = ACKORD[Math.min(steg, 3)];
    $("#gor").textContent = lage === "slut" ? F().slut : lage === "ratt" ? F().ratt.replace("{a}", a) : (steg ? F().igen : F().gor).replace("{toner}", rad(toner));
    $("#tagna").replaceChildren(...ACKORD.map(([n], i) => el("li", { className: i < steg || lage !== "vantar" && i === steg ? "klar" : "", textContent: i < steg || lage !== "vantar" && i === steg ? n : "" })));
    $("#start").classList.toggle("spelar", !!slinga); $("#slutet").hidden = lage !== "slut"; $("#slinga").textContent = slinga ? F().stopp : F().slinga; $("#om").textContent = F().om;
  };
  const marka = () => tangenter.forEach((e, m) => { e.classList.toggle("ska", lage === "vantar" && ACKORD[steg][1].includes(m)); if (!nere.has(m)) e.classList.remove("nere"); });
  const nasta = (n) => { steg = n; lage = "vantar"; nere.clear(); $("#banor").replaceChildren(); $("#ackord").className = ""; brickor(ACKORD[steg][1]); marka(); sag(); };
  const visaNamn = (a) => { const e = $("#ackord"); e.textContent = a; e.className = ""; void e.offsetWidth; e.className = "syns"; };
  const tryck = (m) => {
    Ljud.piano(m); lys(m); $("#start").classList.add("rord");
    if (lage !== "vantar") return;
    const [a, toner] = ACKORD[steg]; if (!toner.includes(m) || nere.has(m)) return;
    nere.add(m); lys(m, 0); ta(bricka(m)); if (toner.some((x) => !nere.has(x))) return;
    lage = "ratt"; toner.forEach((x) => Ljud.piano(x, 0.3)); Ljud.piano(ACKORD[steg][1][0] - (a === "C" || a === "F" ? 12 : 24), 0.3, 0.16); visaNamn(a); marka(); sag();
    clearTimeout(vantan); vantan = setTimeout(() => { if (steg < 3) nasta(steg + 1); else { lage = "slut"; nere.clear(); marka(); sag(); } }, 1900);
  };
  const stoppa = () => { clearTimeout(slinga); slinga = 0; $("#banor").replaceChildren(); nere.clear(); marka(); sag(); };
  $("#slinga").onclick = () => {
    if (slinga) return stoppa();
    let n = 0; const takt = 1900;
    const varv = () => {
      if (n >= 8) return stoppa();
      const [a, toner] = ACKORD[n % 4], nu = brickor(toner, true); n++;
      setTimeout(() => { if (!slinga) return; toner.forEach((m) => { Ljud.piano(m, 0, 0.17); lys(m, takt * 0.8); }); Ljud.piano(toner[0] - (a === "C" || a === "F" ? 12 : 24), 0, 0.16); nu.forEach(ta); visaNamn(a); }, stilla ? 0 : 1000);
      slinga = setTimeout(varv, takt);
    };
    slinga = 1; varv(); sag();
  };
  $("#om").onclick = () => { stoppa(); nasta(0); };
  // Datorns tangentbord, som i programmet: A = C, W = C♯, S = D ...
  addEventListener("keydown", (e) => { const i = "awsedftgyhujkolpö".indexOf(e.key.toLowerCase()); if (i < 0 || e.repeat || e.ctrlKey || e.metaKey || e.altKey || $("#start").getBoundingClientRect().bottom < 80) return; tryck(60 + i); });

  // ---- Gehöret: F eller G efter hemma ----
  let fraga = null, irad = 0, dom = null;
  const HOR = { C: [48, 60, 64, 67], F: [41, 60, 65, 69], G: [43, 59, 62, 67] };
  const spelaFraga = () => { HOR.C.forEach((m) => Ljud.piano(m, 0, 0.17, 1.6)); HOR[fraga].forEach((m) => Ljud.piano(m, 1.35, 0.17, 2.2)); const k = $("#lyssna"); k.classList.remove("hor"); void k.offsetWidth; k.classList.add("hor"); };
  const ritaDom = () => { const k = document.querySelectorAll("#svar button"); k.forEach((b) => { b.disabled = !fraga || !!dom; b.classList.toggle("var", !!dom && b.dataset.a === dom.a); }); $("#domen").textContent = !dom ? "" : F().domen[dom.ja ? "ja" : "nej"].replace("{a}", dom.a) + (dom.ja && irad > 1 ? " " + F().domen.rad.replace("{n}", irad) : ""); };
  $("#lyssna").onclick = () => { if (!fraga || (dom && dom.ja)) fraga = Math.random() < 0.5 ? "F" : "G"; dom = null; spelaFraga(); ritaDom(); };
  const svara = (a) => { const ja = a === fraga; irad = ja ? irad + 1 : 0; dom = { ja, a: fraga }; ritaDom(); $("#lyssna").focus({ preventScroll: true }); };

  // ---- Gitarren ----
  const GREPP = { Em: [0, 2, 2, 0, 0, 0], G: [3, 2, 0, 0, 0, 3], C: [-1, 3, 2, 0, 1, 0], D: [-1, -1, 0, 2, 3, 2] }, LOS = [40, 45, 50, 55, 59, 64];
  let grepp = "Em"; const sving = Array(6).fill(0), duk = $("#strangar"), rita2d = duk.getContext("2d"); let ror = false;
  const strangY = (i) => duk.clientHeight * (0.12 + i * 0.152);
  const ritaStrangar = (t = 0) => {
    const b = duk.clientWidth, h = duk.clientHeight, s = Math.min(2, devicePixelRatio || 1); if (duk.width !== Math.round(b * s) || duk.height !== Math.round(h * s)) { duk.width = Math.round(b * s); duk.height = Math.round(h * s); }
    rita2d.setTransform(s, 0, 0, s, 0, 0); rita2d.clearRect(0, 0, b, h); let kvar = false;
    for (let i = 0; i < 6; i++) {
      const y = strangY(i), a = sving[i], tyst = GREPP[grepp][i] < 0; if (a > 0.15) { kvar = true; sving[i] *= 0.965; } else sving[i] = 0;
      rita2d.beginPath(); for (let x = 0; x <= b; x += 12) rita2d.lineTo(x, y + Math.sin(x / b * Math.PI) * Math.sin(x / b * Math.PI * (3 + i) + t / (9 + i)) * a);
      rita2d.lineWidth = 5.4 - i * 0.75; rita2d.strokeStyle = a > 0.4 ? "#f4b056" : tyst ? "#343a55" : "#a9b0cf"; rita2d.stroke();
    }
    ror = kvar && !stilla; if (ror) requestAnimationFrame(ritaStrangar);
  };
  const knapp = (i, vanta = 0) => { const band = GREPP[grepp][i]; if (band < 0) return; Ljud.strang(LOS[i] + band, vanta); setTimeout(() => { sving[i] = 9 - i * 0.7; if (!ror) { ror = true; requestAnimationFrame(ritaStrangar); } }, vanta * 1000); };
  let forraY = null;
  const dra = (e) => { const y = e.clientY - duk.getBoundingClientRect().top; if (forraY !== null) for (let k = 0; k < 6; k++) { const i = y > forraY ? k : 5 - k, s = strangY(i); if ((forraY < s) !== (y < s)) knapp(i); } forraY = y; };
  duk.addEventListener("pointerdown", (e) => { forraY = null; dra(e); const y = forraY, i = [0, 1, 2, 3, 4, 5].find((k) => Math.abs(strangY(k) - y) < 13); if (i !== undefined) { knapp(i); forraY = strangY(i) + 0.01; } });
  duk.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") dra(e); }); ["pointerup", "pointerleave", "pointercancel"].forEach((n) => duk.addEventListener(n, () => forraY = null));
  const slaan = () => [0, 1, 2, 3, 4, 5].forEach((i) => knapp(i, i * 0.045)); $("#slaan").onclick = slaan;
  const ritaGrepp = () => {
    const g = GREPP[grepp], x = (i) => 20 + i * 24;
    $("#bild").innerHTML = `<svg viewBox="0 0 160 190" role="img" aria-label="${F().bildtext.replace("{a}", grepp)}"><path d="M20 36H140" stroke-width="6"/>${[1, 2, 3, 4].map((n) => `<path d="M20 ${36 + n * 36}H140"/>`).join("")}${g.map((_, i) => `<path d="M${x(i)} 36V180"/>`).join("")}${g.map((b, i) => b > 0 ? `<circle cx="${x(i)}" cy="${18 + b * 36}" r="10"/>` : b ? `<path class="x" d="M${x(i) - 5} 13l10 10m0-10l-10 10"/>` : `<circle class="o" cx="${x(i)}" cy="18" r="5.5"/>`).join("")}</svg>`;
    $("#grepp").replaceChildren(...Object.keys(GREPP).map((n) => { const k = el("button", { type: "button", textContent: n, onclick: () => { grepp = n; ritaGrepp(); ritaStrangar(); slaan(); $("#grepp [aria-pressed=true]").focus({ preventScroll: true }); } }); k.setAttribute("aria-pressed", n === grepp); return k; }));
  };

  // ---- Allt som har med språk att göra ----
  const par = (id, [r, x]) => { $(`#${id} .text h2`).textContent = r; $(`#${id} .text p`).textContent = x; };
  const rita = () => {
    const t = TEXT[sprak], d = F();
    document.documentElement.lang = sprak; document.title = `${P.namn} – ${STUDIO}`; $("meta[name=description]").content = P.text[sprak];
    $("#hem").textContent = STUDIO; $("#hem").title = t.start; $("#sprak").textContent = t.sprak; $("#sprak").lang = t.sprakKod;
    $("#ingress").textContent = P.text[sprak]; $("#start .text .knapp").textContent = d.ladda; sag();
    par("gehor", d.gehor); $("#lyssna span").textContent = d.lyssna;
    $("#svar").replaceChildren(...d.svar.map(([a, x]) => { const k = el("button", { type: "button", onclick: () => svara(a) }, x); k.dataset.a = a; return k; })); ritaDom();
    par("gitarr", d.gitarr); $("#gitarr .liten").textContent = d.strangar; $("#slaan").textContent = d.slaan; ritaGrepp();
    par("spela", d.spela); par("mobil", d.mobil); $("#spela img").alt = P.bilder[0][1][sprak]; $("#mobil img").alt = P.mobil[sprak];
    $("#ladda>h2").textContent = d.hamta; $("#ladda .latar").textContent = d.latar;
    const paket = d.paket.map(([namn, knappen, krav, stegen], i) => el("article", {}, el("h3", { textContent: namn }), el("p", { textContent: krav }), el("a", { className: "knapp", href: P.filer[i], download: "", textContent: knappen }), el("ol", {}, ...stegen.map((s) => el("li", { textContent: s })))));
    $("#paket").replaceChildren(...(/Mac/.test(navigator.platform || "") ? paket.reverse() : paket));
    $("#behov h3").textContent = d.behov; $("#behov ul").replaceChildren(...d.lista.map((x) => el("li", { textContent: x })));
    visaDel("tankar", t.tankar, texter("tankar")); visaDel("ai", d.ai[0], texter("ai")); $("#ai .vem").textContent = d.ai[1];
    const dagar = [...texter("dagbok")].sort((a, b) => b.datum.localeCompare(a.datum)); visaDel("dagbok", t.dagbok, dagar.slice(0, alla ? undefined : 6)); $("#aldre").hidden = alla || dagar.length <= 6; $("#aldre").textContent = t.aldre;
    $("#galleri h2").textContent = d.bilder; $("#galleri>div").replaceChildren(...P.bilder.slice(1).map(([b, x]) => el("figure", {}, el("a", { href: bild(b) }, el("img", { src: bild(b), alt: x[sprak], width: 1600, height: 900, loading: "lazy" })), el("figcaption", { textContent: x[sprak] }))));
    $("#fler h2").textContent = d.spel; $("#fler nav").replaceChildren(...SPEL.filter((s) => s.visa).map((s) => el("a", { href: `../${s.id}/` }, el("img", { src: bild(s.bild), alt: "", loading: "lazy" }), el("span", { textContent: s.namn }))));
    $("#slut").textContent = `© ${new Date().getFullYear()} ${STUDIO}`;
  };
  $("#sprak").onclick = () => { sprak = TEXT[sprak].sprakKod; minns("sprak", sprak); rita(); };
  $("#aldre").onclick = () => { alla = true; rita(); };
  addEventListener("texter", rita); // skrivsidan säger till när något har sparats
  let klocka; addEventListener("resize", () => { clearTimeout(klocka); klocka = setTimeout(() => { [...$("#banor").children].forEach((b) => b.style.left = plats(b.m) + "px"); ritaStrangar(); }, 100); });
  rita(); nasta(0); ritaStrangar();
  const hopp = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (hopp) hopp.scrollIntoView({ behavior: "instant" });
}
