# 🃏 Hygge Games

Cozy party games for family and friends – in Home Assistant and as an Android app: quizzes, riddles, word games and challenges for one shared screen, with a growing English section and a dedicated Danish section. Play at home with the family or bring the game on the go.
The game runs locally inside your Home Assistant and needs no account or cloud. The optional shared-phone mode uses open ntfy-compatible message services – see “Privacy” below.

**🇩🇰 [Læs denne side på dansk](README.da.md)** · This is the English edition.

**Hygge** is the Danish tradition of being together at an easy pace – with no pressure to perform, time for each other, something good to eat and room to laugh. It is not about winning; it is about being together.

**Hygge Games** is built around exactly that: one screen, everyone can join in, and the time together matters more than the score.

**Developer:** Allan Persson · **License:** MIT <!-- version:start -->· **Version:** 0.2.181<!-- version:end -->

**Downloaded from GitHub:** <!-- downloads:start -->1,132<!-- downloads:end --> times

![The home screen with the game catalogue](docs/forside.jpg)

## Contents

<!-- tal:start -->99 games and 48,379 questions, tasks and cards<!-- tal:end -->, with a growing English section of 13 games and a dedicated Danish section with 90+ games. The interface is available in Danish and English.

| Group | Games |
|---|---|
| Guess & quiz | Bird, fish or in between · Closest guess · True or false · Find the lie · What happened first? · Weird records · Proverbs · Word wheel · Danish laws & rules · Greek or disease? · Danish football · International football · Danish reality TV |
| Mystery & brain teasers | Who did it? · Riddles · Who or what am I? |
| Party & play | Forbidden words · Charades · Would you rather · Most likely to… · Never have I ever… · Drink challenges · Taskmaster · Spin the bottle · S · P · K · Hangman · Acting charades |
| Hygge & depth | Deep conversations |
| Geography & words | Which country? · Pin the map (3D globe) · Postal code quiz · Strange words · Which language? · Destination: where are we? |
| Traffic law | Car · Bicycle · Pedestrian · All road users |
| Games from around the world | Shiritori · Yut Nori · Suit Jawa · Shagai · Inuit winter games · Lotería |
| Death games | Red light, green light · The glass bridge · Marbles: odd or even · Dalgona challenges · Grim choices · Who in the family? |
| Kids & teens | Which animal am I? · Act like the animal · Kids’ riddles · Kids’ quiz · Kids’ charades · Words and rhymes · What would you rather? · True or false (kids) · What doesn’t belong? · Count and guess · Most likely (kids) |
| Cipher games | The Zodiac glyphs · The grid cipher · The dot cells · The colours · The Morse pipes · Caesar’s letter · Mirror writing · The letter chain |
| Word games | Make words · Word chain · Word ladder · Split the word (hidden) · Backwards · Rhymes · Longest word · Spelling box · Spelling bee · Word hunt |
| Numbers & maths | What’s my number? · Mental maths · Number sequence · Estimate · Percentages · The senses test · Clock & time · Letter values |
| Christmas | Christmas quiz · Christmas calendar quiz · Christmas songs · Christmas films · Christmas fun |
| Gaming | Gaming quiz · Console quiz · Which game? · Gaming history · Gaming challenges |
| Random | Everything at once · Random kids’ game |
| Music quiz | 60s · 70s · 80s · 90s · 00s · 10s · Danish only · MGP · Children’s MGP |
| Film quiz | 80s · 90s · 00s · 10s · Danish film · Harry Potter · K-pop Demon Hunters · Disney · Who played the role? |
| Series | Series quiz |
| Adults only 🔞 | Romance · Sexy challenges · Limitless · Intimate questions · Never have I ever 🔞 · Random 🔞 |

**New games** are shown as **“Coming soon”** until the pool has more than 50 questions. That is the default for new games.

**Age limits:** “Grim choices” and “Who in the family?” are **18+**. They appear automatically when every player under Players is 18 or older – and are hidden if even one player is younger. If no age is given, the player is treated as an adult.

**Music Assistant:** “Listen and guess” (under Music quiz) plays a clip of a song and lets you guess the artist. It requires **Music Assistant** to be installed in Home Assistant and a speaker selected under ⚙ → Music Assistant. Without it, the game shows an explanation instead of starting.

Also included: points and standings, groups with a running score from evening to evening, and the option to continue an interrupted game.

![A game in progress – 💬 in the top right is the feedback button](docs/spil.jpg)

### ⏱️ Timers, fast answers and tension in the light

The settings box opens **the first time you start a game** – after that your choices are remembered, and you reopen it with **⚙** in the game bar:

- **What should the settings apply to?** – choose **Only “game name”** or **All games**. A game can have its own time and music while the rest follows the shared choices. Choosing “All games” removes the game’s own setup.

- **Time per question** – none, 30, 45, 60, 90, 120 seconds or your own time. The countdown is shown at the bottom right with a ring that changes from blue to yellow to red; at zero it beeps and flashes. It is not used in the board, dice and 3D games, where a time per question makes no sense.
- **Extra points for a fast answer** – 0–3 points if the answer arrives within the chosen number of seconds (default 10). Points are awarded once per player per question.
- **Tension music** – **the default is “Ticking clock” for the last 20 seconds**. Choose between **12 built-in drama and quiz sounds** (deep tension, danger ahead, ticking clock, slow clock, heartbeat, war drums, drama sting, cinematic whoosh, wrong answer, victory, fanfare and “time is up”), your own sound file (max 8 MB) or **No music**. The sound plays during the last seconds of the countdown (the number can be changed), and **🎵/🔇** in the game bar turns it on and off mid-game. While reading aloud, the music is lowered – it continues, but you can hear the question. See [docs/lyd.md](docs/lyd.md) (including credits and licences).
- **Read aloud** – by default the question is read aloud on **the device you are playing on** (phone, tablet or TV). In the **Home Assistant app** the browser voice is not available; choose the phone’s Companion app under **📱 Read aloud on the phone** – then the phone speaks while the light automation keeps running. If you prefer a Home Assistant speaker, choose a TTS voice and a speaker under “Read aloud via a Home Assistant speaker instead”. **🔊** in the game bar reads again. See [docs/oplaesning.md](docs/oplaesning.md).

The choices are remembered for next time.

**Sound and light at the same time:** music, beeps and read-aloud play on the device running the game, and the light is controlled separately by `sensor.hyggespil_spil` in Home Assistant. The two can therefore be used at the same time – the automation hears neither the music nor the reading.

### 📱 Android app

There is also a **sideload Android app**: [allanpersson/hyggespil-android](https://github.com/allanpersson/hyggespil-android/releases/latest).
It contains the game files and works without Home Assistant; Home Assistant features (lights, shared rooms, sensor) require the panel.

#### 🧠 Expert questions

Every pool must have **at least 5 questions at Mensa/Einstein level** for the sharpest children and adults.
They are marked with `niveau: "ekspert"` (or `"ekspert"` as the fifth item in multiple-choice tasks), so they can be selected and counted separately. `docs/ekspertstatus.json` shows how many each pool has and which are missing. The nightly `ekspert` job fills the gaps with source-checked questions.

#### Playing together from separate phones

One phone (or tablet/TV) is the **board** where the game runs. The other phones can join in:

1. Press **📱** in the game header → **New room**. The host gets a four-part code, e.g. `4821`.
2. The others open Hygge Games on their own phone, press **📱 → Join**, enter the code and their name.
3. Their phone now shows a large **“I KNOW IT!”** button. When someone presses it, the board shows the order (1, 2, 3 …) and beeps, so you can award points to the fastest.
4. **Clear the list** between questions.

Everything goes through Home Assistant’s own connection – no external server, no account. The room lives in `sensor.hyggespil_spil` as the attributes `rum`, `rum_aktiv` and `rum_buzzere`, so it can be used in your own automations. The `hyggespil.rum` service can also be called manually (`opret`, `deltag`, `forlad`, `buzz`, `ryd`, `luk`, `start`, `svar`, `naeste`, `afslut`).

**From separate phones without Home Assistant:** the shared-room mode (`rum-online.js`) connects the phones through open **ntfy-compatible** message services (ntfy.mzte.de, ntfy.adminforge.de or ntfy.sh). This only happens when you create or join a room yourself; the content is encrypted with the room code, so the service only sees encrypted text, and only a nickname and a random device ID are sent – no account, email or phone number. Without a room nothing is sent, and ordinary one-screen play is completely local.

**Shared quiz with your own screen (beta):** the host chooses a pool and presses **Start round**. Every participant then gets the question on their own phone, and the turn passes around:

- Only the player whose turn it is can press an answer – the others see “It is X’s turn”.
- The correct answer is kept **only on the server** until the round is revealed, so nobody can cheat by looking at the sensor.
- The points are shown on every screen, and the host presses **Next question**. Each phone remembers which player it is, so questions and points always land in the right place.
- Free-text answers (e.g. riddles) are typed into an answer field, and the unit (e.g. km, kg or metres) is shown on the question and with the correct answer.
- In **Closest guess** and **Bird, fish or in between** everyone guesses at the same time from their own phone. When everyone has guessed – or the host presses **Reveal now** – the correct answer is shown and the closest guess scores a point.

#### Sensor and automations

The integration creates **`sensor.hyggespil_spil`** (`klar` / `spiller` / `slut`) with the attributes `spil`, `spil_navn`, `spillere`, `sekunder`, `tid`, `urgency` (0 → 1), `puls` (0 → 1), `musik` and `opdateret`. It updates about once per second while a game is being played, and the event `hyggespil_spil_status` is also sent. The `hyggespil.status` service can be called manually from Developer Tools.

**Blueprint** “Hygge Games – tension in the light” makes the light pulse like a heartbeat: both the speed and the difference between dim and bright light increase as the time runs out. Import it under **Settings → Automations & scenes → Blueprints → Import blueprint**:

```
https://github.com/allanpersson/hyggespil/blob/main/blueprints/automation/hyggespil/spaending.yaml
```

Example of your own automation (brightness controlled by the pulse):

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
            entity_id: light.living_room
          data:
            brightness_pct: "{{ (15 + 85 * state_attr('sensor.hyggespil_spil','puls') | float(0)) | round(0) }}"
            rgb_color: [255, 60, 90]
        - delay:
            milliseconds: >-
              {{ (1000 - 800 * state_attr('sensor.hyggespil_spil','urgency') | float(0)) | round(0) }}
```

All details, the attribute list and more examples: [docs/spaending.md](docs/spaending.md).

### Children and age
Enter the players’ ages under **👥 Players**. Then:

- Every child (up to and including 14) gets questions at their own level. If an 8-year-old plays against a 4-year-old, they each get their own round.
- The level follows along: 4 correct out of the last 5 answers makes the questions harder; at most 1 correct out of 5 makes them easier.
- Children and adults in the same group alternate between children’s rounds and adult rounds.
- If there is a player under 18, 🔞 is not shown at all. Adult games that cannot be adapted for children are placed at the bottom and dimmed.

### 🔞 section
The section is hidden until you unlock it with **a code you choose yourself** (4–8 digits) the first time on each device.
There is no shared code. The code is not stored in plain text – only as a checksum in the browser on the device – and can be reset there.

Note: the code hides the section in the game, but the texts are in the game files like all other content. See [SECURITY.md](SECURITY.md).

## Installation

Requires Home Assistant 2024.12 or newer.

1. Open **Marketplace** (in older versions: **HACS**) and add this repository as a custom repository:
   `https://github.com/allanpersson/hyggespil` – type **Integration**.
2. Find **Hygge Games** and download the latest version (`0.2.3` or later). There are no prereleases – Marketplace shows the latest regular release.
3. Restart Home Assistant.
4. Go to **Settings → Devices & services → Add integration** and choose **Hygge Games**.

**Hygge Games** then appears in the sidebar, and the `sensor.hyggespil_spil` sensor shows up.

New version? It is published automatically when the game content or code changes (daily in the morning), as a regular `x.x.x` release with the zip file Marketplace uses. You download it the same way again.

If the download fails for you (e.g. “no usable manifest.json”), follow the [installation troubleshooting guide](docs/installation-fejl.md).

**Without Marketplace/HACS:** download `hyggespil.zip` from the [latest release](https://github.com/allanpersson/hyggespil/releases/latest), unpack it into `config/custom_components/hyggespil/` (so `manifest.json` is directly in that folder), restart, and add the integration as in step 4.

If you want the game on a dashboard, you can use a webpage card with the address `/hyggespil_files/hs.html`.

## First time you open the game

A welcome window asks you to choose your own 🔞 code (4–8 digits) and shows two pre-created players (Player 1 and Player 2) in the Standard group. You can change names, ages and the number of players right away. Nothing from the developer’s own game – no names, points, answered questions or saved games – is included in the installation.

## Privacy

- Player names, ages, points, groups and your own questions are stored only in the browser on the device you play on. There is no account and no server other than your own Home Assistant.
- Tension music is also stored only on the device (in the browser’s IndexedDB) and is not uploaded.
- The game state (game, seconds, pulse) is sent only to your own Home Assistant through the `hyggespil.status` service – never outside your home.
- **The exception is shared play from separate phones:** when you create or join an online room yourself (e.g. from the Android app), small messages go through open **ntfy-compatible** message services (ntfy.mzte.de, ntfy.adminforge.de or ntfy.sh). The content is encrypted with the room code, so the service only sees encrypted text, and only a nickname and a random device ID are sent – no account, email or phone number. Without a room nothing is sent.
- During ordinary play the game fetches nothing from the internet: no fonts, statistics or ads.
- The game files are under `/hyggespil_files/` in your Home Assistant and, like files in `/local/`, can be read without login by anyone who can reach your Home Assistant. The files contain only the game itself, no information about you.

More in [SECURITY.md](SECURITY.md).

## Feedback

Every game has a **💬** button. Describe what is wrong or could be better, and press **Open issue on GitHub**: a pre-filled issue opens in this repository that you send yourself (requires a GitHub account). You can also copy the text.

The game never sends anything by itself. The issue contains your text, the game name and – if you leave the checkbox ticked – the version, browser and number of players. Never names, ages or points.

## Sources and facts

Factual questions (numbers, records, geography, languages, laws and traffic rules) are checked against written sources: at least two independent sources per item, and for laws the legal text itself. Mistakes can still occur, and laws change. If you believe an answer is wrong, use 💬 in the game and include the source if you can.

Quality is also monitored automatically: `tools/kvalitet.js` reviews the pools for empty texts, duplicates, answers that appear in the question, curly quotation marks, HTML remnants and numbers outside reasonable limits – and with `--sprog` it can run the text through LanguageTool for spelling and grammar errors. The report is in [docs/kvalitetsrapport.md](docs/kvalitetsrapport.md), and CI creates a new one on every change.

## Known limitations

- Tested in Chromium on a PC. Phone, tablet and the Home Assistant app are not fully tested.
- The automatic difficulty only applies to children; adult questions have no difficulty levels.
- There are fewest children’s questions for ages 3–5 and 11–13.
- Ordinary play happens on one screen; shared rooms can synchronise between phones.
- The interface is available in Danish and English. 13 games have English content; the rest are Danish-only.
- The sensor and the blueprint are tested as code and YAML, but not yet in a running Home Assistant.
  Music playback requires the browser to have received a click (which “Start game” does).
- Read-aloud uses the voices the device has. If a Danish voice is missing, the pronunciation follows.

## ☕ Support the project

Hygge Games is free and without ads. If it has become a regular part of your game nights, you can buy a coffee:

<p><a href="https://buymeacoffee.com/i8B3Mn5"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" width="217"></a></p>

## News

See [CHANGELOG.md](CHANGELOG.md) for the full, always-current changelog (in Danish) and the [releases page](https://github.com/allanpersson/hyggespil/releases) for every release.

## Question pools as plain JavaScript

Questions, answers and explanations are stored as **plain, readable JavaScript** in the repository (`www/*.js`) and loaded as ordinary scripts – without encryption, obfuscation or `eval`. This is deliberate: everything installed by Marketplace/HACS must be readable directly in the repository.

Sources and explanations can still be read in [`docs/`](docs/) – for example [sources for the football quizzes](docs/kilder-fodbold.md) and [sources for Greek/disease](docs/kilder-graeker-sygdom.md).

## Development

### Releases and changelog

Releases are made by CI when the game files change. To get the right notes **into the release itself** (instead of afterwards), write them in [`docs/udgivelsesnoter.md`](docs/udgivelsesnoter.md) before pushing the change. CI uses them as a section in `CHANGELOG.md`, in the Danish README and as the release note on GitHub, then clears the file. If the file is empty, the commit messages are used.

**Release cadence:** critical changes (Python integration code, security fixes or commits marked `[kritisk]`/`[critical]`) are released immediately. Pool expansions and other non-critical changes are batched and released at most **once a week** – at least seven days between releases.

### Home Assistant compatibility

A daily GitHub Action tests the integration against the **minimum supported Home Assistant version**, the **latest stable release** and the **latest beta**, and runs **hassfest** against Home Assistant’s development branch plus the **HACS** validation. This catches upcoming breaking changes and changes to integration best practices before they reach users. Relevant breaking-change lines from the latest Home Assistant releases are summarised in the workflow run.

See [CONTRIBUTING.md](CONTRIBUTING.md). Third-party content: [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
