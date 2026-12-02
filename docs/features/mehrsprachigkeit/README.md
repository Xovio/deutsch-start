# Mehrsprachigkeit
**Stand:** 2026-12-02 · **Status:** live (uk, en)

## Zweck
Die App erklärt alles in der Sprache der Lernenden. Neue Erklärsprachen sollen ohne Umbau hinzukommen.

## Wie es funktioniert
- `Lang`-Typ und `LANGS` in `src/content/types.ts`. `Tr = Record<Lang, string>`: jeder Text in allen Sprachen.
- UI-Texte in `src/i18n.ts` (`t(lang, key)`), typgeprüft: fehlende Sprache = Compilerfehler.
- Inhalte (Module, Hilfe, Wissen) tragen `tr`-Objekte. `scripts/check-content.mjs` prüft, dass alle Sprachen vorhanden sind.
- `<html lang>` wird auf die gewählte Sprache gesetzt.

## Neue Sprache hinzufügen (z. B. Russisch `ru`)
1. `Lang` / `LANGS` in `types.ts` erweitern, `LANGS` in `scripts/check-content.mjs` ergänzen.
2. Alle Texte in `i18n.ts` übersetzen (der Compiler zeigt jede Lücke).
3. Alle `tr`/`note`/`title`/… in `src/content/*.json` ergänzen (die Inhaltsprüfung zeigt jede Lücke).
4. Sprache in `Onboarding.tsx` und `Settings.tsx` anbieten. `parseState` in `storage.ts` muss den neuen Code akzeptieren.
5. Bei RTL-Sprachen (Arabisch, Farsi): `dir="rtl"` setzen und Layout prüfen.

> Hinweis: Schritte 4 und 5 sind noch Code-Änderungen. Ziel laut CLAUDE.md: Sprachliste zentral ableiten, sodass nur noch Inhaltsdateien nötig sind.

## Noch nicht gegengelesen (Ukrainisch)
Neue ukrainische Texte werden hier und im Code mit `uk: NOCH NICHT GEGENGELESEN` markiert, bis eine Muttersprachlerin sie geprüft hat. Nach dem Gegenlesen hier streichen und den Code-Kommentar entfernen. Tabelle zum Gegenlesen: `npm run export-uk` (siehe [Ko-Design](../ko-design/README.md)).

| Seit | Wo | Texte |
|---|---|---|
| 2026-12-01 | `src/i18n.ts`, Block „Paket 1“ | `inAppTitle`, `inAppText`, `copyLink`, `linkCopied`, `gotIt`, `noStorage`, `offlineReady`, `shareApp`, `shareAppHint`, `shareAppText`, `shareFailed` |
| 2026-12-01 | `src/i18n.ts`, Block „Paket 2“ | `daysWithGerman`, `daysHint`, `canDoTitle`, `canDoSub`, `canDoNow`, `canDoUpcoming`, `canDoNone`, `usedInLife`, `usedInLifeHint` |
| 2026-12-01 | `src/content/m1–m5.json` | alle 19 `canDo.tr.uk` |
| 2026-12-01 | `src/i18n.ts`, Block „Paket 3“ | `missionLabel`, `missionHint`, `shareList`, `shareListHint`, `shareListHeader`, `cheatSheet`, `cheatSheetHint`, `textCopied`, `shareFailedText` |
| 2026-12-01 | `src/content/m1–m5.json` | alle 19 `mission.tr.uk` |
| 2026-12-01 | `src/i18n.ts`, Block „Paket 4“ | alle `plan*`-Texte, `notNow` |
| 2026-12-01 | `src/content/plan.json` | `action`, `reminderTitle`, alle `anchors` |
| 2026-12-01 | `src/content/m6.json`, `m7.json` | alle ukrainischen Texte (Einträge, Hinweise, Dialoge, „Gut zu wissen“, canDo, mission) |
| 2026-12-01 | `src/content/help.json` | Gruppe `h-kind` (h40–h45) |
| 2026-12-01 | `src/content/m8.json`, `m9.json`, `m10.json` | alle ukrainischen Texte |
| 2026-12-01 | `src/content/m0.json`, `src/i18n.ts` Block „Paket 8“ | alle ukrainischen Texte (besonders die Ausspracheregeln prüfen) |
| 2026-12-01 | `src/i18n.ts`, Block „Paket 6“ | alle `letter*`, `writing*`, `tryOther` |
| 2026-12-01 | `src/content/letters.json`, `writing.json` | alle ukrainischen Texte |
| 2026-12-01 | `index.html` | `description`, `og:description`, `og:image:alt` (ukrainischer Teil) |
| 2026-12-01 | `src/i18n.ts`, Block „Paket 9“ | `slotChoose`, `levelLabel`, `levelHint` |
| 2026-12-01 | `src/content/m3.json` | Lektion m3l5 (alle ukrainischen Texte, Titel, canDo, mission, Hinweise) |
| 2026-12-01 | `src/content/m11.json` | alle ukrainischen Texte (besonders die Uhrzeiten „чверть на третю“, „за чверть друга“ prüfen) |
| 2026-12-01 | `src/i18n.ts`, Block „Paket 10“ | alle `fb*`-Texte (Rückmeldung) |
| 2026-12-02 | `src/i18n.ts`, Block „Paket 11“ | alle `lid*`-Texte (Test „Leben in Deutschland“) |
| 2026-12-02 | `src/content/lid/uk.json` | alle 422 Testfragen mit Optionen (`npm run export-uk -- lid`). Amtliche Begriffe prüfen (Bundesrat, Landtag, Schöffe, Ordnungsamt …) |
| 2026-12-02 | `src/i18n.ts`, Block „Paket 12“ | alle `dtz*`-Texte |
| 2026-12-02 | `src/content/dtz.json` | alle ukrainischen Texte (Redemittel, Prüfungsteile, Links) |
| 2026-12-02 | `src/content/writing.json` | Aufgaben `mail-heizung`, `mail-vhs`, `mail-nachbarin` |
| 2026-12-02 | `src/i18n.ts`, Block „Paket 13“ | `audioCredits`, `audioCreditsHint`, `audioSynthetic`, `audioSource` |
| 2026-12-01 | `public/og-image.png` (Quelle: `scripts/make-images.ps1`) | „Німецька для щоденного життя“, „безкоштовно · без реєстрації · офлайн“ |

## Offene Punkte & Ideen
- Sprachliste zentralisieren (Onboarding/Settings/parseState aus `LANGS` + Anzeigenamen ableiten).
- Ukrainisch gegenlesen lassen.
- Kandidaten: Russisch, Arabisch, Farsi/Dari, Türkisch.
