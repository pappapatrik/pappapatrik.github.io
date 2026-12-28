"use strict";
// ---- Texterna på den här sidan. Ingressen, länkarna och bilderna ligger i PROGRAM i ../innehall.js. ----
const RYMD = {
  sv: { ai: ["AI:n får ordet", "Skrivet av AI:n, inte av Patrik och Walter"], ladda: "Ladda ner gratis", stada: "Städa skrivbordet", angra: "Ångra",
    stokigt: "{n} saker på skrivbordet. Under dem finns en bakgrundsbild.", rent: "Tomt på skrivbordet. Allt ligger i dina mappar, och det går att ångra.", mappar: ["Bilder", "Dokument", "Videor", "Musik"],
    slang: ["Skulle du slänga den?", "Det svåra med att städa är att veta vad som går att ta bort. Prova med fem filer och se vad Rymd säger om dem."],
    val: ["Släng", "Behåll"], nasta: "Nästa fil", om: "Börja om",
    fall: [
      ["video", "Film från semestern (1).mp4", "2,8 GB i Hämtade filer", "safe", "Säkert", "Exakt samma film ligger redan i mappen Videor. Den kopian behålls."],
      ["exe", "vlc-3.0.21-setup.exe", "45 MB i Hämtade filer", "troligt", "Troligt", "VLC är redan installerat, så installationsfilen behövs troligen inte längre."],
      ["video", "Familjefilmer 2019.mkv", "14,5 GB i Videor", "granska", "Granska", "Den är stor, men det gör den inte onödig. Rymd visar den och låter dig bestämma."],
      ["cache", "Webbcache från Chrome", "1,4 GB i en dold mapp", "safe", "Säkert", "Den byggs upp igen när du surfar."],
      ["sys", "hiberfil.sys", "12 GB direkt på C:", "aldrig", "Föreslås aldrig", "Den tillhör Windows. Rymd låter den vara, hur stor den än är."]],
    plan: ["Du får en plan att gå igenom", "Rymd letar efter dubbletter, gamla installationsfiler, cache och zip-filer som redan är uppackade. Öppna ett kort så ser du vilka filer det gäller och varför. Bara det som är säkert är ikryssat från början."],
    trygg: ["Inget försvinner bakom ryggen på dig", [["Du bestämmer", "Ingenting flyttas eller tas bort förrän du har godkänt det."], ["Det går att ångra", "Borttagna filer hamnar i papperskorgen. Under Historik kan du lägga tillbaka allt som har sorterats."], ["Systemet är fredat", "Systemfiler, andra användares filer och sådant som bara ligger i molnet föreslås aldrig."]]],
    skillnad: [["Bara på Windows: en egen docka", "Apphyllan är en rad med dina program längst ner på skärmen. Den kan samla spel och mappar i grupper och till och med ersätta aktivitetsfältet. Den är avstängd tills du slår på den."],
      ["Bara på Mac: avinstallera ordentligt", "När du tar bort ett program tar Rymd även med filerna som det har lämnat i Bibliotek."]],
    hamta: "Ladda ner Rymd",
    paket: [["Windows", "Ladda ner för Windows", "Windows 10 eller 11, 64 bitar. 56 MB.", ["Högerklicka på zip-filen och välj Extrahera alla.", "Dubbelklicka på Rymd.exe. Inget behöver installeras.", "Säger Windows att datorn skyddades: klicka på Mer information och sedan Kör ändå."]],
      ["Mac", "Ladda ner för Mac", "macOS 14 eller senare. 48 MB.", ["Packa upp zip-filen och flytta Rymd till mappen Program.", "Dubbelklicka på Rymd. Första gången säger Macen troligen nej.", "Öppna Systeminställningar, Integritet och säkerhet, och klicka på Öppna ändå. På macOS 14 högerklickar du på Rymd och väljer Öppna.", "Svara ja om Macen frågar om Rosetta eller om lov att läsa dina mappar."]]],
    behov: "Bra att veta", lista: ["Gratis. Inget konto, och ingenting skickas från din dator.", "Programmet är på svenska.", "Mac-versionen är ny och har ännu inte provats på en riktig Mac. Börja gärna med något litet.", "Töms papperskorgen är filerna borta på riktigt.", "Filerna är inte signerade hos Microsoft eller Apple. Därför varnar datorn.", "Har du något viktigt på datorn ska det finnas en säkerhetskopia, med eller utan Rymd."],
    bilder: "Bilder ur programmet", pahitt: "Datorn på bilderna är påhittad, och det är filerna också.", spel: "Mer från oss" },
  en: { ai: ["A word from the AI", "Written by the AI, not by Patrik and Walter"], ladda: "Download for free", stada: "Tidy the desktop", angra: "Undo",
    stokigt: "{n} things on the desktop. There is a wallpaper under them.", rent: "The desktop is empty. Everything is in your folders, and you can undo it.", mappar: ["Pictures", "Documents", "Videos", "Music"],
    slang: ["Would you throw it away?", "The hard part of tidying up is knowing what can go. Try five files and see what Rymd says about them."],
    val: ["Throw away", "Keep"], nasta: "Next file", om: "Start again",
    fall: [
      ["video", "Holiday film (1).mp4", "2.8 GB in Downloads", "safe", "Safe", "The very same film is already in your Videos folder. That copy is kept."],
      ["exe", "vlc-3.0.21-setup.exe", "45 MB in Downloads", "troligt", "Likely", "VLC is already installed, so the installer is probably no longer needed."],
      ["video", "Family films 2019.mkv", "14.5 GB in Videos", "granska", "Review", "It is big, but that does not make it unnecessary. Rymd shows it and lets you decide."],
      ["cache", "Chrome web cache", "1.4 GB in a hidden folder", "safe", "Safe", "It builds up again as you browse."],
      ["sys", "hiberfil.sys", "12 GB directly on C:", "aldrig", "Never suggested", "It belongs to Windows. Rymd leaves it alone, however big it is."]],
    plan: ["You get a plan to go through", "Rymd looks for duplicates, old installers, caches and zip files that are already unpacked. Open a card to see which files it is about and why. Only what is safe is ticked from the start."],
    trygg: ["Nothing disappears behind your back", [["You decide", "Nothing is moved or removed until you have approved it."], ["You can undo it", "Removed files go to the recycle bin. Under History you can put back everything that has been sorted."], ["The system is off limits", "System files, other users’ files and things that only exist in the cloud are never suggested."]]],
    skillnad: [["Only on Windows: a dock of its own", "The app shelf is a row of your programs at the bottom of the screen. It can gather games and folders in groups and even replace the taskbar. It is off until you turn it on."],
      ["Only on Mac: proper uninstalling", "When you remove a program, Rymd also takes the files it has left behind in Library."]],
    hamta: "Download Rymd",
    paket: [["Windows", "Download for Windows", "Windows 10 or 11, 64-bit. 56 MB.", ["Right-click the zip file and choose Extract All.", "Double-click Rymd.exe. There is nothing to install.", "If Windows says it protected your PC: click More info and then Run anyway."]],
      ["Mac", "Download for Mac", "macOS 14 or later. 48 MB.", ["Unpack the zip file and move Rymd to your Applications folder.", "Double-click Rymd. The first time your Mac will probably say no.", "Open System Settings, Privacy & Security, and click Open Anyway. On macOS 14, right-click Rymd and choose Open.", "Say yes if your Mac asks about Rosetta or for permission to read your folders."]]],
    behov: "Good to know", lista: ["Free. No account, and nothing is sent from your computer.", "The program is in Swedish only.", "The Mac version is new and has not been tried on a real Mac yet. Start with something small.", "Once the recycle bin is emptied, the files are gone for good.", "The files are not signed with Microsoft or Apple. That is why your computer warns you.", "Anything important on your computer should have a backup, with or without Rymd."],
    bilder: "Pictures from the program", pahitt: "The computer in the pictures is made up, and so are the files.", spel: "More from us" }
};

{
  const $ = (s) => document.querySelector(s), P = PROGRAM.find((p) => p.id === "rymd");
  const el = (tag, eg = {}, ...barn) => { const e = Object.assign(document.createElement(tag), eg); e.append(...barn); return e; };
  const minns = (namn, v) => { try { if (v) localStorage.setItem(namn, v); return localStorage.getItem(namn); } catch { return v || null; } };
  let sprak = minns("sprak") || (/^(sv|nb|nn|no|da)/i.test(navigator.language) ? "sv" : "en");
  if (!TEXT[sprak]) sprak = "sv";
  let alla = false;
  const F = () => RYMD[sprak], bild = (f) => "../" + f;

  // ---- Våra egna texter (texter.js), samma regler som på de andra sidorna ----
  const texter = (d) => ((window.TEXTER || {}).rymd || {})[d] || [];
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

  // ---- Filerna. Allt ritas här, i samma ljus uppifrån vänster. ----
  const blad = (farg, inre) => `<path d="M14 5h26l12 12v42H14z" fill="#fff"/><path d="M40 5l12 12H40z" fill="#c9cde8"/><path d="M14 53h38v6H14z" fill="${farg}"/>${inre}`;
  const rader = '<path d="M21 24h24M21 31h24M21 38h16" stroke="#b4b9da" stroke-width="3"/>';
  const HIMLAR = [["#5f7fe0", "#ffcf9f", "#27336f"], ["#8fd0ea", "#f4f7e6", "#2f7a62"], ["#2b2f6e", "#d97a8f", "#171a45"], ["#f2a692", "#ffe2b8", "#7a4668"]];
  const TYP = {
    foto: (i) => { const [a, b, c] = HIMLAR[i % 4]; return `<path d="M5 12h56v42H5z" fill="#fff"/><path d="M8 15h50v36H8z" fill="${a}"/><path d="M8 31h50v20H8z" fill="${b}"/><circle cx="${20 + i % 5 * 6}" cy="27" r="5" fill="#fff6dc"/><path d="M8 51V41l13-9 10 8 12-12 15 13v10z" fill="${c}"/>`; },
    pdf: () => blad("#e2574c", rader), doc: () => blad("#4a74e8", rader), ark: () => blad("#2fa572", '<path d="M21 23h24v20H21zM21 30h24M21 36h24M31 23v20" stroke="#9ed3b9" stroke-width="2.4" fill="none"/>'),
    video: () => '<path d="M5 11h56v44H5z" fill="#23264f"/><path d="M5 11h56v7H5zM5 48h56v7H5z" fill="#3b3f78"/><path d="M10 13h5v3h-5zM22 13h5v3h-5zM34 13h5v3h-5zM46 13h5v3h-5zM10 50h5v3h-5zM22 50h5v3h-5zM34 50h5v3h-5zM46 50h5v3h-5z" fill="#fff"/><path d="M27 24l16 9-16 9z" fill="#ffcfae"/>',
    ljud: () => blad("#a864d8", '<path d="M29 42V24l14-3v17" stroke="#a864d8" stroke-width="3.4" fill="none"/><circle cx="26" cy="42" r="4.4" fill="#a864d8"/><circle cx="40" cy="38" r="4.4" fill="#a864d8"/>'),
    zip: () => '<path d="M8 14h20l5 6h25v36H8z" fill="#f2bb4d"/><path d="M8 24h50v32H8z" fill="#ffd57c"/><path d="M36 20h5v5h-5zM41 25h5v5h-5zM36 30h5v5h-5zM41 35h5v5h-5zM36 40h10v11H36z" fill="#7b5a17"/>',
    exe: () => '<path d="M6 11h54v44H6z" fill="#fff"/><path d="M6 11h54v10H6z" fill="#3d4fd0"/><path d="M33 26v15M26 35l7 7 7-7M22 48h22" stroke="#3d4fd0" stroke-width="4" fill="none"/>',
    cache: () => '<circle cx="33" cy="33" r="25" fill="#fff"/><path d="M33 8a25 25 0 0 1 25 25H33z" fill="#a99cf5"/><path d="M33 20v14l9 6" stroke="#23264f" stroke-width="4" fill="none"/>',
    sys: () => '<path d="M33 5l24 8v18c0 15-10 25-24 30C19 56 9 46 9 31V13z" fill="#a99cf5"/><path d="M33 5v56C19 56 9 46 9 31V13z" fill="#c9c0ff"/><path d="M23 33l8 8 14-16" stroke="#141743" stroke-width="5" fill="none"/>'
  };
  const rit = (typ, i = 0) => { const s = document.createElementNS("http://www.w3.org/2000/svg", "svg"); s.setAttribute("viewBox", "0 0 66 66"); s.setAttribute("aria-hidden", "true"); s.innerHTML = TYP[typ](i); return s; };

  // [typ, svenska, engelska, mapp]. 40 stycken, blandade.
  const FILER = [
    ["pdf", "Faktura el.pdf", "Power bill.pdf", 1], ["foto", "IMG_2047.jpg", 0, 0], ["foto", "IMG_2054.jpg", 0, 0], ["doc", "Tal till bröllopet.docx", "Wedding speech.docx", 1], ["video", "Midsommar.mp4", "Midsummer.mp4", 2], ["foto", "Skärmbild 14.png", "Screenshot 14.png", 0], ["ljud", "Demo gitarr.wav", "Guitar demo.wav", 3], ["pdf", "Kvitto kylskåp.pdf", "Fridge receipt.pdf", 1],
    ["foto", "IMG_2061.jpg", 0, 0], ["ark", "Budget 2026.xlsx", 0, 1], ["foto", "IMG_2061 (1).jpg", 0, 0], ["foto", "Hunden.jpg", "The dog.jpg", 0], ["zip", "Handlingar.zip", "Papers.zip", 1], ["video", "Skidresan.mp4", "Ski trip.mp4", 2], ["foto", "IMG_2075.jpg", 0, 0], ["doc", "Inköpslista.docx", "Shopping.docx", 1],
    ["ljud", "Inspelning 3.m4a", "Recording 3.m4a", 3], ["foto", "Skärmbild 15.png", "Screenshot 15.png", 0], ["pdf", "Manual diskmaskin.pdf", "Dishwasher.pdf", 1], ["foto", "IMG_2082.jpg", 0, 0], ["foto", "Mormor 80.jpg", "Grandma 80.jpg", 0], ["doc", "Namnlös.docx", "Untitled.docx", 1], ["video", "Hunden badar.mov", "Dog swims.mov", 2], ["foto", "IMG_2096.jpg", 0, 0],
    ["ark", "Tippningen.xlsx", "Pools.xlsx", 1], ["foto", "Ny bild (4).png", "New (4).png", 0], ["ljud", "Fågelsång.mp3", "Birdsong.mp3", 3], ["foto", "IMG_2103.jpg", 0, 0], ["pdf", "Offert altan.pdf", "Decking quote.pdf", 1], ["video", "Film(2).mp4", 0, 2], ["foto", "Skärmbild 16.png", "Screenshot 16.png", 0], ["doc", "Namnlös 2.docx", "Untitled 2.docx", 1],
    ["foto", "IMG_2110.jpg", 0, 0], ["ljud", "Ringsignal.mp3", "Ringtone.mp3", 3], ["pdf", "Karta.pdf", "Map.pdf", 1], ["foto", "Båten.jpg", "The boat.jpg", 0], ["video", "Test.mp4", 0, 2], ["foto", "IMG_2117.jpg", 0, 0], ["doc", "Läs detta.docx", "Read this.docx", 1], ["ljud", "Låt.mp3", "Song.mp3", 3]
  ];
  let fro = 7; const slump = () => (fro = fro * 16807 % 2147483647) / 2147483647;
  $("#stjarnor").innerHTML = Array.from({ length: 60 }, () => `<circle cx="${slump() * 1600 | 0}" cy="${slump() * 420 | 0}" r="${(0.8 + slump() * 1.6).toFixed(1)}" opacity="${(0.4 + slump() * 0.6).toFixed(2)}"/>`).join("");
  const filer = FILER.map(([typ, sv, en, mapp], i) => {
    const e = el("div", { className: "f" }, rit(typ, i), el("b")); e.namn = { sv, en: en || sv }; e.mapp = mapp;
    e.style.left = 7 + (i % 8) * 12.3 + (slump() - 0.5) * 7 + "%"; e.style.top = 11 + (i >> 3) * 18.6 + (slump() - 0.5) * 9 + "%"; e.style.zIndex = slump() * 40 | 0;
    $("#filer").append(e); return e;
  });
  const mappar = [0, 1, 2, 3].map((i) => { const m = el("div", { className: "m" }); m.innerHTML = '<svg viewBox="0 0 88 74"><path d="M6 12h28l7 9h41v46H6z" fill="#e79c7c"/><path d="M6 28h76v39H6z" fill="#ffcfae"/><path d="M6 28h76v4H6z" fill="#ffe9d6"/></svg>'; m.append(el("b")); $("#mappar").append(m); return m; });
  let rent = false;
  const sikta = () => { // vart varje fil ska flyga
    const mal = mappar.map((m) => m.offsetLeft + m.offsetWidth / 2), y = $("#mappar").offsetTop + 40;
    filer.forEach((f, i) => { f.style.setProperty("--x", mal[f.mapp] - f.offsetLeft - f.offsetWidth / 2 + "px"); f.style.setProperty("--y", y - f.offsetTop - f.offsetHeight / 2 + "px"); f.style.setProperty("--d", i * 0.022 + "s"); });
  };
  const visaLage = () => { $("#start").classList.toggle("rent", rent); $("#stada").textContent = rent ? F().angra : F().stada; $("#lage").textContent = (rent ? F().rent : F().stokigt).replace("{n}", filer.length); };
  $("#stada").onclick = () => { sikta(); rent = !rent; visaLage(); };

  // ---- Skulle du slänga den? ----
  let nr = 0, svarat = false;
  const ritaFall = () => {
    const [typ, namn, var_, klass, dom, skal] = F().fall[nr], sist = nr === F().fall.length - 1;
    $("#fil").replaceChildren(rit(typ), el("h3", { textContent: namn }), el("p", { textContent: var_ }));
    $("#val").hidden = svarat;
    $("#val").replaceChildren(...F().val.map((t, i) => el("button", { type: "button", className: "knapp" + (i ? " tyst" : ""), textContent: t, onclick: () => { svarat = true; ritaFall(); $("#domen button").focus({ preventScroll: true }); } })));
    $("#domen").replaceChildren(...(svarat ? [el("b", { className: klass, textContent: dom }), el("p", { textContent: skal }),
      el("button", { type: "button", className: "knapp tyst", textContent: sist ? F().om : F().nasta, onclick: () => { nr = sist ? 0 : nr + 1; svarat = false; ritaFall(); $("#val button").focus({ preventScroll: true }); } })] : []));
  };

  // ---- Allt som har med språk att göra ----
  const par = (id, [r, x]) => { $(`#${id} .text h2`).textContent = r; $(`#${id} .text p`).textContent = x; };
  const rita = () => {
    const t = TEXT[sprak], d = F();
    document.documentElement.lang = sprak; document.title = `${P.namn} – ${STUDIO}`; $("meta[name=description]").content = P.text[sprak];
    $("#hem").textContent = STUDIO; $("#hem").title = t.start; $("#sprak").textContent = t.sprak; $("#sprak").lang = t.sprakKod;
    $("#ingress").textContent = P.text[sprak]; $(".fonster a").textContent = d.ladda;
    filer.forEach((f) => f.lastChild.textContent = f.namn[sprak]);
    mappar.forEach((m, i) => m.lastChild.textContent = `${d.mappar[i]} ${filer.filter((f) => f.mapp === i).length}`); visaLage();
    par("slang", d.slang); ritaFall(); par("plan", d.plan); $("#plan img").alt = P.bilder[0][1][sprak];
    $("#trygg h2").textContent = d.trygg[0]; $("#trygg>div").replaceChildren(...d.trygg[1].map(([r, x]) => el("div", {}, el("h3", { textContent: r }), el("p", { textContent: x }))));
    $("#skillnad>div").replaceChildren(...d.skillnad.map(([r, x]) => el("article", {}, el("h2", { textContent: r }), el("p", { textContent: x }))));
    $("#ladda>h2").textContent = d.hamta;
    const paket = d.paket.map(([namn, knappen, krav, stegen], i) => el("article", {}, el("h3", { textContent: namn }), el("p", { textContent: krav }), el("a", { className: "knapp", href: P.filer[i], download: "", textContent: knappen }), el("ol", {}, ...stegen.map((s) => el("li", { textContent: s })))));
    $("#paket").replaceChildren(...(/Mac/.test(navigator.platform || "") ? paket.reverse() : paket));
    $("#behov h3").textContent = d.behov; $("#behov ul").replaceChildren(...d.lista.map((x) => el("li", { textContent: x })));
    visaDel("tankar", t.tankar, texter("tankar")); visaDel("ai", d.ai[0], texter("ai")); $("#ai .vem").textContent = d.ai[1];
    const dagar = [...texter("dagbok")].sort((a, b) => b.datum.localeCompare(a.datum)); visaDel("dagbok", t.dagbok, dagar.slice(0, alla ? undefined : 6)); $("#aldre").hidden = alla || dagar.length <= 6; $("#aldre").textContent = t.aldre;
    $("#galleri h2").textContent = d.bilder; $("#galleri>p").textContent = d.pahitt;
    $("#galleri>div").replaceChildren(...P.bilder.slice(1).map(([b, x]) => el("figure", {}, el("a", { href: bild(b) }, el("img", { src: bild(b), alt: x[sprak], width: 1820, height: 1176, loading: "lazy" })), el("figcaption", { textContent: x[sprak] }))));
    $("#fler h2").textContent = d.spel; $("#fler nav").replaceChildren(...[...PROGRAM.filter((p) => p !== P), ...SPEL].filter((s) => s.visa).map((s) => el("a", { href: `../${s.id}/` }, el("img", { src: bild(s.bild), alt: "", loading: "lazy" }), el("span", { textContent: s.namn }))));
    $("#slut").textContent = `© ${new Date().getFullYear()} ${STUDIO}`;
  };
  $("#sprak").onclick = () => { sprak = TEXT[sprak].sprakKod; minns("sprak", sprak); rita(); };
  $("#aldre").onclick = () => { alla = true; rita(); };
  addEventListener("texter", rita); // skrivsidan säger till när något har sparats
  let klocka; addEventListener("resize", () => { clearTimeout(klocka); klocka = setTimeout(sikta, 120); });
  rita(); sikta();
  const hopp = location.hash.length > 1 && document.getElementById(location.hash.slice(1)); if (hopp) hopp.scrollIntoView({ behavior: "instant" });
}
