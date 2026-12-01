# Sprachausgabe
**Stand:** 2026-12-01 · **Status:** live · **Auf echten Handys getestet:** nein

## Zweck
Jedes deutsche Wort und jeden Satz anhören können, normal und langsam.

## Wie es funktioniert
- `src/speech.ts`: Web Speech API (`speechSynthesis`), sucht eine `de-DE`-Stimme (bevorzugt lokal/offline).
- `speak(text, slow)`: Tempo 0,9 normal, 0,6 langsam. „…“-Platzhalter werden vor dem Vorlesen entfernt.
- Messenger-WebViews: Lädt nach 3 s noch keine Stimme, gilt das als „keine Stimme“ (statt stummer Buttons). Kommen die Stimmen später doch, korrigiert `voiceschanged` das. `speak()` fängt Fehler ab.
- `speechAvailable()`: Ohne deutsche Stimme werden Hörübungen (`listen`) nicht erzeugt. Alles andere funktioniert weiter.
- Automatisches Vorlesen bei neuen Wörtern, deutschen Abfragen und Dialogzeilen des Gegenübers.

## Dateien
`src/speech.ts`, `src/components.tsx` (`SpeakButton`)

## Offene Punkte & Ideen
- In Telegram/WhatsApp/Viber auf echten Handys testen (Checkliste in [PWA & Deployment](../pwa-deployment/README.md)).
- **Auf Android/iOS testen**: Stimmenqualität, Offline-Verfügbarkeit, iOS braucht ggf. eine Nutzerinteraktion vor dem ersten Ton.
- Hinweis anzeigen, wie man eine deutsche Stimme installiert, falls keine vorhanden ist (Text `noVoice` existiert schon in `i18n.ts`, wird noch nicht angezeigt).
- Echte Aufnahmen (Muttersprachler) für Kernsätze. Speicherbedarf/Offline beachten.

## Verlauf
- 2026-11-30: Web Speech API, normal/langsam.
- 2026-12-01: Zeitlimit für Stimmen und Fehlerabfang für Messenger-WebViews (Recherche-Empfehlung 14).
