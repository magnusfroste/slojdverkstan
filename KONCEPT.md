# Slöjdverkstan – koncept

**Mål (en sak):** barnet ska välja verktyg och material med förståelse för uppgift, säkerhet och
hållbarhet.

**Målgrupp:** åk 4–6 (10–12 år). Kategorier: ämne Slöjd/Kreativt, ålder 3–6 (åk 4–6), typ Spel.

**Kärnmekanik:** en arbetsbänk ritas i kod. Barnet ser arbetsstycket (bräda med spik, tyg med
brusten söm, hylla med böcker) och tre stora kort. Ett tryck = ett svar. Rätt svar ger en
förklaring som säger *varför*, inte bara *vad*.

**5-minuterssession:** 15 uppgifter i tre nivåer, cirka 5 minuter. Stjärna för varje uppgift som
klaras utan fel; fel kostar ingen stjärna och efter två fel pulserar rätt svar.

**Belöning barnet kan berätta om:** "Jag vet varför man inte håller handen framför sågen" och
"Jag vet vad aluminiumburken blir".

**Vad barnet lär:** verktygens namn och säkra användning; materials egenskaper (styvt, suger,
isolerar, töjer); materials ursprung och miljöpåverkan; resurshushållning genom reparation och
återbruk.

**Lgr22 (ordagrant ur kursplanen i slöjd åk 4–6):**
- SL.4-6.1.1 "Metall, textil, trä och andra material. Materialens egenskaper, användningsområden och kombinationsmöjligheter med varandra."
- SL.4-6.1.2 "Verktyg, redskap och maskiner, hur de benämns och hur de används på ett säkert och ändamålsenligt sätt."
- SL.4-6.3.4 "Resurshushållning genom återbruk av material."

**Varför iPad:** allt ryms på en skärm, tre kort på en rad i liggande läge, inga gester, inga
länkar ut, ljudet är förinspelat och kan stängas av. Fungerar utan ljud eftersom frågan alltid
står skriven.

## Testplan (mätbara krav)

1. Spelbart med bara fingrar: en hel session går att spela med `Input.dispatchTouchEvent`.
2. Allt ryms: `scrollHeight - innerHeight == 0` och `scrollWidth - innerWidth == 0` vid
   1024×768, 768×1024, 390×844 och 1440×900.
3. Svensk text i barnets nivå, å ä ö, `lang="sv"`, "du" inte "ni".
4. Återkoppling + nytt försök: fel svar ger ett försök till, aldrig game over.
5. Ingen inloggning, reklam eller länkar ut; inga tredjepartsanrop utom kodsnutten.
6. Korrekt fakta: varje förklaring bygger på kursplanens innehåll; inga påhittade siffror.
7. Kottens hörn: inget legibelt i 80×80 px i övre vänstra hörnet, alla tre skärmlägen.

## Validering

Konceptet bygger på den lucka som mättes fram i katalogen: 0 av 200 appar hade någon av de 20
SL-punkterna, medan ämnet finns i Lgr22 med eget kunskapskrav. Mekaniken (arbetsstycke + tre kort)
är beprövad i Kotten-familjen men innehållet är nytt: bedömning av verktyg och material i stället
för faktapåståenden. Risk: textberoende för 10–12-åringar är acceptabelt enligt åldersbanden
(3–6 får ha ≤12 ord och korta etiketter).
