// ALLT som brukar ändras på sidan ligger här.

// Studions namn. Byt här, så byts det överallt på sidan (rubrik, sidfot och webbläsarfliken).
const STUDIO = "Pappa Patrik & Walter Spelar";

// Spelen, i den ordning de visas. Dölj ett spel genom att sätta visa: false.
//   id:     samma namn som spelets mapp (webb/frost, webb/dose ...)
//   grupp:  "spela" (i webbläsaren), "ladda" (till datorn) eller "annat" (sådant som inte är spel, hamnar längst ner)
//   lank:   dit den stora knappen går. Tom lank = knappen är avstängd och visar "På gång"
//   bild:   den stora bilden överst på spelets sida och på startsidan
//   logga:  spelets egen logotyp som bild (annars skrivs namnet ut)
//   mellan: bilder som läggs in i "Så tänkte vi", efter det första stycket där ordet förekommer
//   filmer: en eller flera, "{sprak}" byts mot sv eller en
//   arton:  besökaren får svara på 18-årsfrågan innan film och bilder visas
const SPEL = [
  {
    id: "frostline", visa: true, grupp: "spela", namn: "Frostline",
    bild: "bild/frostline/isen.webp", lank: "https://www.frostlinehockey.com",
    text: {
      sv: "Ta en hockeyklubb från länsserien till SM-guld, mot andra tränare och på fasta matchtider.",
      en: "Take a hockey club from the county league to the national title, against other managers and on fixed match days."
    },
    fakta: {
      sv: ["Spelas i webbläsaren, på dator och mobil", "Svenska, engelska, finska och tyska", "Gratis, utan reklam och köp"],
      en: ["Plays in the browser, on computer and phone", "Swedish, English, Finnish and German", "Free, without ads or purchases"]
    },
    filmer: [{ fil: "film/frostline-{sprak}.mp4", omslag: "bild/frostline/trailer-{sprak}.webp", namn: { sv: "Trailer för Frostline", en: "Frostline trailer" } }],
    om: {
      sv: [
        ["Börja längst ner", "Välj en klubb i länsserien, en liten ort eller ett storstadslag. Lyckas du växer ryktet, och då hör större klubbar av sig."],
        ["Bygg laget", "Träning, kedjor, taktik, kontrakt, scouting och akademi. Du ser spelarna som en scout gör, inte som färdiga siffror."],
        ["Se matchen", "Omgångarna spelas tisdag, torsdag och lördag klockan 19. Följ matchen i 2D medan den spelas, eller läs om den i tidningen efteråt."]
      ],
      en: [
        ["Start at the bottom", "Pick a club in the county league, from a small town or a big city. Do well and your reputation grows, and bigger clubs get in touch."],
        ["Build the team", "Training, lines, tactics, contracts, scouting and an academy. You see players the way a scout does, not as finished numbers."],
        ["Watch the game", "Rounds are played on Tuesdays, Thursdays and Saturdays at 7 pm Swedish time. Follow the game live in 2D, or read about it in the paper afterwards."]
      ]
    },
    bilder: [
      ["bild/frostline/tabell-{sprak}.webp", { sv: "Tabellen i Elitligan", en: "The Elite League table" }],
      ["bild/frostline/klubb-{sprak}.webp", { sv: "En klubbs lagprofil och taktik", en: "A club’s profile and tactics" }],
      ["bild/frostline/tidning-{sprak}.webp", { sv: "Tidningen Isbladet", en: "The newspaper Isbladet" }],
      ["bild/frostline/mal-{sprak}.webp", { sv: "Mål i matchvyn", en: "A goal in the match view" }]
    ],
    alt: { sv: "Isen sedd uppifrån med spelarna som numrerade brickor", en: "The ice from above with the players as numbered discs" }
  },
  {
    id: "frost", visa: true, grupp: "ladda", namn: "FROST",
    bild: "bild/frost.webp", logga: "bild/frost/logga.png", pixlar: true, lank: "https://cpwestlund.github.io/frost/#ladda",
    text: {
      sv: "Strömmen har gått i en stad i Norrland. Håll värmen vid liv och klara vintern.",
      en: "The power is out in a town in northern Sweden. Keep the heat alive and survive the winter."
    },
    fakta: {
      sv: ["Windows och Mac", "En spelare, eller två över lokalt nätverk", "Svenska och engelska", "Gratis, cirka 135–155 MB att ladda ner"],
      en: ["Windows and Mac", "One player, or two over a local network", "Swedish and English", "Free, a download of about 135–155 MB"]
    },
    varning: {
      sv: "Windows och Mac kan varna, eftersom spelet inte är signerat. Nedladdningssidan visar hur du gör.",
      en: "Windows and Mac may warn you, because the game is not signed. The download page shows what to do."
    },
    filmer: [{ fil: "film/frost-{sprak}.mp4", omslag: "bild/frost/trailer.webp", namn: { sv: "Trailer för FROST", en: "FROST trailer" } }],
    om: {
      sv: [
        ["Håll värmen", "Kaminer, fotogen, ved och filtar för fönstren. Värmen håller dig vid liv, men ljuset syns från gatan och lockar till sig det som är ute i mörkret."],
        ["Leta i stadens hus", "Lägenheter, källare, butiker och gallerian längs Storgatan. Dra hem det du hittar på sparken innan det blir mörkt."],
        ["Något växer under snön", "Kring bruket är allt fel. Sprickorna i marken lyser, och zonen kryper närmare för varje dag."]
      ],
      en: [
        ["Keep warm", "Stoves, kerosene, firewood and blankets for the windows. The heat keeps you alive, but the light shows from the street and draws in what is out there in the dark."],
        ["Search the houses", "Flats, cellars, shops and the mall along the main street. Haul home what you find on your kicksled before dark."],
        ["Something grows under the snow", "Everything is wrong around the mill. The cracks in the ground glow, and the zone creeps closer every day."]
      ]
    },
    bilder: [
      ["bild/frost/zonen.webp", { sv: "Vid zonens kant på Hamngatan", en: "At the edge of the zone" }],
      ["bild/frost/bruket.webp", { sv: "Utanför brukets grind", en: "Outside the gate of the mill" }],
      ["bild/frost/varmen.webp", { sv: "Framför kaminen", en: "In front of the stove" }],
      ["bild/frost/verkstaden.webp", { sv: "Robotarna i verkstaden arbetar än", en: "The robots in the workshop are still working" }]
    ],
    mellan: [
      ["prototyp", "bild/frost/koket.webp", { sv: "I köket", en: "In the kitchen" }],
      ["zon", "bild/frost/zonen.webp", { sv: "Vid zonens kant på Hamngatan", en: "At the edge of the zone" }]
    ],
    tack: {
      sv: [["Inredning", "LimeZu"], ["Karta", "© OpenStreetMaps bidragsgivare"], ["Ljud", "CC0-material från Kenney och OpenGameArt"], ["Musik", "Patrik, med Suno"]],
      en: [["Furniture", "LimeZu"], ["Map", "© OpenStreetMap contributors"], ["Sounds", "CC0 material from Kenney and OpenGameArt"], ["Music", "Patrik, with Suno"]]
    },
    alt: { sv: "Snöig gata på natten i pixelgrafik, en ficklampa lyser upp trottoaren", en: "Snowy street at night in pixel art, a flashlight lighting the pavement" }
  },
  {
    id: "dose", visa: true, grupp: "ladda", namn: "Dose 1 of 1", arton: true,
    bild: "bild/dose.webp", lank: "https://pappapatrik.github.io/dose-installera/",
    text: {
      sv: "Du är kroppens immunförsvar, och allt som har tagit sig in ska ut.",
      en: "You are the body’s immune system, and everything that got in has to get out."
    },
    fakta: {
      sv: ["Windows", "Engelska", "Mycket blod, från 18 år", "Under utveckling"],
      en: ["Windows", "In English", "Lots of gore, ages 18 and up", "In development"]
    },
    filmer: [
      { fil: "film/dose-trailer.mp4", omslag: "bild/dose/trailer.webp", staende: true, namn: { sv: "Trailer", en: "Trailer" } },
      { fil: "film/dose-lever.mp4", omslag: "bild/dose/lever.webp", staende: true, namn: { sv: "Levern", en: "The Liver" } }
    ],
    om: {
      sv: [
        ["Den sista som är kvar", "En mamma är svårt sjuk. I morse var försvaret nio miljoner celler. Nu är det du."],
        ["Ät och slit isär", "Ät de svaga för att läka. Slit isär de andra för kraft, eller ta deras vapen och använd dem själv."],
        ["Rakt genom kroppen", "Åk genom njurens rör, täpp till flödet och riv loss det som har slagit rot."]
      ],
      en: [
        ["The last one left", "A mother is badly ill. This morning her defence was nine million cells. Now it is you."],
        ["Eat and tear apart", "Eat the weak to heal. Tear the others apart for power, or rip off their weapons and use them yourself."],
        ["Straight through the body", "Ride the tubes of the kidney, plug the flow and tear out what has taken root."]
      ]
    },
    bilder: [
      ["bild/dose/njure1.webp", { sv: "THE ROOT i njuren", en: "THE ROOT in the kidney" }],
      ["bild/dose/njure3.webp", { sv: "En av rötterna ska bort", en: "One of the roots has to go" }],
      ["bild/dose/njure2.webp", { sv: "Flödet i röret", en: "The flow in the tube" }],
      ["bild/dose/njure4.webp", { sv: "Hjärtat ska ätas", en: "Eating the heart" }]
    ],
    alt: { sv: "En rund rosa cell med stora ögon som ler", en: "A round pink cell with big eyes, smiling" }
  }
];

// Spel som är på gång. De visas längst ner på startsidan med bilder, men har ingen egen sida än.
// Dölj ett spel genom att sätta visa: false. "tack" är sådant som måste nämnas, ta inte bort det.
const PAGANG = [
  {
    id: "vantade", visa: true, namn: "Someone Was Expecting You",
    text: {
      sv: "Telefonen ringer på kontoret och du tar uppdraget motvilligt. I en stuga djupt inne i skogen är bordet dukat för två. Nästan allt går att lyfta upp, vrida på och läsa.",
      en: "The phone rings in your office, and you take the job against your will. In a cabin deep in the forest, the table is set for two. Almost everything can be picked up, turned over and read."
    },
    bilder: [
      ["bild/pagang/vantade-stugan.webp", { sv: "Sett från förarplatsen: två polisbilar, avspärrning och en man i rock framför en stuga i skogen", en: "Seen from the driver’s seat: two police cars, a cordon and a man in a coat in front of a cabin in the forest" }],
      ["bild/pagang/vantade-kontoret.webp", { sv: "Ett mörkt kontor med telefon, skrivbordslampa och regn på fönstret", en: "A dark office with a telephone, a desk lamp and rain on the window" }],
      ["bild/pagang/vantade-gatan.webp", { sv: "En regnig gata på natten med en tobaksaffär och en röd bil", en: "A rainy street at night with a tobacconist and a red car" }]
    ],
    tack: { sv: "Bilmodell: wallon (Sketchfab). Ytor och föremål: Poly Haven.", en: "Car model: wallon (Sketchfab). Surfaces and objects: Poly Haven." }
  },
  {
    id: "midnattssol", visa: true, namn: "Midnattssol",
    text: {
      sv: "Kör, gå och hamna i bråk i ett Piteå som går att känna igen, hus för hus. En vän är skyldig fel folk pengar, och nu är det ditt problem.",
      en: "Drive, walk and get into fights in a Piteå you can recognise, house by house. A friend owes money to the wrong people, and now it is your problem."
    },
    bilder: [
      ["bild/pagang/midnattssol-torget.webp", { sv: "En man vid en krockad blå bil på Byxtorget i kvällssol", en: "A man by a crashed blue car in the square in the evening sun" }],
      ["bild/pagang/midnattssol-bjorkarna.webp", { sv: "En blå bil på en gata kantad av björkar", en: "A blue car on a street lined with birches" }],
      ["bild/pagang/midnattssol-krogen.webp", { sv: "Tre män utanför krogen Nalles", en: "Three men outside the pub Nalles" }]
    ],
    tack: {
      sv: "Bilmodeller: ”Saab 9-3 Turbo X” av tonielpro520 (Sketchfab, CC BY 4.0, ändrad) och wallon (Sketchfab). Ytor: Poly Haven. Karta: © OpenStreetMaps bidragsgivare.",
      en: "Car models: “Saab 9-3 Turbo X” by tonielpro520 (Sketchfab, CC BY 4.0, modified) and wallon (Sketchfab). Surfaces: Poly Haven. Map: © OpenStreetMap contributors."
    }
  }
];

// Program, alltså sådant som inte är spel. Visas under "Program" på startsidan och har en egen sida precis som spelen.
// Visa aldrig våra egna låtar här: inga låtnamn, noter eller skärmbilder där de syns.
const PROGRAM = [
  {
    id: "scoreforge", visa: true, grupp: "program", namn: "ScoreForge", bild: "bild/scoreforge/start.webp",
    lank: "scoreforge/", filer: ["ScoreForge-PC.zip", "ScoreForge-Mac.zip"], // byggs av verktyg/scoreforge-paket.py
    text: {
      sv: "Lär dig spela låtar på gehör, på piano och gitarr. Du spelar direkt och får veta vad det heter efteråt.",
      en: "Learn to play songs by ear, on piano and guitar. You play right away and learn what it is called afterwards."
    },
    alt: { sv: "ScoreForge visar vilka tangenter som hör till ackordet G", en: "ScoreForge showing which keys belong to the chord G" },
    bilder: [
      ["bild/scoreforge/spela.webp", { sv: "Spela med i en övningslåt. Färgade fält faller mot tangenterna och ackordet står till höger.", en: "Playing along with a practice song. Coloured bars fall towards the keys and the chord is shown on the right." }],
      ["bild/scoreforge/piano.webp", { sv: "Första ackordet på piano", en: "The first chord on piano" }],
      ["bild/scoreforge/gitarr.webp", { sv: "Första ackordet på gitarr", en: "The first chord on guitar" }]
    ],
    mobil: { sv: "ScoreForge på mobilen. Brickor med tonernas namn faller mot tangenterna.", en: "ScoreForge on a phone. Tiles with the names of the notes fall towards the keys." }
  },
  {
    id: "rymd", visa: true, grupp: "program", namn: "Rymd", bild: "bild/rymd/start.webp",
    lank: "rymd/", filer: ["Rymd-PC.zip", "Rymd-Mac.zip"], // kopior av paketen i Dokument/RENSA
    text: {
      sv: "Städar och sorterar datorn och förklarar varför. Du godkänner allt innan något flyttas.",
      en: "Tidies and sorts your computer and explains why. You approve everything before anything is moved."
    },
    alt: { sv: "Rymds fönster med en plan för vad som kan städas bort, framför en ringad planet i kvällsljus", en: "The Rymd window with a plan for what can be cleaned up, in front of a ringed planet at dusk" },
    bilder: [ // tagna mot en påhittad dator
      ["bild/rymd/plan.webp", { sv: "Planen i Rymd: 23,7 GB att granska, uppdelat på dubbletter, cache, uppackade arkiv, installationsfiler och tillfälliga filer", en: "The plan in Rymd: 23.7 GB to review, split into duplicates, caches, unpacked archives, installers and temporary files" }],
      ["bild/rymd/granska.webp", { sv: "Dubbletterna, med en förklaring till varje fil", en: "The duplicates, with an explanation for each file" }],
      ["bild/rymd/sortera.webp", { sv: "Skrivbordet före och efter, innan något har flyttats", en: "The desktop before and after, before anything has been moved" }],
      ["bild/rymd/skrivbordet.webp", { sv: "Filerna från skrivbordet, sorterade efter vart de ska", en: "The files from the desktop, sorted by where they are going" }]
    ]
  }
];

// Sidans egna texter.
const TEXT = {
  sv: {
    ingress: "Vi är en far och en son som gör egna spel. Ingen reklam.",
    beskrivning: "Egna spel att spela i webbläsaren eller ladda ner.",
    spela: "Spela i webbläsaren", ladda: "Ladda ner till datorn",
    knappSida: "Mer om {namn}", "knapp-spela": "Spela gratis", "knapp-ladda": "Ladda ner", "knapp-annat": "Öppna", knappSen: "På gång", pagang: "På gång",
    annat: "Annat vi gör", kommande: "På gång", program: "Program", ingetDatum: "Under utveckling i Unreal Engine. Inget släppdatum än.", om: "Om spelet", tankar: "Så tänkte vi", dagbok: "Dagbok", aldre: "Visa äldre",
    fraga: "Trailern och bilderna är mycket blodiga och visas bara för dig som har fyllt 18.", svar: "Jag har fyllt 18, visa",
    bilder: "Bilder", fler: "Fler spel", tack: "Tack till", film: "Trailer", seFilm: "Se trailern", start: "Till startsidan",
    sprak: "English", sprakKod: "en"
  },
  en: {
    ingress: "We are a father and son who make our own games. No ads.",
    beskrivning: "Homemade games to play in the browser or download.",
    spela: "Play in the browser", ladda: "Download to your computer",
    knappSida: "More about {namn}", "knapp-spela": "Play for free", "knapp-ladda": "Download", "knapp-annat": "Open", knappSen: "Coming", pagang: "In the works",
    annat: "Other things we make", kommande: "In the works", program: "Programs", ingetDatum: "In development in Unreal Engine. No release date yet.", om: "About the game", tankar: "What we were thinking", dagbok: "Diary", aldre: "Show older",
    fraga: "The trailer and pictures are very gory and only shown if you are 18 or older.", svar: "I am 18 or older, show them",
    bilder: "Pictures", fler: "More games", tack: "Thanks to", film: "Trailer", seFilm: "Watch the trailer", start: "To the front page",
    sprak: "Svenska", sprakKod: "sv"
  }
};
