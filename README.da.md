# 🃏 Hygge Games

Hyggelige selskabsspil til familie og venner – i Home Assistant og som Android-app: quiz, gåder, ordspil og udfordringer til én fælles skærm, med en voksende engelsk sektion og en særskilt dansk sektion. Spil derhjemme med familien, eller tag spillet med på farten.
Spillet kører lokalt i din Home Assistant og bruger ingen konto eller sky. Den valgfrie tilstand med fælles spil fra hver sin telefon går gennem beskedtjenesten ntfy.sh – se «Privatliv» nedenfor.

**🇬🇧 [Read this page in English](README.md)** · Dette er den danske udgave.

**Hygge** er den danske tradition for at være sammen i et roligt tempo – uden præstationspres, med tid til hinanden, noget godt at spise og plads til at grine. Det handler ikke om at vinde, men om at være sammen.

**Hygge Games** er bygget op om netop det: én skærm, alle kan være med, og samværet er vigtigere end pointene.

*Hygge is the Danish tradition of being together at an easy pace – with no pressure to perform, time for each other, something good to eat and room to laugh. Hygge Games is built around exactly that: one screen, everyone can join in, and the time together matters more than the score.*

**Udvikler:** Allan Persson · **Licens:** MIT <!-- version:start -->· **Version:** 0.2.176<!-- version:end -->

**Hentet fra GitHub:** <!-- downloads:start -->1.120<!-- downloads:end --> gange

![Forsiden med spiloversigten](docs/forside.jpg)

## Indhold

<!-- tal:start -->99 spil og 48.415 spørgsmål, opgaver og kort<!-- tal:end -->, med en særskilt dansk sektion og en voksende engelsk sektion med 13 spil. Brugerfladen findes på dansk og engelsk.

| Gruppe | Spil |
|---|---|
| Gæt & quiz | Fugl, fisk eller midtimellem · Tættest på · Sandt eller falsk · Find løgnen · Hvad skete først? · Skøre rekorder · Ordsprog · Lykkehjulet · Danske love & regler · Græker eller sygdom · Dansk fodbold · International fodbold · Dansk reality |
| Mysterie & hjernevrid | Hvem gjorde det? · Gåder · Hvem/hvad er jeg? |
| Party & leg | Forbudte ord · Gæt og vis · Hellere end · Mest sandsynlig til… · Jeg har aldrig… · Vinudfordringer · Stormester · Flaskehalsen peger på · S · P · K · Hangman · Gæt og grimasser |
| Hygge & dybde | Dybe samtaler |
| Geografi & ord | I hvilket land ligger byen? · Sæt knappenålen (3D-globus) · Postnummer-quiz · Mærkelige ord · Hvilket sprog? · Destination: hvor er vi? |
| 🚦 Færdselsloven | Bil · Cykel · Fodgænger · Alle trafikanter |
| 🌍 Spil fra hele verden | Shiritori · Yut Nori · Suit Jawa · Shagai · Inuit-vinterlege · Lotería |
| 🦑 Squid Games | Rødt lys, grønt lys · Glasbroen · Kugler: lige eller ulige · Dalgona-udfordringer · Dystre valg · Hvem i familien? |
| 🧒 Børn & unge | Hvilket dyr er jeg? · Gør som dyret · Børnegåder · Børnequiz · Gæt og vis · Ord og rim · Hvad ville du helst? · Sandt eller falsk · Hvad hører ikke til? · Tæl og gæt · Mest sandsynlig |
| 🔐 Kodespil | Zodiac-glyfer · Gridskrift · Punktskrift · Farver · Morse · Cæsars brev · Spejlbrev · Bogstavkæde |
| 🔤 Ordspil | Ord af bogstaver · Ordkæde · Ordtrappe · Ordsplit · Baglæns · Rim · Længste ord · Stavboks · Staveling |
| 🧮 Tal & matematik | Tænk et tal · Hovedregning · Talrækker · Overslag · Procent · Sanseprøve · Ur & tid · Bogstavværdi |
| 🎄 Jul | Julequiz · Julekalender-quiz · Julesange · Julefilm · Julesjov |
| 🎮 Gaming | Gamingquiz · Konsol-quiz · Hvilket spil? · Gaming-historie · Gaminglege |
| 🎲 Random | Alt i ét · Random børnespil |
| 🎵 Musikquiz | 60'erne · 70'erne · 80'erne · 90'erne · 00'erne · 10'erne · Kun dansk · MGP · Børne-MGP |
| 🎬 Filmquiz | 80'erne · 90'erne · 00'erne · 10'erne · Dansk film · Harry Potter · K-pop Demon Hunters · Disney · Hvem spillede rollen? |
| 📺 Serier | Seriequiz |
| 🔞 Kun for voksne | Romantik · Sexy udfordringer · Grænseløs · Intime spørgsmål · Jeg har aldrig 🔞 · Random 🔞 |

**Nye spil:** vises som **«Kommer snart»**, indtil puljen har over 50 spørgsmål. Det gælder som standard for nye spil.

**Aldersgrænser:** «Dystre valg» og «Hvem i familien?» er **18+**. De vises automatisk, når alle spillere i Spillere er 18 eller ældre — og skjules, hvis blot én er under. Er der ingen alder angivet, regnes spilleren som voksen.

**Music Assistant:** «Hør og gæt» (under Musikquiz) afspiller et uddrag af en sang og lader jer gætte
kunstneren. Det kræver, at **Music Assistant** er installeret i Home Assistant, og at der er valgt en
højttaler under ⚙ → Music Assistant. Uden det viser spillet en forklaring i stedet for at starte.

Desuden: point og stilling, grupper med løbende stilling fra aften til aften, og mulighed for at fortsætte et afbrudt spil.

![Et spil i gang – 💬 øverst til højre er feedback-knappen](docs/spil.jpg)

### ⏱️ Timer, hurtige svar og spænding i lyset

Boksen med indstillinger åbner **første gang, du starter et spil** – derefter huskes valgene, og du
åbner dem igen med **⚙** i spillets bjælke:

- **Hvad skal indstillingerne gælde for?** – vælg **Kun «spillets navn»** eller **Alle spil**. Et
  spil kan altså have sin egen tid og musik, mens resten følger de fælles valg. Vælger du «Alle spil»,
  fjernes spillets egen opsætning.

- **Tid pr. spørgsmål** – ingen, 30, 45, 60, 90, 120 sekunder eller din egen tid. Nedtællingen vises
  nederst til højre med en ring, der skifter fra blå til gul til rød; ved udløb bipper den og blinker.
  Den bruges ikke i bræt-, terning- og 3D-spillene, hvor en tid pr. spørgsmål ikke giver mening.
- **Ekstra point for hurtigt svar** – 0-3 point, hvis svaret kommer inden for det valgte antal sekunder
  (standard 10). Pointene gives én gang pr. spiller pr. spørgsmål.
- **Spændingsmusik** – **standard er «Ur der tikker» de sidste 20 sekunder**. Vælg mellem **12 indbyggede
  drama- og quizlyde** (dyb spænding, fare på vej, ur der tikker, langsomt ur, hjerteslag, krigstrommer,
  drama-sting, filmisk whoosh, forkert svar, sejr, fanfare og «tid er gået»), din egen lydfil (maks. 8 MB)
  eller **Ingen musik**. Lyden spiller de sidste sekunder af nedtællingen (antallet kan ændres), og
  **🎵/🔇** i spillets bjælke slår den til og fra midt i spillet. Mens der læses op, dæmpes musikken –
  den fortsætter altså, men man kan høre spørgsmålet. Se [docs/lyd.md](docs/lyd.md) (inkl. kreditering
  og licenser).
- **Oplæsning** – som standard læses spørgsmålet op med **den enhed, du spiller på** (telefon, tablet
  eller tv). I **Home Assistant-appen** findes browserens stemme ikke; vælg derfor telefonens
  Companion-app under **📱 Læs op på telefonen** – så taler telefonen selv, mens lys-automationen
  kører videre. Vil du hellere bruge en Home Assistant-højttaler, vælger du en TTS-stemme og en
  højttaler under «Læs op via en Home Assistant-højttaler i stedet». **🔊** i spillets bjælke læser
  igen. Se [docs/oplaesning.md](docs/oplaesning.md).

Valgene huskes til næste gang.

**Lyd og lys på samme tid:** musik, bip og oplæsning afspilles på den enhed, spillet kører på, og
lyset styres helt separat af `sensor.hyggespil_spil` i Home Assistant. De to kan derfor bruges
samtidig – automatiseringen hører hverken musikken eller oplæsningen.

### 📱 Android-app

Der findes også en **Android-app** til selvinstallation: [allanpersson/hyggespil-android](https://github.com/allanpersson/hyggespil-android/releases/latest).
Den indeholder spillets filer og virker uden Home Assistant; Home Assistant-funktioner (lys, fælles rum, sensor) kræver panelet.

#### 🧠 Ekspertspørgsmål

Hver pulje skal have **mindst 5 spørgsmål på Mensa/Einstein-niveau** til de skarpeste børn og voksne.
De markeres med `niveau: "ekspert"` (eller `"ekspert"` som femte led i fler-svars-opgaver), så de kan
vælges og tælles særskilt. `docs/ekspertstatus.json` viser, hvor mange hver pulje har, og hvilke der
mangler. Nattens `ekspert`-job udfylder hullerne med kildekontrollerede spørgsmål.

#### Spil sammen fra hver telefon

Én telefon (eller tablet/tv) er **tavlen**, hvor spillet kører. De andre telefoner kan byde ind:

1. Tryk **📱** i spillets hoved → **Nyt rum**. Værten får en firdelt kode, fx `4821`.
2. De andre åbner Hyggespil på deres egen telefon, trykker **📱 → Deltag**, skriver koden og deres navn.
3. Deres telefon viser nu en stor **«JEG VED DET!»**-knap. Når nogen trykker, viser tavlen
   rækkefølgen (1, 2, 3 …) og bipper, så I kan give point til den, der var først.
4. **Ryd listen** mellem spørgsmålene.

Alt går gennem Home Assistants egen forbindelse – ingen ekstern server, ingen konto. Rummet ligger i
`sensor.hyggespil_spil` som attributterne `rum`, `rum_aktiv` og `rum_buzzere`, så det kan bruges i
egne automatiseringer. Tjenesten `hyggespil.rum` kan også kaldes manuelt (`opret`, `deltag`, `forlad`,
`buzz`, `ryd`, `luk`, `start`, `svar`, `naeste`, `afslut`).

**Fra hver sin telefon uden Home Assistant:** Tilstanden med fælles spil fra hver sin telefon
(`rum-online.js`) forbinder telefonerne via den åbne beskedtjeneste **ntfy.sh**. Det sker kun, når
du selv opretter eller deltager i et rum; indholdet krypteres med rumkoden, så ntfy.sh kun ser
krypteret tekst, og der sendes kun kaldenavn og et tilfældigt enheds-id – ingen konto, e-mail eller
telefonnummer. Uden et rum sendes intet, og almindeligt spil på én skærm virker helt lokalt.

**Fælles quiz med egen skærm (beta):** værten vælger en pulje og trykker **Start runde**. Så får alle
deltagere spørgsmålet på deres egen telefon, og turen går på omgang:

- Kun den spiller, hvis tur det er, kan trykke på et svar – de andre ser «Det er X's tur».
- Det rigtige svar ligger **kun på serveren**, indtil runden afsløres, så ingen kan snyde ved at kigge
  i sensoren.
- Pointene står på alles skærme, og værten trykker **Næste spørgsmål**. Hver telefon husker, hvilken
  spiller den er, så spørgsmål og point altid lander det rigtige sted.

#### Sensor og automationer

Integrationen opretter **`sensor.hyggespil_spil`** (`klar` / `spiller` / `slut`) med attributterne
`spil`, `spil_navn`, `spillere`, `sekunder`, `tid`, `urgency` (0 → 1), `puls` (0 → 1), `musik` og
`opdateret`. Den opdateres cirka én gang i sekundet, mens der spilles, og der sendes også hændelsen
`hyggespil_spil_status`. Tjenesten `hyggespil.status` kan kaldes manuelt fra Udviklerværktøjer.

**Blueprint** «Hyggespil – spænding i lyset» får lyset til at pulsere som et hjertebank: både
hastigheden og forskellen mellem svag og kraftig lysstyrke stiger, jo tættere på udløb man er.
Importér det under **Indstillinger → Automatiseringer og scener → Blueprints → Importér blueprint**:

```
https://github.com/allanpersson/hyggespil/blob/main/blueprints/automation/hyggespil/spaending.yaml
```

Eksempel på egen automation (lysstyrke styret af pulsslaget):

```yaml
triggers:
  - trigger: state
    entity_id: sensor.hyggespil_spil
    to: "spiller"
actions:
  - repeat:
      while:
        - condition: state
          entity_id: sensor.hyggespil_spil
          state: "spiller"
      sequence:
        - action: light.turn_on
          target:
            entity_id: light.stue
          data:
            brightness_pct: "{{ (15 + 85 * state_attr('sensor.hyggespil_spil','puls') | float(0)) | round(0) }}"
            rgb_color: [255, 60, 90]
        - delay:
            milliseconds: >-
              {{ (1000 - 800 * state_attr('sensor.hyggespil_spil','urgency') | float(0)) | round(0) }}
```

Alle detaljer, attributoversigt og flere eksempler: [docs/spaending.md](docs/spaending.md).

### Børn og alder
Skriv alder på spillerne under **👥 Spillere**. Så sker der dette:

- Hvert barn (til og med 14 år) får spørgsmål på sit eget niveau. Spiller en 8-årig mod en 4-årig, får de hver sin runde.
- Niveauet følger med: 4 rigtige af de seneste 5 svar gør spørgsmålene sværere, højst 1 rigtigt af 5 gør dem lettere.
- Børn og voksne i samme gruppe skiftes til børnerunder og voksenrunder.
- Er der en spiller under 18 år, vises 🔞 slet ikke. Voksenspil, der ikke kan tilpasses børn, ligger nederst og er nedtonet.

### 🔞-sektionen
Sektionen er skjult, til man låser den op med **en kode, man selv vælger** (4–8 cifre) første gang på hver enhed.
Der findes ingen fælles kode. Koden gemmes ikke i klartekst – kun som en kontrolsum i browseren på enheden – og kan nulstilles dér.

Bemærk: koden skjuler sektionen i spillet, men teksterne ligger i spillets filer ligesom alt andet indhold. Se [SECURITY.md](SECURITY.md).

## Installation

Kræver Home Assistant 2024.12 eller nyere.

1. Åbn **Marketplace** (i ældre versioner: **HACS**) og tilføj dette repository som brugerdefineret repository:
   `https://github.com/allanpersson/hyggespil` – type **Integration**.
2. Find **Hyggespil** og hent den nyeste version (`0.2.3` eller senere). Der er ingen prereleases –
   Marketplace viser den nyeste almindelige udgivelse.
3. Genstart Home Assistant.
4. Gå til **Indstillinger → Enheder og tjenester → Tilføj integration**, og vælg **Hyggespil**.

Herefter ligger **Hyggespil** i sidebjælken, og sensoren `sensor.hyggespil_spil` dukker op.

Ny version? Den udgives automatisk, når spillets indhold eller kode ændrer sig (dagligt om morgenen),
som en almindelig `x.x.x`-udgivelse med den zip-fil, Marketplace bruger. Du henter den samme vej igen.

Fejler downloaden hos dig (fx "no usable manifest.json"), så følg [installationsguiden for fejlfinding](docs/installation-fejl.md).

**Uden Marketplace/HACS:** hent `hyggespil.zip` fra den [nyeste udgivelse](https://github.com/allanpersson/hyggespil/releases/latest),
pak den ud i `config/custom_components/hyggespil/` (så `manifest.json` ligger direkte i mappen), genstart,
og tilføj integrationen som i trin 4.

Vil du have spillet på et dashboard, kan du bruge et websidekort med adressen `/hyggespil_files/hs.html`.

## Første gang du åbner spillet

Et velkomstvindue beder dig om at vælge din egen 🔞-kode (4–8 cifre) og viser to forudoprettede spillere
(Spiller 1 og Spiller 2) i gruppen Standard. Du kan ændre navne, aldre og antal med det samme. Intet fra
udviklerens eget spil – ingen navne, point, svarede spørgsmål eller gemte spil – følger med installationen.

## Privatliv

- Spillernavne, aldre, point, grupper og egne spørgsmål gemmes kun i browseren på den enhed, I spiller på. Der er ingen konto og ingen server ud over din egen Home Assistant.
- Spændingsmusik gemmes også kun på enheden (i browserens IndexedDB) og uploades ikke.
- Spillets tilstand (spil, sekunder, puls) sendes kun til din egen Home Assistant via tjenesten `hyggespil.status` – aldrig ud af huset.
- **Undtagelsen er fælles spil fra hver sin telefon:** Når du selv opretter eller deltager i et online-rum (fx fra Android-appen), går små beskeder gennem den åbne beskedtjeneste **ntfy.sh**. Indholdet krypteres med rumkoden, så ntfy.sh kun ser krypteret tekst, og der sendes kun kaldenavn og et tilfældigt enheds-id – ingen konto, e-mail eller telefonnummer. Uden et rum sendes intet.
- Under almindeligt spil henter spillet intet fra internettet: ingen skrifttyper, statistik eller reklamer.
- Spillets filer ligger på `/hyggespil_files/` i din Home Assistant og kan – ligesom filer i `/local/` – læses uden login af dem, der kan nå din Home Assistant. Filerne indeholder kun selve spillet, ingen oplysninger om jer.

Mere i [SECURITY.md](SECURITY.md).

## Feedback

Hvert spil har en **💬-knap**. Skriv, hvad der er galt eller kunne blive bedre, og tryk **Åbn sag på GitHub**: så åbnes en færdigudfyldt sag i dette repository, som du selv sender (kræver en GitHub-konto). Du kan også kopiere teksten.

Spillet sender aldrig noget af sig selv. Sagen indeholder din tekst, spillets navn og – hvis du lader fluebenet stå – version, browser og antal spillere. Aldrig navne, aldre eller point.

## Kilder og fakta

Faktaspørgsmål (tal, rekorder, geografi, sprog, love og færdselsregler) er kontrolleret mod skriftlige kilder: mindst to uafhængige kilder pr. punkt, og for love selve lovteksten. Fejl kan stadig forekomme, og love ændres. Mener du, et svar er forkert, så brug 💬 i spillet og skriv gerne kilden.

Kvaliteten holdes også under lup automatisk: `tools/kvalitet.js` gennemgår puljerne for tomme tekster, dubletter, svar der står i spørgsmålet, skæve citationstegn, HTML-rester og tal uden for rimelige grænser — og kan med `--sprog` køre teksten gennem LanguageTool for stave- og grammatikfejl. Rapporten ligger i [docs/kvalitetsrapport.md](docs/kvalitetsrapport.md), og CI laver en ny ved hver ændring.

## Kendte begrænsninger

- Afprøvet i Chromium på pc. Telefon, tablet og Home Assistant-appen er ikke gennemtestet.
- Den automatiske sværhedsgrad gælder kun børn; voksenspørgsmålene har ingen sværhedsgrader.
- Der er færrest børnespørgsmål til 3–5 år og 11–13 år.
- Almindeligt spil foregår på én skærm; fælles rum kan synkronisere mellem telefoner.
- Grænsefladen findes på dansk og engelsk. 13 spil har engelsk indhold; resten er kun på dansk.
- Sensoren og blueprintet er testet som kode og YAML, men ikke i en kørende Home Assistant endnu.
  Musikafspilning kræver, at browseren har fået et klik (det gør «Start spil»).
- Oplæsning bruger de stemmer, enheden har. Mangler der en dansk stemme, bliver udtalen derefter.

## ☕ Støt projektet

Hyggespil er gratis og uden reklamer. Er det blevet en fast del af jeres spilleaftener, kan du give
en kop kaffe:

<p><a href="https://buymeacoffee.com/i8B3Mn5"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width="217"></a></p>

## Nyheder

<!-- nyheder:start -->
### 0.2.176 – 2026-12-24

**Tilføjet**
- **1670 nye spørgsmål og kort** fordelt på: Hvad hører ikke til? (155), Hvad ville du helst? (børn) (115), t1tal (108), t1rak (108), t1est (108), t1proc (108), t1sans (108), t1ur (108), t1bog (108), Sandt eller falsk (børn) (89), Hvilket dyr er jeg? (87), Børnegåder (85), Tæl og gæt (84), t1reg (81), Børnequiz (35), Sandt eller falsk (10), Byer (10), Tal & gæt (8), Find løgnen (8), Hvad skete først? (8), Mærkelige ord (8), Hvilket sprog? (8), ftl_cykel (8), ftl_bil (8), ftl_fod (8), ftl_andre (8), Skøre rekorder (8), Hvem/hvad er jeg? (7), Love & regler (7), Hellere end (6), Jeg har aldrig (6), Mest sandsynlig (6), Udfordringer (6), Gæt og vis (6), Dybe samtaler (6), Destination (6), Forbudte ord (5), Gør som dyret (4), Mest sandsynlig (børn) (4), Stormester (4), zip (2), Dalgona (2), Dystre valg (2), Hvem i familien? (2), Ord og rim (2).
- [kritisk] Rettelser: værktøjslinje og engelsk oversættelse i True/False og indstillinger
- Nye spørgsmål: 1670
- Beskrivelser: internationalt hygge-selskabsspil med dansk og engelsk sektion
- Nye spørgsmål: 1670
- Nye spørgsmål: 1670
- Nye spørgsmål: 1670
- Nye spørgsmål: 1615
- Privatlivspolitik: TwelveTesters SDK i Android-builds til lukket test
- Nye spørgsmål: 1410
- Nye spørgsmål: 1338
- Nye spørgsmål: 1313
- Nye spørgsmål: 557
- Nye spørgsmål: 406
- Nye spørgsmål: 136
- Nye spørgsmål: 79
- Nye spørgsmål: 79

### 0.2.175 – 2026-12-22

**Tilføjet**
- **15786 nye spørgsmål og kort** fordelt på: Tæl og gæt (812), t1reg (799), Børnequiz (768), Hvilket dyr er jeg? (686), t1proc (675), Sandt eller falsk (børn) (662), t1tal (659), t1est (648), t1sans (648), t1ur (648), t1bog (648), t1rak (644), Hvad ville du helst? (børn) (607), Børnegåder (603), Hvad hører ikke til? (600), Gør som dyret (233), Mest sandsynlig (børn) (230), Ord og rim (218), Gæt og vis (børn) (161), ftl_bil (77), provw (75), musdk (72), ftl_fod (71), Love & regler (71), tf_en (70), serier (70), odd_en (69), film90 (69), mus00 (68), num_en (67), gamingquiz (67), ftl_andre (67), Hvem i familien? (66), film80 (66), ordsplit (65), Stormester (64), langst (64), ftl_cykel (63), Hvad skete først? (62), spilnavn (62), riddle_en (61), bmgp (61), film00 (61), riddle (60), who_en (60), taboo_en (60), never_en (60), Ordsprog (60), cifsym (60), cifvine (60), cifbrl (60), cifmors (60), ordlav (60), rim (60), International fodbold (60), Dansk fodbold (60), Dansk reality (60), mus60 (60), mus80 (60), mus10 (60), film10 (60), filmdk (60), harry (60), disney (60), roller (60), julefilm (60), julesjov (60), gamingleg (60), cifspjl (59), cifked (59), ordkaede (59), omvendt (59), staveling (59), Græker eller sygdom (59), mus70 (59), mgp (59), gaminghistorie (59), Dystre valg (58), julequiz (58), Dalgona (57), Destination (56), musma (56), deep_en (52), Skøre rekorder (52), rather_en (51), cifcaes (51), mus90 (51), likely_en (50), cifcol (50), ordtrappe (50), stavboks (50), cult (50), julekalender (49), julesange (49), Find løgnen (43), Mærkelige ord (33), Hellere end (21), Jeg har aldrig (21), Mest sandsynlig (21), Udfordringer (21), Gæt og vis (21), Dybe samtaler (21), Forbudte ord (20), Byer (19), Hvilket sprog? (16), Sandt eller falsk (14), Hvem/hvad er jeg? (13), Tal & gæt (12), zip (11), tl_en (1).
- Nye spørgsmål: 15786
- Nye spørgsmål: 15085
- Nye spørgsmål: 14979
- Nye spørgsmål: 14307
- Nye spørgsmål: 13948
- Nye spørgsmål: 13948
- Nye spørgsmål: 13867
- Nye spørgsmål: 13321
- Nye spørgsmål: 13243
- Nye spørgsmål: 12685
- Nye spørgsmål: 12353
- Nye spørgsmål: 12299
- Nye spørgsmål: 11701
- Nye spørgsmål: 11542
- Nye spørgsmål: 11004
- Nye spørgsmål: 10705
- Nye spørgsmål: 10607
- Nye spørgsmål: 9707
- Retter antal i README
- Opdaterer antal i README
- Præcisér privatlivspolitik for Play-udgaven
- Indlæs app-flag og skjul voksenkort i butiksudgave
- Privatlivspolitik med AdMob
- Nye spørgsmål: 8768
- Nye spørgsmål: 8302
- Nye spørgsmål: 7685
- Nye spørgsmål: 6888
- Nye spørgsmål: 6347
- Nye spørgsmål: 5997
- Nye spørgsmål: 4931
- Nye spørgsmål: 4497
- Nye spørgsmål: 4011
- Nye spørgsmål: 2627
- Nye spørgsmål: 2023
- Nye spørgsmål: 1727
- Nye spørgsmål: 595
- Nye spørgsmål: 397
- Nye spørgsmål: 186
- Ret udgivelsesworkflow
- Tastatur og ugentlig kadence

### 0.2.174 – 2026-12-15

**Tilføjet**
- **190 nye spørgsmål og kort** fordelt på: who_en (10), rather_en (10), never_en (10), likely_en (10), Dalgona (10), cifbrl (10), cifcol (10), cifcaes (10), cifspjl (10), ordtrappe (10), stavboks (10), International fodbold (10), Dansk reality (10), mus60 (10), mus00 (10), musma (10), harry (10), gamingquiz (10), cult (10).
- Nye spørgsmål: 190

### 0.2.173 – 2026-12-15

**Tilføjet**
- **2 nye spørgsmål og kort** fordelt på: zip (2).
- Nye spørgsmål: 2

### 0.2.172 – 2026-12-15

**Tilføjet**
- **199 nye spørgsmål og kort** fordelt på: ftl_andre (20), riddle (10), tf_en (10), taboo_en (10), deep_en (10), Dystre valg (10), Ordsprog (10), cifsym (10), cifvine (10), cifmors (10), cifked (10), ordsplit (10), omvendt (10), rim (10), roller (10), julesjov (10), spilnavn (10), gamingleg (10), julefilm (9).
- Nye spørgsmål: 199

### 0.2.171 – 2026-12-14

**Tilføjet**
- **206 nye spørgsmål og kort** fordelt på: Skøre rekorder (20), film80 (19), Hvad skete først? (10), riddle_en (10), Hvem i familien? (10), provw (10), ordkaede (10), langst (10), staveling (10), Græker eller sygdom (10), Dansk fodbold (10), mus80 (10), musdk (10), serier (10), julequiz (10), cult (10), film90 (9), film00 (9), gamingquiz (9).
- Nye spørgsmål: 206
- Noter til HA-workflow
- Ret HA-workflow til Python 3.14

### 0.2.170 – 2026-12-14

**Rettet**
- **Spørgsmålspuljerne er igen ren, læsbar JavaScript.** Alle 35 puljefiler ligger nu som almindelige scripts i `www/` – uden `hs-krypto.js`, uden `eval` og uden `.bak2`-filer. Det var et krav fra HACS, og et nyt CI-tjek fejler, hvis kryptering eller `eval` dukker op igen. Natjobbet skriver også direkte i den læsbare fil, så næste kørsel ikke ruller det tilbage.
- **Sikkerhed i fælles rum.** Alle værdier, der kommer fra rumtjenesten eller ntfy.sh – spillernavne, point, svarmuligheder, private kort og rumkoder – bliver nu escapet, før de vises. Det lukker en mulig HTML-/script-injektion i Home Assistants eget domæne.
- **README findes nu på engelsk som hovedside** med en dansk udgave i `README.da.md`. Begge opdateres automatisk med version, tællinger og downloadtal; den danske udgave har fortsat hele nyhedslisten.
- **Daglig Home Assistant-kompatibilitet.** En ny GitHub Action tester hver dag integrationen mod mindstekravet, nyeste stabile Home Assistant og nyeste beta, kører hassfest mod udviklingsbranchen og HACS-valideringen og opsummerer relevante breaking changes fra de nyeste HA-udgivelser.
- Rene puljer, sikker rumvisning og engelsk README
- Nye spørgsmål: 115

### 0.2.169 – 2026-12-14

**Tilføjet**
- **146 nye spørgsmål og kort** fordelt på: film10 (23), julesange (23), disney (20), ftl_cykel (20), rather_en (10), never_en (10), cifcaes (10), Dansk reality (10), musma (10), harry (10).
- Nye spørgsmål: 146

Ældre versioner (beta) og hele historikken: [CHANGELOG.md](CHANGELOG.md) · [alle udgivelser](https://github.com/allanpersson/hyggespil/releases)
<!-- nyheder:end -->

## Spørgsmålspuljer som ren JavaScript

Spørgsmål, svar og forklaringer ligger som **ren, læsbar JavaScript** i repositoryet (`www/*.js`) og
indlæses som almindelige scripts – uden kryptering, obfuskering eller `eval`. Det er bevidst:
alt, der installeres af Marketplace/HACS, skal kunne læses direkte i repositoryet.

Kilder og forklaringer kan stadig læses i [`docs/`](docs/) — fx
[kilder til fodboldquizzerne](docs/kilder-fodbold.md) og
[kilder til græker/sygdom](docs/kilder-graeker-sygdom.md).

## Udvikling

### Udgivelser og ændringslog

Udgivelser laves af CI, når spillets filer ændrer sig. For at få de rigtige noter med **i selve
udgivelsen** (i stedet for bagefter) skrives de i [`docs/udgivelsesnoter.md`](docs/udgivelsesnoter.md),
inden ændringen pushes. CI bruger dem som afsnit i `CHANGELOG.md`, i README og som udgivelsesnote på
GitHub og tømmer derefter filen. Er filen tom, bruges commit-beskederne.

**Udgivelseskadence:** kritiske ændringer (Python-kode i integrationen, sikkerhedsrettelser eller commits markeret `[kritisk]`/`[critical]`) udgives straks. Puljeudvidelser og andre ikke-kritiske ændringer samles og udgives højst **én gang om ugen** – mindst syv dage mellem udgivelser.

### Home Assistant-kompatibilitet

En daglig GitHub Action tester integrationen mod den **mindst understøttede Home Assistant-version**, den **nyeste stabile udgivelse** og den **nyeste beta**. Den kører også **hassfest** mod Home Assistants udviklingsbranch og **HACS-valideringen**, så kommende breaking changes og ændringer i best practices bliver fanget, før de rammer brugerne. Relevante breaking-change-linjer fra de nyeste Home Assistant-udgivelser opsummeres i workflow-kørslen.

Se [CONTRIBUTING.md](CONTRIBUTING.md). Tredjepartsindhold: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
