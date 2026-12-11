# Wortwege – Datenmodell (Issue #20, Phase 1)

Datei: `src/data/wortwege.json` (wird nach `/data/wortwege.json` kopiert). Prüfung: `npm test`.

- `straenge[]`: Sprachstränge (`de`, `en`, später weitere) mit geordneten `stufen[]` (`id`, `name`, `datierung`). Ein neuer Strang = ein neuer Eintrag hier plus `straenge.<id>` je Wort.
- `regeln[]`: Regelkatalog (`id`, `typ`, `name`, `kurz`, `hinweis`, `gilt.<strang>` = `ja|teilweise|nein`). Gemeinsame Grundlage für „Wortwege“ (Phase 2) und „Regelvergleich“ (Phase 3).
- `woerter[]`: `urform`, `bedeutung`, `kategorie`, `verifiziert`, `gemeinsam[]` (Stufen vor der Aufspaltung, z. B. Westgermanisch) und `straenge.<id>[]`. Jede Stufe: `stufe`, `form`, `regeln[]` (Regel-IDs, die auf dem Weg **zu** dieser Stufe wirken), `bedeutung`, `quelle`.

## Status
Alle Einträge sind Entwürfe (`verifiziert: false`, `quelle: null`). Vor Veröffentlichung jede Form und jede Regelzuordnung gegen Quellen prüfen (Phase 0). Keine Übernahme aus CC-BY-SA-Quellen.
