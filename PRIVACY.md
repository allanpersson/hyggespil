# Privatlivspolitik for Hygge Games

**Gælder for:** Hygge Games til Home Assistant (HACS/Marketplace), Android-appen og kommende iOS-app.
**Sidst opdateret:** 23. december 2026

Hygge Games er et selskabsspil, der kører på din egen enhed. Der er ingen konto, og udvikleren indsamler ikke oplysninger om dig. Home Assistant-udgaven har ingen reklamer og ingen sporing. **Android-appen er gratis og indeholder annoncer fra Google AdMob** – se afsnit 4. Android-builds til lukket test indeholder også TwelveTesters SDK – se afsnit 5.

## 1. Dataansvarlig

Allan Persson (eneejer), Danmark.
Kontakt: brug **Security → Report a vulnerability** eller en åben sag i [github.com/allanpersson/hyggespil](https://github.com/allanpersson/hyggespil). Skriv ikke personlige oplysninger i en åben sag.

## 2. Hvilke oplysninger behandles lokalt

Alle spiloplysninger gemmes **kun lokalt** på den enhed, der spilles på (browserens `localStorage` i Home Assistant, eller appens lokale lager i Android/iOS).

| Oplysning | Formål | Forlader enheden? |
|---|---|---|
| Spillernavne, farver og alder | vise ture, tilpasse sværhedsgrad | Nej |
| Point, grupper og afbrudte spil | fortsætte en aften | Nej |
| Egne spørgsmål, som brugeren selv skriver | bruge egne kort | Nej |
| Indstillinger (tid, lyd, oplæsning, musik) | huske valgene | Nej |
| 🔞-kode (kun saltet SHA-256-kontrolsum) | låse voksensektionen | Nej |
| Aldersbekræftelse (fødselsår + tidspunkt) | sikre, at 🔞 kun åbnes af voksne | Nej |

Udvikleren modtager **ingen** af disse oplysninger. Der er ingen konto, ingen analyseværktøjer og ingen server hos udvikleren.

## 3. Netværk

- **Home Assistant-udgaven** henter kun spillets egne filer fra din egen Home Assistant-installation. Oplæsning kan valgfrit bruge Home Assistants lokale TTS-tjeneste.
- **Android- og iOS-appen** henter spillets filer fra appen og virker uden internet. Appen bruger internettet til:
  - **annoncer** fra Google AdMob (kun Android-appen), jf. afsnit 4, og
  - valgfri **fælles spil fra hver sin telefon**, hvor små, krypterede beskeder sendes gennem åbne ntfy-kompatible beskedtjenester (ntfy.mzte.de, ntfy.adminforge.de eller ntfy.sh). Indholdet krypteres med rumkoden, og der sendes kun et kaldenavn og et tilfældigt enheds-id. Uden et rum sendes intet, og
  - i **Android-builds til lukket test** TwelveTesters SDK (se afsnit 5).
- Eksterne links (fx GitHub) åbnes først i telefonens browser, når du selv trykker på dem.
- Spillet bruger ikke internettet til at hente spørgsmål, musik eller opdateringer under spil.

## 4. Annoncer i Android-appen

Android-appen er gratis og viser **annoncebannere fra Google AdMob**. Banneret vises kun på appens forside – ikke under selve spillet – og der vises ikke popup-annoncer eller videoannoncer.

Google og AdMob kan behandle oplysninger som:

- enheds-id'er, herunder Android **Advertising ID**,
- IP-adresse og grov, omtrentlig placering (by-/landsniveau),
- oplysninger om appen og din brug af den (fx visninger og klik på annoncer),
- diagnostik og fejloplysninger,
- samtykkevalg.

Formålet er at vise annoncer, måle deres effektivitet, forebygge svindel og forbedre tjenesten. Oplysningerne behandles af Google som selvstændig dataansvarlig/annoncepartner og kan deles med Googles annoncepartnere. Se:

- [Googles privatlivspolitik](https://policies.google.com/privacy)
- [Sådan bruger Google oplysninger fra apps, der bruger Google-tjenester](https://policies.google.com/technologies/partner-sites)

**Samtykke:** I EØS, Storbritannien og Schweiz vises en samtykkedialog fra Googles User Messaging Platform (UMP), før annoncer indlæses. Du kan til enhver tid ændre valget i appens privatlivsindstillinger, hvor Google tilbyder det, eller ved at nulstille/ændre dit annonce-id i telefonens indstillinger. Du kan også slå annoncer fra ved at fravælge personliggørelse eller ved at købe en fremtidig reklamefri version, hvis en sådan tilbydes.

**Børn:** Appen er ikke rettet mod børn under 13 som selvstændig målgruppe. Android-appen på Google Play indeholder ikke voksenafsnittet (18+); det er slået fra, og dets indholdsfiler er ikke med i Play-udgaven. I Home Assistant-udgaven er voksenafsnittet slået fra som standard og låst bag en aldersbekræftelse og en kode, som brugeren selv vælger. Annonceindholdet er begrænset til en passende aldersklassificering (PG).

**Home Assistant-udgaven** indeholder ingen annoncer og indlæser ikke AdMob.

## 5. TwelveTesters SDK i Android-builds til lukket test

Android-builds, der distribueres via Google Plays **lukkede testspor**, indeholder TwelveTesters Android SDK for at bekræfte, at testere har installeret appen og brugt den hver dag i den lukkede test. SDK'et fjernes igen før en produktionsudgivelse og findes ikke i Home Assistant-udgaven.

SDK'et sender følgende oplysninger over HTTPS til TwelveTesters ([twelvetesters.com](https://twelvetesters.com), drevet af Owais Ahmad, Storbritannien), som behandler dem for at levere installationsbekræftelse og check-ins:

- **ved appstart:** SDK-version, appens pakkenavn, versionsnavn og versionskode, om det er et debug- eller release-build, pakkenavnet på den butik, der installerede appen, og om enheden ser ud som en emulator (debug-builds sender også enhedens fabrikat, model og Android-version),
- **når en tester linker installationen med en engangskode:** pakkenavn, et tilfældigt tester-token oprettet på enheden og enhedens tidszone (TwelveTesters gemmer kun en envejs-hash af tokenet),
- **hver testdag:** pakkenavn, SDK-version, den lokale kalenderdag, de krævede og talte sekunder i forgrunden, om den daglige check-in blev gennemført, start- og sluttidspunkt samt enhedens fabrikat, model, Android-version, API-niveau og enhedstype (telefon eller tablet).

Formålet er udelukkende **appfunktionalitet**: at bekræfte rigtige installationer og registrere automatiske daglige check-ins til den lukkede test. SDK'et tager ikke skærmbilleder, optager ikke skærmen, sporer ikke berøringer og overvåger ikke andre apps, og det indsamler ikke reklame-id'er, Android-id'er, IMEI eller serienumre, kontakter, placering, personlige filer eller din Google-konto eller e-mail. Det kræver ingen yderligere køretidstilladelse; appens eksisterende internet-tilladelse bruges. TwelveTesters opbevarer oplysningerne, så længe udviklerens TwelveTesters-konto er aktiv, og fjerner dem fra aktive systemer ved kontosletning (backups udfases inden for 30–90 dage); se [TwelveTesters' privatlivspolitik](https://twelvetesters.com/privacy) og [siden om kontosletning](https://twelvetesters.com/account-deletion). Livscyklushændelser bliver på enheden og kan ryddes sammen med appens data. Testere kan også bruge check-ins med skærmbilleder i stedet.

## 6. Køb og støtte

Appen er gratis og har ingen betalte niveauer i denne version. Hvis du vælger at støtte udviklingen med et køb i Google Play eller App Store, håndteres betalingen af butikken. Udvikleren modtager kun butikkens samlede salgsrapport og **ingen** personlige oplysninger.

I Home Assistant-udgaven kan der være et link til en ekstern kaffe-side. Linket åbnes kun, hvis du selv trykker på det; der sendes ingen data fra spillet.

## 7. Børn og voksensektionen

Spillet kan bruges af familier. Home Assistant-udgaven indeholder også et afsnit for voksne (18+); det er slået fra som standard og kræver:

1. en udtrykkelig aldersbekræftelse (fødselsår) på enheden, og
2. en kode på 4–8 cifre, som brugeren selv vælger.

Android-appen på Google Play indeholder ikke voksenafsnittet. Der indsamles ingen oplysninger om børn. Aldersbekræftelsen gemmes kun på enheden og kan fjernes ved at rydde appens data eller afinstallere appen. Spillet er ikke rettet mod børn under 13 som selvstændig målgruppe i appbutikkerne.

## 8. Opbevaring og sletning

De lokale spiloplysninger ligger på din enhed, så længe du bruger spillet. Du sletter dem ved at:

- rydde appens data i telefonens indstillinger, eller
- afinstallere appen, eller
- i Home Assistant slette browserdata for den side, spillet kører på.

Der er ingen serverkopi hos udvikleren. Annoncedata hos Google slettes efter Googles egne frister og indstillinger; du kan administrere dit annonce-id i Android-indstillingerne.

## 9. Sikkerhed

Se `SECURITY.md` for en teknisk beskrivelse. Kort: appen har ingen filadgang, ingen eksekvering af ekstern kode og ingen backup af spillets data til skyen. 🔞-koden gemmes kun som en kontrolsum og kan nulstilles lokalt.

## 10. Dine rettigheder

Udvikleren behandler ikke personoplysninger om dig og har derfor ingen oplysninger at give indsigt i, rette eller slette. Har du spørgsmål til, hvordan spillet håndterer data på din enhed, er du velkommen til at skrive via GitHub. For behandling af annoncedata hos Google kan du kontakte Google eller klage til Datatilsynet.

## 11. Ændringer

Hvis politikken ændres, opdateres datoen øverst, og ændringen beskrives i `CHANGELOG.md`.
