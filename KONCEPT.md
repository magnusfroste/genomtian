# Genom tian (genomtian)

## Mål (en sak)
Träna huvudräkningsmetoden att gå genom tian: fyll tian först, lägg sedan till resten.

## Målgrupp
Förskoleklass och åk 1–3. Spelas med fingrarna på iPad, även mobil och dator.

## Kärnmekanik (touch först)
Uppgiften står högst upp (8 + 5). Under den ritas tian som en ram med tio rutor.
Två tryck per uppgift:
1. Fyll tian – 8 + ▢ = 10. Rätt kort (2) fyller de sista rutorna i en annan färg.
2. Lägg till resten – 10 + 3 = ▢. Rätt kort ger stjärna och hela räkningen skrivs och läses upp.

Nivå 2: subtraktion, prickarna stryks över (15 − 5 = 10, 10 − 3 = 7).
Nivå 3: avrunda till jämnt tiotal på en tallinje 0–100 (38 + 2 = 40, 40 + 5 = 45).

## 5-minuterssession
15 uppgifter (5 + 5 + 5), 15 stjärnor. En stjärna bara när båda stegen blir rätt på
första försöket. Fel kostar ingenting: ny chans på samma steg, efter två fel pulserar rätt kort.

## Belöning barnet kan berätta om
”Jag räknar genom tian: 8 + 2 = 10, 10 + 3 = 13.” Stjärnorna syns i HUD och på slutrutan.

## Vad barnet lär
En namngiven beräkningsmetod (gå genom tian / nästa tiotal) i stället för att räkna på
fingrarna, och att samma metod fungerar för plus, minus och större tal.

## Lgr22
- MA.1-3.1.7 ”Metoder för beräkningar med naturliga tal, vid huvudräkning, överslagsräkning och
  skriftlig beräkning. Användning av digitala verktyg vid beräkningar.” (ordagrant ur get_curriculum)

## Varför det funkar på iPad
Allt ritas i kod på en canvas: ramen, prickarna, tallinjen och korten. Inga filer att ladda,
inga ord att läsa i spelbilden (siffror och tecken räcker). Korten är 132 px på iPad och 113 px
på en 390 px telefon. Instruktionen sägs med förinspelad röst, och förklaringen skrivs också ut
under uppgiften så att appen fungerar med ljudet avstängt.

## Testplan (mätbara krav)
- Spelbart med bara fingrar: ett tryck per steg, korten ≥ 88 px.
- Allt ryms: scrollHeight − innerHeight = 0 och scrollWidth − innerWidth = 0 i
  1024×768, 768×1024, 390×844 och 1440×900.
- Svensk text i barnets nivå, siffror och tecken i spelbilden, förklaring i hel mening.
- Återkoppling + nytt försök utan stjärnförlust; stjärna bara på första försöket.
- Ingen inloggning, ingen reklam, inga länkar ut, inga uppgifter om barn.
- Korrekt fakta: varje uppgift räknas om oberoende i verify.cjs (a ± x = 10, 10 ± rest = svar,
  b = x + rest, exakt ett rätt kort, alla förklaringar med talen utskrivna).
- Röst: mp3 för varje replik, 0 förekomster av speechSynthesis i koden.
- Kottens hörn (80×80) tomt i start, spel och slut.
