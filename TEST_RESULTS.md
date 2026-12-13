# Test results — gecko-bd (run #620, 2026-12-13)

## Unit tests — `node tests/run-tests.js`
14/14 passed: 5 species/unique ids; Banglapedia sizes (20/11/14/20/13 cm);
bilingual fields complete; search (tokay/tiktiki/scientific/empty); place +
favourite filters; identify tokay (tree+loud+warty+20 cm), frenatus
(wall+thik+smooth+13 cm), flaviviridis (wall+smooth+20 cm) ranked first;
identify sorted; cm↔in converter; Bengali digits; sighting validation
(good/unknown-species/bad-date/blank-place/unknown-sp.); quiz integrity +
scoring (10/10 perfect, 0/10 blank); checklist + EN/BN i18n key parity.

## Headless-Chrome smoke — `node tests/smoke.mjs`
26/26 passed (13 checks × 1280px and 390px, raw CDP, cached headless_shell,
file://): title; 6 tabs; 5 size bars; converter 13 cm = 5.12 in; no horizontal
overflow; 5 species cards; search filters to 1; identify ranks tokay first;
sighting persisted to localStorage; quiz renders 10 questions; Bangla toggle
(তক্ষক + lang=bn); 0 page errors; 0 HTTP network requests.

No repairs needed; no app-logic bugs found by tests.
