# Speicher & Einstellungen
**Stand:** 2026-12-02 · **Status:** live

## Zweck
Fortschritt und Einstellungen nur auf dem Gerät speichern. Kein Account, kein Server.

## Speicherformat
`localStorage["deutsch-start"]` = JSON:
```ts
{
  version: 3,
  lang: 'uk' | 'en' | null,          // null → Sprachauswahl beim Start
  slowSpeech: boolean,
  theme: 'system' | 'light' | 'dark',
  cards: { [itemId]: { box, due } },  // Wiederholung; "<itemId>#art" = Artikelkarte (siehe features/artikel)
  completedLessons: string[],
  readArticles: string[],
  lastActiveDay: string | null,     // JJJJ-MM-TT: Begrüßung nach einer Pause, Tageszähler
  daysWithGerman: number,           // v2: Tage mit Deutsch, wird nie zurückgesetzt
  usedInLife: string[],             // v2: canDo-IDs „im echten Leben benutzt“
  plan: { anchor, custom, days, time } | null,  // optional, Wenn-dann-Plan (siehe features/plan)
  planPromptDismissed: boolean,     // optional, Plan-Vorschlag auf Start weggeklickt
  lid: { land: string | null, streak: { [questionId]: number }, showTr: boolean }  // v3: Test „Leben in Deutschland“ (siehe features/einbuergerungstest)
}
```
- `parseState` validiert jedes Feld einzeln und füllt fehlende mit Standardwerten. **Neue optionale Felder brauchen keine Versionserhöhung**, wenn ein sinnvoller Standardwert existiert.
- Bei inkompatiblen Änderungen: `VERSION` erhöhen und in `parseState` migrieren. Nie Fortschritt stillschweigend löschen.
- **Migration v1 → v2** (2026-12-01): `daysWithGerman` = 1, wenn `lastActiveDay` gesetzt ist, sonst 0 (mehr Verlauf ist nicht bekannt). `usedInLife` = `[]`. Gilt auch für importierte v1-Sicherungsdateien.
- **Migration v2 → v3** (2026-12-02): neues Feld `lid` mit Standardwert `{ land: null, streak: {}, showTr: true }`. `parseLid()` prüft jedes Unterfeld und begrenzt Streaks auf 0–9. Sonst ändert sich nichts.
- Neuere Versionen (z. B. eine Sicherung aus einer späteren App-Version) werden abgelehnt statt überschrieben.
- Fortschritts-Aktivitäten setzen `lastActiveDay`/`daysWithGerman` immer über `markActive(state)`.
- Speichern schlägt still fehl (privater Modus), die App läuft dann im Speicher weiter. Die Startseite zeigt dann einen Hinweis (`storageWorks()` in `src/env.ts`).
- Außerhalb des Speicherformats: `sessionStorage["deutsch-start-inapp-dismissed"]` merkt sich nur für die Sitzung, dass der Messenger-Hinweis weggeklickt wurde.

## Einstellungen (Bildschirm)
Erklärsprache · Design (System/Hell/Dunkel) · Sprechtempo · Mein Plan (→ `#/plan`) · Fortschritt als Datei sichern/laden · App weiterempfehlen (`navigator.share`, sonst Link kopieren) · Rückmeldung · „Голоси та записи“ (Namensnennung für Audiodateien, nur sichtbar wenn `audio.json` Sprecher hat; kein Speicherfeld) · Alles zurücksetzen (mit Bestätigung) · „✓ Offline bereit“

## Dateien
`src/storage.ts`, `src/screens/Settings.tsx`, `src/App.tsx` (`update`)

## Offene Punkte & Ideen
- Hinweis, die Sicherung regelmäßig zu machen (Handywechsel, Browserdaten löschen).
- Persistenten Speicher anfragen (`navigator.storage.persist()`), damit iOS/Android die Daten nicht löschen.
- Optional später: Sync per QR-Code zwischen Geräten (ohne Server?).

## Verlauf
- 2026-11-30: Speicherformat v1, Sicherung als Datei.
- 2026-12-01: Optionale Felder `plan`, `planPromptDismissed` (Recherche-Empfehlung 9).
- 2026-12-01: Speicherformat v2 (`daysWithGerman`, `usedInLife`) mit Migration (Recherche-Empfehlung 8).
- 2026-12-01: „App weiterempfehlen“, Offline-Status, Hinweis wenn nicht gespeichert werden kann (Recherche-Empfehlung 14).
- 2026-12-02: Abschnitt Namensnennung für Audiodateien (Recherche-Empfehlung 17). Speicherformat unverändert (v3).
