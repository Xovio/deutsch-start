# Wiederholung (Spaced Repetition)
**Stand:** 2026-11-30 · **Status:** live

## Zweck
Gelernte Wörter dann wiederholen, wenn sie fast vergessen sind, damit sie langfristig hängen bleiben.

## Wie es funktioniert
- Leitner-System in `src/srs.ts`. Boxen 1–7, Abstände in Tagen: `[0, 1, 2, 4, 8, 16, 32, 64]`.
- Nach Abschluss einer Lektion: jeder neue Eintrag → Box 1, fällig morgen (`newCard`).
- In der Wiederholung zählt der **erste Versuch**: richtig → eine Box höher; falsch → zurück in Box 1.
- Fälligkeit immer ab Tagesbeginn, damit Wiederholungen den ganzen Tag verfügbar sind.
- Ab Box 3 (`LEARNED_BOX`) gilt ein Wort als „gelernt“ (Anzeige auf Modulkarten).
- Pro Sitzung max. 20 fällige Wörter (`REVIEW_LIMIT` in `App.tsx`), älteste zuerst.

## Dateien
`src/srs.ts`, `src/App.tsx` (Route `/review`), `src/exercises.ts` (`buildReviewQueue`), `src/storage.ts` (`cards`)

## Offene Punkte & Ideen
- Algorithmus verfeinern (z. B. FSRS), wenn Nutzungsdaten zeigen, dass Leitner zu grob ist.
- Tageslimit für neue Wörter / Hinweis, wenn sich viele Wiederholungen stauen.
- Wiederholung auch für Sofort-Hilfe-Sätze.
- Erinnerungen (Push-Benachrichtigungen) – mit „Kein Druck“-Prinzip abwägen.
