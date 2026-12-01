# Wenn-dann-Plan & Erinnerung
**Stand:** 2026-12-01 · **Status:** live

## Zweck
Deutsch in den Alltag einbauen, ohne Druck. Grundlage: [Recherche](../../research/2026-11-recherche-bericht.md), Empfehlung 9. Wenn-dann-Pläne haben den stärksten Beleg aller Motivationshilfen (d = 0,65). Echte Push-Nachrichten bräuchten einen Server und widersprechen „nichts verlässt das Gerät“, deshalb kommt die Erinnerung aus dem eigenen Kalender.

## Wie es funktioniert
- **Standardmäßig aus.** Nach der ersten abgeschlossenen Lektion fragt eine Karte auf der Startseite einmal: „Wann passt Deutsch in deinen Tag?“ mit „Plan machen“ und „Nicht jetzt“. „Nicht jetzt“ blendet die Karte dauerhaft aus (`planPromptDismissed`). Der Plan ist jederzeit über die Einstellungen erreichbar.
- **Bildschirm `#/plan`** (`src/screens/Plan.tsx`):
  - Wenn-Teil: Vorschläge aus `src/content/plan.json` (Bus/Bahn, Warten, nach dem Kaffee, wenn die Kinder schlafen, Mittagspause, zu Fuß) oder eigener Text (max. 120 Zeichen).
  - Dann-Teil: fest „→ 5 Minuten Deutsch“ (`plan.json` → `action`).
  - Tage (Standard Mo–Fr), Wochentagsnamen kommen vom Browser (`Intl.DateTimeFormat`), also ohne eigene Übersetzung.
  - Uhrzeit optional, nur für die Kalender-Erinnerung.
- **Startseite:** Bei gesetztem Plan eine ruhige Zeile „Ihr Plan: Nach dem Kaffee → 5 Minuten Deutsch“. Kein Zähler, keine Mahnung, keine „verpasst“-Meldung.
- **Kalender-Erinnerung (.ics):** `buildIcs()` in `src/plan.ts` erzeugt einen wöchentlich wiederholten 10-Minuten-Termin (`RRULE:FREQ=WEEKLY;BYDAY=…`) mit Alarm zum Beginn. Uhrzeit „schwebend“ (ohne Zeitzone), folgt also dem Handy. Zeilen nach RFC 5545 auf 75 Byte umbrochen (Kyrillisch = 2 Byte/Zeichen). Angeboten über das Teilen-Menü mit Datei (`navigator.canShare({files})`), sonst als Download.
- Speicher: `plan: { anchor, custom, days, time } | null` und `planPromptDismissed`, optionale Felder ohne Versionssprung (siehe [Speicher & Einstellungen](../speicher-einstellungen/README.md)).

## Dateien
`src/content/plan.json`, `src/plan.ts`, `src/screens/Plan.tsx`, `src/screens/Home.tsx`, `src/screens/Settings.tsx`, `src/storage.ts` (`StudyPlan`, `parsePlan`), `scripts/check-content.mjs`

## Erweitern
- Neuer Vorschlag: Eintrag in `plan.json` → `anchors` mit eindeutiger `id` (nicht `custom`), `icon`, `text` in allen Sprachen. `id` nie umbenennen, gespeicherte Pläne verweisen darauf.

## Offene Punkte & Ideen
- .ics-Import auf echten Handys testen: Android (Google Kalender, Samsung), iPhone (Safari öffnet .ics direkt), besonders aus Messenger-Browsern heraus.
- Plan nach einigen Wochen sanft anpassen lassen („Passt der Plan noch?“), ohne Schuldgefühl.
- Mit der Testnutzerin prüfen, ob die Vorschläge zu ihrem Alltag passen.

## Verlauf
- 2026-12-01: Wenn-dann-Plan, Startseiten-Zeile, .ics-Erinnerung (Recherche-Empfehlung 9).
