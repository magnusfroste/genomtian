# Genom tian – räkna genom tian

Genom tian – räkna genom tian is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://genomtian.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/genomtian

> Räkna plus och minus genom tian: fyll tian först, lägg sedan till resten. Tre nivåer med plus, minus och jämna tiotal, inläst röst och inga ord att läsa under spelet.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## About this app

Räkna plus och minus genom tian: fyll tian först, lägg sedan till resten. Tre nivåer med plus, minus och jämna tiotal, inläst röst och inga ord att läsa under spelet.

![Genom tian – räkna genom tian](public/kort.png)

**Spela:** https://genomtian.skolappar.org · **På Skolappar:** [skolappar.org/app/genomtian](https://www.skolappar.org/app/genomtian) · öppen källkod (MIT)

## Om appen

Genom tian tränar en namngiven huvudräkningsmetod i matematik för förskoleklass och åk 1–3 (MA.1-3.1.7): att räkna genom tian i stället för på fingrarna.

Uppgiften står högst upp (8 + 5) och under den ritas tian som en ram med tio rutor. Barnet gör två tryck per uppgift. Först fylls tian: 8 + 2 = 10, och de två sista rutorna fylls med en annan färg så att tiotalet syns. Sedan läggs resten till: 10 + 3 = 13. Nivå 2 gör samma sak baklänges vid subtraktion (15 − 5 = 10, 10 − 3 = 7), där prickarna i stället stryks över. Nivå 3 avrundar till ett jämnt tiotal på en tallinje 0–100 (38 + 2 = 40, 40 + 5 = 45).

15 uppgifter, fem per nivå, och en stjärna bara när båda stegen blir rätt på första försöket. Ett fel kostar ingenting: barnet får en ny chans på samma steg, och efter två fel pulserar rätt kort. Efter varje löst uppgift skrivs och läses hela räkningen upp (”Åtta plus två är tio. Tio plus tre är tretton.”), så metoden befästs och appen fungerar även med ljudet avstängt.

Rösten är inläst i förväg (omni via Shipholms rösttjänst) och det finns ingen webbläsartalsyntes i koden. Inga konton, ingen reklam, inga länkar ut och inga uppgifter om barn.

## Läroplanen

Genom tian följer Lgr22 och tränar det här centrala innehållet:

- **Matematik, åk 1–3 – Taluppfattning och tals användning:** Metoder för beräkningar med naturliga tal, vid huvudräkning, överslagsräkning och skriftlig beräkning. Användning av digitala verktyg vid beräkningar. (MA.1-3.1.7)

## Om Skolappar

Genom tian är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Genom tian körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).
