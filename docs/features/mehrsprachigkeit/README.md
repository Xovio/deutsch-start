# Mehrsprachigkeit
**Stand:** 2026-12-03 · **Status:** live (uk, en) · RTL vorbereitet

## Zweck
Die App erklärt alles in der Sprache der Lernenden. Neue Erklärsprachen sollen ohne Umbau hinzukommen.

## Wie es funktioniert
- **Sprachliste:** `src/content/languages.json` mit Code, Eigenbezeichnung (`name`, z. B. „Українська“, ohne Flaggen), Schreibrichtung (`dir`: `ltr`/`rtl`) und `locale` für Datumsangaben. `src/languages.ts` liest sie: `LANGUAGES`, `LANGS`, `isLang()`, `langInfo()`. Daraus entstehen:
  - die Sprachwahl beim Start (`Onboarding.tsx`): Vor der Wahl erscheint jeder Text in allen Sprachen, jede mit eigenem `lang`/`dir`,
  - die Sprachwahl in den Einstellungen,
  - die Speicherprüfung (`parseState`),
  - Datumsangaben in Wissen und Briefen.
- **Typ `Lang`** in `src/content/types.ts`: die einzige Code-Zeile pro Sprache. Er bleibt eine feste Union, damit der Compiler jede fehlende Übersetzung in `i18n.ts` meldet. `check-content` prüft, dass Union und `languages.json` übereinstimmen.
- UI-Texte in `src/i18n.ts` (`t(lang, key)`), typgeprüft: fehlende Sprache = Compilerfehler.
- **Pluralformen:** `plural(lang, key, n)` in `src/i18n.ts` wählt die Wortform über `Intl.PluralRules` (Kategorien `one`/`few`/`many`/`other`). Ukrainisch: 1 слово, 3 слова, 5 слів. Bei Brüchen wie „0/5“ (gelesen „0 з 5“) steht der Genitiv: „0/3 уроків“, die Form richtet sich nach der Gesamtzahl. Neue Sprachen brauchen hier ihre Formen. Englisch braucht nur `one`/`other`, Arabisch hat bis zu sechs Kategorien.
- Inhalte (Module, Hilfe, Wissen …) tragen `tr`-Objekte. `scripts/check-content.mjs` prüft, dass alle Sprachen vorhanden sind (Liste aus `languages.json`). LiD: eine Datei pro Sprache in `src/content/lid/`.
- **Schreibrichtung (RTL):**
  - `<html lang dir>` folgt der gewählten Sprache (`App.tsx`).
  - Deutscher Text (`lang="de"`, auch `De`-Komponente) läuft per CSS immer von links nach rechts und ist abgegrenzt (`direction: ltr; unicode-bidi: isolate`), auch mitten in einem RTL-Satz.
  - Das CSS nutzt logische Eigenschaften (`margin-inline-start`, `padding-inline-start`, `text-align: start`, `border-end-start-radius` …). Es gibt kein festes links/rechts mehr.
  - Pfeile `→ ←` haben die Klasse `flip` und werden in RTL gespiegelt. `›` spiegelt der Browser selbst (Unicode-Bidi-Spiegelung), deshalb kein `flip` daran.
- **RTL-Testmodus (nur Dev-Server):** `http://localhost:5173/?rtl#/` zeigt die App von rechts nach links mit den vorhandenen Texten. Satzzeichen stehen dann „falsch“, weil der Text nicht RTL ist. Das ist erwartet. Im Build ist der Schalter nicht enthalten.

## Neue Sprache hinzufügen (z. B. Arabisch `ar`)
1. Zeile in `src/content/languages.json`: `{ "code": "ar", "name": "العربية", "dir": "rtl", "locale": "ar" }`.
2. `Lang` in `src/content/types.ts` erweitern: `'uk' | 'en' | 'ar'`.
3. Alle Texte in `src/i18n.ts` übersetzen. Der Compiler zeigt jede Lücke.
4. Alle `tr`/`note`/`title`/… in `src/content/*.json` ergänzen, dazu `src/content/lid/<code>.json`. `npm run check-content` zeigt jede Lücke.
5. Pfeile in übersetzten Texten (z. B. „der Vermieter → die Vermieterin“) in die Leserichtung der Sprache setzen.
6. **Screenshot-Test mit Muttersprachler:innen** (siehe Checkliste unten), vor allem bei RTL.

**Russisch nur auf ausdrücklichen Wunsch der Zielgruppe** (Recherche-Empfehlung 18): Für viele Ukrainer:innen ist es heikel. Ohne diesen Wunsch nicht anbieten.

### Checkliste Screenshot-Test (neue Sprache, mit Muttersprachler:in)
- Sprachwahl beim Start: Eigenbezeichnung richtig geschrieben? Alle drei Texte verständlich?
- Startseite, Lektion (Einführung, Abfrage, Satzbau, Dialog), Abschluss-Bildschirm, Wiederholung.
- Sofort-Hilfe (Vollbild), ein Wissensartikel, ein Brief, Einstellungen.
- RTL: Stehen Zurück-Pfeil, „Weiter →“, Chevrons, Fortschrittsbalken und Sprechblasen auf der richtigen Seite? Ist deutscher Text links-nach-rechts und gut lesbar, auch mitten im Satz?
- Bei 320 px Breite, hell und dunkel. Abgeschnittene oder zu lange Texte notieren.
- Klingt der Ton der Erklärungen respektvoll und alltagsnah?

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
| 2026-12-03 | `src/i18n.ts`, `firstTry`, `of` | „З першого разу“, „із“ |
| 2026-12-03 | `src/i18n.ts`, Block „Plural forms“ und `toOverview` | alle ukrainischen Pluralformen (`words`, `lessonsOf`, `reviewDue`, `lidSureOf`), Knopf „Продовжити“ |
| 2026-12-02 | `src/i18n.ts`, Block „Paket 13“ | `audioCredits`, `audioCreditsHint`, `audioSynthetic`, `audioSource` |
| 2026-12-01 | `public/og-image.png` (Quelle: `scripts/make-images.ps1`) | „Німецька для щоденного життя“, „безкоштовно · без реєстрації · офлайн“ |

## Offene Punkte & Ideen
- Ukrainisch gegenlesen lassen.
- **Weitere Sprachen zurückgestellt** (Entscheidung 2026-12-02): Erst soll die App für die erste Testnutzerin gut funktionieren. Kandidaten später: Arabisch, Farsi/Dari, Türkisch; Russisch nur auf Wunsch der Zielgruppe.
- **Audio-first für gering literalisierte Gruppen** (Recherche-Empfehlung 18): Das geht über Inhaltsdateien hinaus. Denkbar sind vorgelesene Erklärungen in der Erklärsprache, Symbole statt Text und Sprachauswahl per Ton. Dafür braucht es ein eigenes Konzept, noch offen.
- Einstellungen: Ab mehr als 3 Sprachen die Sprachwahl als Liste statt als Segment-Leiste zeigen.

## Verlauf
- 2026-11-30: uk + en, typgeprüfte UI-Texte, Inhaltsprüfung.
- 2026-12-02: Zentrale Sprachliste `languages.json`, RTL vorbereitet (logische CSS-Eigenschaften, `dir` pro Sprache, deutscher Text isoliert, Pfeile spiegeln, Dev-Testmodus `?rtl`), Recherche-Empfehlung 18.
- 2026-12-03: Pluralformen über `Intl.PluralRules` (`plural()`), vorher immer „слів“/„уроки“.
