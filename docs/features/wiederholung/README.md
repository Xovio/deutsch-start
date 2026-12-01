# Wiederholung (Spaced Repetition)
**Stand:** 2026-11-30 · **Status:** live

## Zweck
Gelernte Wörter dann wiederholen, wenn sie fast vergessen sind, damit sie langfristig hängen bleiben.

## Wie es funktioniert
- Leitner-System in `src/srs.ts`. Boxen 1–7, Abstände in Tagen: `[0, 1, 2, 4, 8, 16, 32, 64]`.
- Nach Abschluss einer Lektion: jeder neue Eintrag → Box 1, fällig morgen (`newCard`).
- In der Wiederholung zählt der **erste Versuch**: richtig → eine Box höher; „fast“ (nur beim Sprechen) → Box bleibt; falsch → zurück in Box 1.
- **Über Box 3 (`LEARNED_BOX`) steigt ein Wort nur nach aktivem Abruf** (Sprechen oder Satz bauen). Wiedererkennen im Multiple Choice reicht nicht (Recherche: was produktiv geübt wird, wird produktiv gelernt). Fällige Wörter ab Box 3 bekommen deshalb immer `speak` oder `build`.
- Fälligkeit immer ab Tagesbeginn, damit Wiederholungen den ganzen Tag verfügbar sind.
- Ab Box 3 (`LEARNED_BOX`) gilt ein Wort als „gelernt“ (Anzeige auf Modulkarten).
- Pro Sitzung max. 20 fällige Wörter (`REVIEW_LIMIT` in `App.tsx`), älteste zuerst. Verpasste Tage stauen nichts auf, was über 20 hinausgeht. Nach ≥ 3 Tagen Pause zeigt die Startseite „З поверненням“ statt Druck (`lastActiveDay`).

## Dateien
`src/srs.ts`, `src/App.tsx` (Route `/review`), `src/exercises.ts` (`buildReviewQueue`), `src/storage.ts` (`cards`)

- Artikelkarten (`<itemId>#art`) laufen im selben System, werden aber nur im [Artikeltraining](../artikel/README.md) abgefragt.

## Offene Punkte & Ideen
- Algorithmus verfeinern (z. B. FSRS), wenn Nutzungsdaten zeigen, dass Leitner zu grob ist.
- Tageslimit für neue Wörter / Hinweis, wenn sich viele Wiederholungen stauen.
- Wiederholung auch für Sofort-Hilfe-Sätze.
- Erinnerungen (Push-Benachrichtigungen) – mit „Kein Druck“-Prinzip abwägen.

## Verlauf
- 2026-11-30: Leitner-System (MVP).
- 2026-11-30: Dreistufige Bewertung, Aufstieg über Box 3 nur nach aktivem Abruf, Willkommen-zurück-Begrüßung (Recherche-Empfehlungen 1 + 2).
