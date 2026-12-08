# Slöjdverkstan

Verktyg, material och hållbarhet i slöjden. Slöjd åk 4–6 (Lgr22 SL.4-6.1.1, SL.4-6.1.2, SL.4-6.3.4).
15 uppgifter i tre nivåer, alla scener ritade i kod (SVG), förinspelat ljud (omni), ingen inloggning,
inga länkar ut.

Live: https://slojdverkstan.shipholm.dev/

## Varför den finns

Katalogen hade 0 appar i slöjd – hela ämnet saknades, trots att slöjd har 20 kunskapskrav i Lgr22.
Slöjd är dessutom ett ämne där barn möter verktyg och material varje vecka, men sällan får träna
på att välja rätt och förstå varför.

## Nivåer

1. **Verktyget** – hammare, fogsvans, tygsax, synål, skruvmejsel: vilket hör till uppgiften och hur
   det används säkert.
2. **Materialet** – trä, ull, bomull, metall, linne: egenskaper och användningsområden.
3. **Säkert och hållbart** – bomullens vatten och transporter, teakens regnskog, aluminiumets
   återvinning, att laga i stället för att köpa nytt, och var handen ska vara när man sågar.

## Bygg och testa lokalt

```bash
python3 mp3.py          # röstfiler (kräver SHIPHOLM_API_KEY i miljön)
python3 gor_ikon.py     # ikoner och og-bild
node verify.cjs         # data, fakta, röst, kodkrav
cd public && python3 -m http.server 8124   # http://127.0.0.1:8124/
```

## Filer

- `public/data.js` – nivåer och 15 uppgifter (den enda sanningen för text och röst)
- `public/app.js` – spel, HUD och de 15 SVG-scenerna (`SCENER`)
- `public/ljud/` – mp3 + `lines.js` (text → fil) + `rosten.js` (uppspelning, en röst i taget)
- `mp3.py` – läser data.js och spelar in varje mening appen säger
- `verify.cjs` – data, fakta, rösttäckning, inga länkar ut, ingen talsyntes

Röst: OmniVoice (omni) · CC BY-NC. Inga uppgifter om barn sparas, inget skickas vidare.

## Publicering

Push till `main` bygger appen på Shipholm. Ingen `rebuild_app` behövs.
