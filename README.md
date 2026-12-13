# Gecko BD — টিকটিকি ও তক্ষক

**MUSE PROJECT FACTORY Ω · Run #620 · 2026-12-13 (11:00 Asia/Dhaka slot)**

An offline, bilingual (English / বাংলা) field guide to the geckos of Bangladesh — the
*tiktiki* house geckos on your wall and the loud tokay (*tokkhak*). Identify what you
saw, learn why the "medicinal tokay" trade is a trap, log sightings, and take a quiz.

## Problem

House geckos are in almost every Bangladeshi home, yet people mix up the species,
fear them, or fall for illegal tokay-trade price stories. There was no small offline
Bangla-first guide that separates the five gekkonids Banglapedia lists for Bangladesh,
shows identification uncertainty honestly, and states the law plainly.

## Features

1. **Overview** — the 5-species picture, size-comparison bars (body+tail cm), cm↔inch converter, tokay-trade warning.
2. **Species guide** — 5 species (tokay, common house, yellow-bellied house, Brook's, Bowring's) with EN/বাংলা search, place filter, favourites.
3. **Identify** — place + call + skin + estimated length → ranked shortlist with reasons and an honesty disclaimer (house-gecko IDs often need scale/toe details).
4. **Coexist** — 6-point scored checklist; non-venomous facts; what to do if one is trapped indoors.
5. **Sightings log** — add/delete, `localStorage` only, strict JSON export/import, typed-`DELETE` erase.
6. **Quiz** — 10 verified questions, shuffled questions and options, best score persisted.

EN/বাংলা toggle persisted, Bengali digits in Bangla mode, zero network requests.

## Facts & sources (checked 2026-12-13)

- **Banglapedia, "Lizard"** — Bangladesh lizards: 18 species, 4 families; Gekkonidae list with sizes: *Gekko gecko* c. 20 cm, loud "tucktoo", tree holes/crevices; *H. bowringii* c. 11 cm, usually east of the Jamuna; *H. brookii* c. 14 cm, widely distributed; *H. flaviviridis* c. 20 cm, largest/heaviest house lizard, common in Rajshahi/Khulna/Barishal; *H. frenatus* c. 13 cm, yellowish, male loud call / female low "thik thik".
- **Dhaka University campus survey 2017–2020** (Dhaka Univ. J. Biol. Sci. 30(3), 2022) — *H. frenatus* most abundant reptile: 140 records, 40.82%.
- **Herpetological Bulletin 132 (2015)** — *H. flaviviridis* c. 180 mm, mainly insect-eating; Keraniganj record of it eating *H. frenatus* (c. 125 mm, exclusively nocturnal).
- **IUCN Red List** — tokay Least Concern (assessed 2017); **CITES Appendix II** — international trade under permit.
- **The Daily Star (17 June 2013)** — illegal tokay trade duping investors; WHO refuted medicinal value; trading/selling wild geckos punishable under the Wildlife (Protection and Safety) Act, 2012.
- Taxonomy caution shown in-app: *H. brookii* is a species complex (Mahony 2011 revision); modern lists may differ from Banglapedia's five.

No prices, shop names, hours, or phone numbers anywhere.

## Stack

Vanilla HTML/CSS/JS. No build step, no dependencies, no backend, no secrets.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install & run

```bash
git clone https://github.com/fahad3235/gecko-bd.git
cd gecko-bd
# open index.html in a browser, or:
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Environment

None. All state lives in the browser's `localStorage` (`gecko-lang`, `gecko-favs`,
`gecko-sightings`, `gecko-best`).

## Testing

```bash
node tests/run-tests.js   # 14 unit tests
node tests/smoke.mjs      # headless-Chrome smoke @1280 + @390 (needs cached Playwright headless_shell)
```

Real results: see `TEST_RESULTS.md` — 14/14 unit, 26/26 smoke, 0 page errors,
0 HTTP network requests, no horizontal overflow at either width.

## Deployment

Static site — GitHub Pages works as-is once the repository is public
(Settings → Pages → deploy from `main`, root). No environment variables.

## Limitations

- Species list follows Banglapedia's five gekkonids; current taxonomy (e.g. the
  *H. brookii* complex, additional *Hemidactylus* records) may revise it — the app
  says so rather than pretending certainty.
- Identification is a field shortlist, not a taxonomic determination.
- Sizes are "c." (circa) body+tail values from the cited source, not measurements of your animal.
- Sightings never leave the device; there is no sync or sharing.

## Status

PUBLISHED_WITH_LIMITATIONS if the repo is still private (Pages live only after the
owner flips it public); otherwise PUBLISHED_AND_VERIFIED. See the factory ledger for
the recorded status of run #620.
