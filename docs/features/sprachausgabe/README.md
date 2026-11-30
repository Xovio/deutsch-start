# Sprachausgabe
**Stand:** 2026-11-30 · **Status:** live · **Auf echten Handys getestet:** nein

## Zweck
Jedes deutsche Wort und jeden Satz anhören können, normal und langsam.

## Wie es funktioniert
- `src/speech.ts`: Web Speech API (`speechSynthesis`), sucht eine `de-DE`-Stimme (bevorzugt lokal/offline).
- `speak(text, slow)`: Tempo 0,9 normal, 0,6 langsam. „…“-Platzhalter werden vor dem Vorlesen entfernt.
- `speechAvailable()`: Ohne deutsche Stimme werden Hörübungen (`listen`) nicht erzeugt. Alles andere funktioniert weiter.
- Automatisches Vorlesen bei neuen Wörtern, deutschen Abfragen und Dialogzeilen des Gegenübers.

## Dateien
`src/speech.ts`, `src/components.tsx` (`SpeakButton`)

## Offene Punkte & Ideen
- **Auf Android/iOS testen**: Stimmenqualität, Offline-Verfügbarkeit, iOS braucht ggf. eine Nutzerinteraktion vor dem ersten Ton.
- Hinweis anzeigen, wie man eine deutsche Stimme installiert, falls keine vorhanden ist (Text `noVoice` existiert schon in `i18n.ts`, wird noch nicht angezeigt).
- Echte Aufnahmen (Muttersprachler) für Kernsätze. Speicherbedarf/Offline beachten.
