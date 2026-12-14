### Rettet

- **Spørgsmålspuljerne er igen ren, læsbar JavaScript.** Alle 35 puljefiler ligger nu som almindelige scripts i `www/` – uden `hs-krypto.js`, uden `eval` og uden `.bak2`-filer. Det var et krav fra HACS, og et nyt CI-tjek fejler, hvis kryptering eller `eval` dukker op igen. Natjobbet skriver også direkte i den læsbare fil, så næste kørsel ikke ruller det tilbage.
- **Sikkerhed i fælles rum.** Alle værdier, der kommer fra rumtjenesten eller ntfy.sh – spillernavne, point, svarmuligheder, private kort og rumkoder – bliver nu escapet, før de vises. Det lukker en mulig HTML-/script-injektion i Home Assistants eget domæne.
- **README findes nu på engelsk som hovedside** med en dansk udgave i `README.da.md`. Begge opdateres automatisk med version, tællinger og downloadtal; den danske udgave har fortsat hele nyhedslisten.
- **Daglig Home Assistant-kompatibilitet.** En ny GitHub Action tester hver dag integrationen mod mindstekravet, nyeste stabile Home Assistant og nyeste beta, kører hassfest mod udviklingsbranchen og HACS-valideringen og opsummerer relevante breaking changes fra de nyeste HA-udgivelser.
