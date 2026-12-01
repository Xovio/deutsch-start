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
- Speichern schlägt still fehl (privater Modus), die App läuft dann im Speicher weiter.

## Einstellungen (Bildschirm)
Erklärsprache · Design (System/Hell/Dunkel) · Sprechtempo · Fortschritt als Datei sichern/laden · Alles zurücksetzen (mit Bestätigung)

## Dateien
`src/storage.ts`, `src/screens/Settings.tsx`, `src/App.tsx` (`update`)

## Offene Punkte & Ideen
- Hinweis, die Sicherung regelmäßig zu machen (Handywechsel, Browserdaten löschen).
- Persistenten Speicher anfragen (`navigator.storage.persist()`), damit iOS/Android die Daten nicht löschen.
- Optional später: Sync per QR-Code zwischen Geräten (ohne Server?).
