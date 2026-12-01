# Speicher & Einstellungen
**Stand:** 2026-12-01 · **Status:** live

## Zweck
Fortschritt und Einstellungen nur auf dem Gerät speichern. Kein Account, kein Server.

## Speicherformat
`localStorage["deutsch-start"]` = JSON:
```ts
{
  version: 1,
  lang: 'uk' | 'en' | null,          // null → Sprachauswahl beim Start
  slowSpeech: boolean,
  theme: 'system' | 'light' | 'dark',
  cards: { [itemId]: { box, due } },  // Wiederholung; "<itemId>#art" = Artikelkarte (siehe features/artikel)
  completedLessons: string[],
  readArticles: string[],
  lastActiveDay: string | null      // JJJJ-MM-TT, nur für die Begrüßung nach einer Pause
}
```
- `parseState` validiert jedes Feld einzeln und füllt fehlende mit Standardwerten. **Neue optionale Felder brauchen keine Versionserhöhung**, wenn ein sinnvoller Standardwert existiert.
- Bei inkompatiblen Änderungen: `VERSION` erhöhen und in `parseState` migrieren. Nie Fortschritt stillschweigend löschen.
- Speichern schlägt still fehl (privater Modus), die App läuft dann im Speicher weiter. Die Startseite zeigt dann einen Hinweis (`storageWorks()` in `src/env.ts`).
- Außerhalb des Speicherformats: `sessionStorage["deutsch-start-inapp-dismissed"]` merkt sich nur für die Sitzung, dass der Messenger-Hinweis weggeklickt wurde.

## Einstellungen (Bildschirm)
Erklärsprache · Design (System/Hell/Dunkel) · Sprechtempo · Fortschritt als Datei sichern/laden · App weiterempfehlen (`navigator.share`, sonst Link kopieren) · Alles zurücksetzen (mit Bestätigung) · „✓ Offline bereit“

## Dateien
`src/storage.ts`, `src/screens/Settings.tsx`, `src/App.tsx` (`update`)

## Offene Punkte & Ideen
- Hinweis, die Sicherung regelmäßig zu machen (Handywechsel, Browserdaten löschen).
- Persistenten Speicher anfragen (`navigator.storage.persist()`), damit iOS/Android die Daten nicht löschen.
- Optional später: Sync per QR-Code zwischen Geräten (ohne Server?).

## Verlauf
- 2026-11-30: Speicherformat v1, Sicherung als Datei.
- 2026-12-01: „App weiterempfehlen“, Offline-Status, Hinweis wenn nicht gespeichert werden kann (Recherche-Empfehlung 14).
