/* Slöjdverkstan – data. Verktyg, material och hållbarhet i slöjden, åk 4–6.
 * Den enda sanningen för frågor, svar, förklaringar och röst. */
(function () {
  "use strict";

  var NIVAER = [
    { n: 1, titel: "Verktyget", intro: "Nivå ett. Verktyget. Vilket verktyg passar till uppgiften?" },
    { n: 2, titel: "Materialet", intro: "Nivå två. Materialet. Vilket material passar bäst?" },
    { n: 3, titel: "Säkert och hållbart", intro: "Nivå tre. Säkert och hållbart. Tänk efter innan du väljer." }
  ];

  var U = [
    /* ---------- Nivå 1: verktyget ---------- */
    { niva: 1, ritning: "spik",
      fraga: "Du ska slå i en spik i brädan. Vilket verktyg tar du?",
      alt: ["Hammaren", "Fogsvansen", "Skruvmejseln"], r: 0,
      forklaring: "Hammaren har en plan hammaryta som driver spiken rakt ned. Håll i skaftets ände och håll den andra handen borta från slaget." },

    { niva: 1, ritning: "saga",
      fraga: "Du ska kapa en bräda på längden. Vilket verktyg tar du?",
      alt: ["Fogsvansen", "Saxen", "Filen"], r: 0,
      forklaring: "Fogsvansen har tänder som skär i trä. Spänn fast brädan först, så att den inte glider när du sågar." },

    { niva: 1, ritning: "tyg_klippa",
      fraga: "Du ska klippa ut en bit tyg. Vilket verktyg tar du?",
      alt: ["Tygsaxen", "Papperssaxen", "Stickan"], r: 0,
      forklaring: "Tygsaxen är vass och klipper rent i tyg. Använd den bara till tyg – papper slöar eggen så att tyget fransar sig." },

    { niva: 1, ritning: "som",
      fraga: "En söm har gått upp i tyget. Vad syr du med?",
      alt: ["Synålen", "Spiken", "Filen"], r: 0,
      forklaring: "Synålen är smal och går genom tyget utan att göra stora hål. Trä nålen, knyt en knut och sy små jämna stygn." },

    { niva: 1, ritning: "skruv",
      fraga: "Du ska skruva in en skruv i träet. Vilket verktyg tar du?",
      alt: ["Skruvmejseln", "Hammaren", "Tången"], r: 0,
      forklaring: "Skruvmejseln ska passa exakt i spåret i skruvskallen. Annars slinter den och skruven förstörs." },

    /* ---------- Nivå 2: materialet ---------- */
    { niva: 2, ritning: "hylla",
      fraga: "En hylla ska bära tunga böcker. Vilket material väljer du?",
      alt: ["Trä", "Tyg", "Papper"], r: 0,
      forklaring: "Trä är styvt och bär vikt utan att böja sig. En hylla av tyg eller papper skulle ge efter och tappa böckerna." },

    { niva: 2, ritning: "vante",
      fraga: "En vante ska värma i vinterkyla. Vilket material passar bäst?",
      alt: ["Ull", "Linne", "Papper"], r: 0,
      forklaring: "Ullfibrer håller kvar luft och värmer även när de är fuktiga. Linne leder bort värme och papper tål inte väta." },

    { niva: 2, ritning: "handduk",
      fraga: "En handduk ska suga upp vatten. Vilket material passar bäst?",
      alt: ["Bomull", "Metall", "Trä"], r: 0,
      forklaring: "Bomullsfibrer suger upp och håller kvar vatten. Metall och trä stöter bort vattnet i stället." },

    { niva: 2, ritning: "smycke",
      fraga: "Ett armband ska vara tunt men hållfast. Vilket material passar?",
      alt: ["Metall", "Ull", "Papper"], r: 0,
      forklaring: "Metall är starkt och kan göras tunt utan att gå sönder. Ull töjer sig och papper rivs lätt." },

    { niva: 2, ritning: "skjorta",
      fraga: "En skjorta ska kännas sval i sommarvärmen. Vilket material passar?",
      alt: ["Linne", "Ull", "Läder"], r: 0,
      forklaring: "Linne kommer från linplantan, leder bort fukt och känns svalt mot huden. Ull och läder värmer mer." },

    /* ---------- Nivå 3: säkert och hållbart ---------- */
    { niva: 3, ritning: "bomull",
      fraga: "En bomullströja kräver mycket mark och vatten. Vad är klokast?",
      alt: ["Laga den och använd längre", "Köpa en ny varje säsong", "Kasta den vid första fläcken"], r: 0,
      forklaring: "Bomull odlas i varma länder och kräver mycket vatten och långa transporter. Att laga plagget och använda det längre sparar både material och vatten." },

    { niva: 3, ritning: "teak",
      fraga: "Möbler av teak kommer ofta från tropisk regnskog. Vad betyder det?",
      alt: ["Skogen huggs snabbare än den växer", "Teak är alltid återvunnet", "Det spelar ingen roll alls"], r: 0,
      forklaring: "Teak avverkas ofta i tropisk regnskog som växer långsamt. Välj möbler av återbrukat trä eller trä som är spårbart, så att skogen hinner växa upp igen." },

    { niva: 3, ritning: "aluminium",
      fraga: "Varför är det bra att lämna aluminiumburkar till återvinning?",
      alt: ["Det krävs bara ca 5 % av energin", "Aluminium försvinner i naturen", "Det behövs ingen energi alls"], r: 0,
      forklaring: "Att göra ny aluminium av malm tar mycket energi. Återvinning kräver bara omkring fem procent av den energin, enligt återvinningsbranschen." },

    { niva: 3, ritning: "laga",
      fraga: "En tröja har gått upp i sömmen. Vad gör du?",
      alt: ["Lagar den med nål och tråd", "Kastar den i soporna", "Klipper sönder den"], r: 0,
      forklaring: "Att laga i stället för att köpa nytt sparar material, vatten och energi. Det är resurshushållning i praktiken." },

    { niva: 3, ritning: "saga_saker",
      fraga: "Du ska såga en list som ligger på bänken. Var har du handen?",
      alt: ["Bakom sågen, bort från bladet", "Framför bladet där det skär", "På listen mitt i sågsnittet"], r: 0,
      forklaring: "Handen ska vara bakom sågen och listen ska vara fastspänd. Då kan bladet inte nå handen om sågen hoppar." }
  ];

  U.forEach(function (u, i) { u.nr = i + 1; });

  window.SLOJD = {
    NIVAER: NIVAER,
    UPPGIFTER: U,
    RATT: "Rätt!",
    FEL1: "Nästan. Titta på bilden en gång till.",
    FEL2: "Titta, nu lyser rätt svar.",
    NIVA_KLAR: "Nivån är klar!",
    ALLA_KLARA: "Alla nivåer är klara!",
    SLUT_RAD: "Du kan välja verktyg och material med eftertanke."
  };
})();
