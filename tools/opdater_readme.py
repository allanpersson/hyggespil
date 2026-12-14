"""Holder README opdateret med version, tællinger og ændringslog.

- README.md er den engelske hovedside.
- README.da.md er den danske udgave med de samme tal og den fulde nyhedsliste.
- Versionen kommer fra custom_components/hyggespil/manifest.json.
- «Nyheder» i den danske README kommer fra CHANGELOG.md (nyeste først).
  Den engelske README linker til changeloggen i stedet for at oversætte den.

Kør:
    python tools/opdater_readme.py          # skriv ændringerne i begge README-filer
    python tools/opdater_readme.py --tjek   # fejl, hvis en README ikke er i sync (bruges i CI)
"""
import json
import os
import re
import sys

ROD = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
README_EN = os.path.join(ROD, "README.md")
README_DA = os.path.join(ROD, "README.da.md")
MANIFEST = os.path.join(ROD, "custom_components", "hyggespil", "manifest.json")
CHANGELOG = os.path.join(ROD, "CHANGELOG.md")
ANTAL_VERSIONER = 8

VERSION_START = "<!-- version:start -->"
VERSION_SLUT = "<!-- version:end -->"
NYHEDER_START = "<!-- nyheder:start -->"
NYHEDER_SLUT = "<!-- nyheder:end -->"
TAL_START = "<!-- tal:start -->"
TAL_SLUT = "<!-- tal:end -->"
DOWNLOAD_START = "<!-- downloads:start -->"
DOWNLOAD_SLUT = "<!-- downloads:end -->"
ANTAL_JSON = os.path.join(ROD, "docs", "antal.json")
REPO = "allanpersson/hyggespil"


def downloads() -> int | None:
    """Summen af downloadede hyggespil.zip-filer på alle udgivelser."""
    import urllib.request

    token = os.environ.get("GH_TOKEN") or os.environ.get("GITHUB_TOKEN")
    hoved = {"Accept": "application/vnd.github+json", "User-Agent": "hyggespil"}
    if token:
        hoved["Authorization"] = "Bearer " + token
    total = 0
    try:
        for side in range(1, 11):
            req = urllib.request.Request(
                f"https://api.github.com/repos/{REPO}/releases?per_page=100&page={side}", headers=hoved)
            with urllib.request.urlopen(req, timeout=20) as svar:
                udgivelser = json.load(svar)
            if not udgivelser:
                break
            for u in udgivelser:
                for a in u.get("assets", []):
                    if a.get("name") == "hyggespil.zip":
                        total += int(a.get("download_count") or 0)
            if len(udgivelser) < 100:
                break
        return total
    except Exception as fejl:  # netværk/ratelimit: behold det tal, der står
        print(f"kunne ikke hente downloadtal: {fejl}")
        return None


def antal() -> dict:
    """Antal spil og spørgsmål, talt op af tools/antal.js (samme som i spillet)."""
    import subprocess
    p = subprocess.run(["node", os.path.join(ROD, "tools", "antal.js")],
                       capture_output=True, text=True)
    if p.returncode != 0:
        raise SystemExit("FEJL: tools/antal.js kunne ikke tælle spillet:\n" + (p.stderr or p.stdout))
    return json.load(open(ANTAL_JSON, encoding="utf-8"))


def tal_linje(sprog: str) -> str:
    t = antal()
    spil = t["spil"]
    if sprog == "en":
        return f"{spil} games and {t['spoergsmaal']:,} questions, tasks and cards"
    kort = f"{t['spoergsmaal']:,}".replace(",", ".")
    return f"{spil} spil og {kort} spørgsmål, opgaver og kort"


def version() -> str:
    return str(json.load(open(MANIFEST, encoding="utf-8"))["version"])


def afsnit() -> list[tuple[str, str, list[str]]]:
    """Del CHANGELOG i (version, dato, linjer) pr. «## version - dato»."""
    tekst = open(CHANGELOG, encoding="utf-8").read().replace("\r\n", "\n")
    dele = re.split(r"^## ", tekst, flags=re.M)[1:]
    ud = []
    for del_ in dele:
        linjer = del_.split("\n")
        hoved = linjer[0].strip()
        m = re.match(r"([0-9][^\s]*)\s+[–-]\s+(.+)$", hoved)
        if not m:
            continue
        ud.append((m.group(1), m.group(2).strip(), [l.rstrip() for l in linjer[1:]]))
    return ud


def ryd(linjer: list[str]) -> str:
    """Fjern tomme linjer i toppen/bunden, behold formatering."""
    while linjer and not linjer[0].strip():
        linjer.pop(0)
    while linjer and not linjer[-1].strip():
        linjer.pop()
    return "\n".join(linjer)


def ønsket_indhold() -> tuple[str, str]:
    v = version()
    version_linje = f"· **Version:** {v}"
    dele = []
    stabile = [a for a in afsnit() if "-beta" not in a[0]]
    for navn, dato, linjer in stabile[:ANTAL_VERSIONER]:
        krop = ryd(linjer)
        krop = "\n".join(
            f"**{linje[4:].strip()}**" if linje.startswith("### ") else linje for linje in krop.split("\n")
        )
        dele.append(f"### {navn} – {dato}\n\n{krop}".strip())
    nyheder = "\n\n".join(dele)
    nyheder += ("\n\nÆldre versioner (beta) og hele historikken: [CHANGELOG.md](CHANGELOG.md) · "
                "[alle udgivelser](https://github.com/allanpersson/hyggespil/releases)")
    return version_linje, nyheder


def har_marker(tekst: str, start: str, slut: str) -> bool:
    return re.search(re.escape(start) + r".*?" + re.escape(slut), tekst, re.S) is not None


def udskift(tekst: str, start: str, slut: str, nyt: str, inline: bool = False) -> str:
    mønster = re.compile(re.escape(start) + r".*?" + re.escape(slut), re.S)
    if not mønster.search(tekst):
        raise SystemExit(f"FEJL: markerne {start} / {slut} findes ikke i README")
    erstatning = start + (nyt if inline else "\n" + nyt + "\n") + slut
    return mønster.sub(erstatning, tekst)


def opdater(fil: str, sprog: str, med_nyheder: bool, antal_dl: int | None) -> tuple[str, str, list[str]]:
    tekst = open(fil, encoding="utf-8").read()
    version_linje, nyheder = ønsket_indhold()
    ny = udskift(tekst, VERSION_START, VERSION_SLUT, version_linje, inline=True)
    ny = udskift(ny, TAL_START, TAL_SLUT, tal_linje(sprog), inline=True)
    if med_nyheder and har_marker(tekst, NYHEDER_START, NYHEDER_SLUT):
        ny = udskift(ny, NYHEDER_START, NYHEDER_SLUT, nyheder)
    if antal_dl is not None and har_marker(tekst, DOWNLOAD_START, DOWNLOAD_SLUT):
        tal_dl = f"{antal_dl:,}" if sprog == "en" else f"{antal_dl:,}".replace(",", ".")
        ny = udskift(ny, DOWNLOAD_START, DOWNLOAD_SLUT, tal_dl, inline=True)
    return tekst, ny


def hoved() -> None:
    tjek = "--tjek" in sys.argv
    antal_dl = None if tjek else downloads()
    filer = [(README_EN, "en", False), (README_DA, "da", True)]
    fejl = []
    opdateret = []
    for fil, sprog, med_nyheder in filer:
        if not os.path.exists(fil):
            if fil == README_DA:
                continue
            raise SystemExit(f"FEJL: {os.path.basename(fil)} findes ikke")
        tekst, ny = opdater(fil, sprog, med_nyheder, antal_dl)
        navn = os.path.basename(fil)
        if tjek:
            def blok(t: str, start: str, slut: str) -> str:
                m = re.search(re.escape(start) + r"(.*?)" + re.escape(slut), t, re.S)
                return re.sub(r"\s+", " ", m.group(1)).strip() if m else ""

            def nøgle(start: str, slut: str) -> str:
                m = re.search(re.escape(start) + r"(.*?)" + re.escape(slut), ny, re.S)
                return re.sub(r"\s+", " ", m.group(1)).strip() if m else ""

            for start, slut, felt in [
                (VERSION_START, VERSION_SLUT, "version"),
                (TAL_START, TAL_SLUT, "antal spil/spørgsmål"),
                (NYHEDER_START, NYHEDER_SLUT, "nyheder"),
            ]:
                if not har_marker(tekst, start, slut):
                    continue
                if blok(tekst, start, slut) != nøgle(start, slut):
                    fejl.append(f"{navn}: {felt}")
        elif ny != tekst:
            open(fil, "w", encoding="utf-8", newline="\n").write(ny)
            opdateret.append(navn)

    if tjek:
        if fejl:
            print("FEJL: README er ikke i sync (" + ", ".join(fejl) + ") – kør: python tools/opdater_readme.py")
            sys.exit(1)
        print(f"README er i sync (version {version()}, {tal_linje('en')} / {tal_linje('da')})")
        return

    if not opdateret:
        print(f"README er i sync (version {version()}, {tal_linje('en')})")
        return
    print(f"README opdateret: {', '.join(opdateret)} · version {version()} · {tal_linje('en')}")


if __name__ == "__main__":
    hoved()
