# Sprachausgabe
**Stand:** 2026-12-02 · **Status:** live (Aufnahmen: Infrastruktur fertig, noch keine Dateien) · **Auf echten Handys getestet:** nein

## Zweck
Jedes deutsche Wort und jeden Satz anhören können, normal und langsam. Wo es Audiodateien gibt (echte Aufnahmen oder vorab erzeugte Sprachausgabe), klingen sie auf jedem Handy gleich gut. Mehrere Stimmen wechseln sich ab. HVPT-Gedanke: Wer denselben Satz von verschiedenen Sprechern hört, versteht später auch neue Sprecher besser (Recherche-Empfehlung 17).

## Wie es funktioniert
- **Ein Einstieg:** `speak(text, slow)` in `src/speech.ts`. Alle Vorlese-Knöpfe und das automatische Vorlesen laufen darüber (`SpeakButton`, Session, Dialoge, Sofort-Hilfe, Briefe, DTZ, LiD).
- **Erst die Audiodatei, sonst die Web Speech API:**
  1. `speak` sucht den gesäuberten Text (`clean()`: ohne „…“, einfache Leerzeichen) in `src/content/audio.json`.
  2. Gibt es Clips, wird der nächste Clip per `fetch` geholt und als Blob mit `<audio>` abgespielt.
  3. Schlägt etwas fehl (offline und nicht im Cache, 404, `play()` blockiert), liest stattdessen die Web Speech API vor.
  4. Gibt es keinen Clip, liest direkt die Web Speech API vor.
- **Warum `fetch` statt `<audio src>`:** `<audio>` lädt mit `Range`-Header, der Server antwortet mit 206, und Workbox cacht nur 200. Mit `fetch` landet die Datei im Cache und klappt danach offline.
- **Kein Durcheinander:** Jeder `speak`-Aufruf bekommt eine Nummer. Eine langsam ladende Datei spielt nicht mehr, wenn inzwischen etwas anderes angetippt wurde. Vorher wird alles gestoppt: Audio und `speechSynthesis.cancel()`.
- **Tempo:**
  - Aufnahmen: normal mit Originaltempo, langsam mit `playbackRate` 0,75. Die Tonhöhe bleibt dabei erhalten (`preservesPitch` ist Standard).
  - Web Speech: 0,9 normal, 0,6 langsam.
  - Einstellung „Langsam sprechen“ wie bisher (`state.slowSpeech`).
- **Mehrere Stimmen (HVPT):** Pro Text zählt `speak` mit, wie oft er gespielt wurde.
  - Mehrere Clips (Sprecher) zu einem Text: Sie wechseln sich der Reihe nach ab.
  - Web Speech: Abwechselnd wird jede verfügbare `de-DE`-Stimme genutzt. Bevorzugt werden lokale Stimmen (`localService`), weil Netzstimmen offline ausfallen. Viele Handys haben nur eine Stimme, dann bleibt es bei ihr.
- **Die Liste `audio.json` wird nachgeladen:** `import()` lädt sie als eigenen kleinen Chunk, sie wächst also nicht im Haupt-Bundle mit. Der Chunk wird vorab gecacht und ist dadurch offline da.
  - Das Laden startet beim App-Start. Bis die Liste da ist, wird über die Web Speech API vorgelesen.
  - Schlägt das Laden fehl, versucht der nächste `speak` es erneut.
- **Audio nur bei Bedarf cachen:** Workbox-Runtime-Caching für `/audio/*.{opus,ogg,webm,mp3,m4a}`. Einstellungen: `CacheFirst`, Cache `audio`, höchstens 400 Dateien, 180 Tage. Nichts davon wird vorab gecacht (siehe [PWA](../pwa-deployment/README.md)).
- **Hörübungen:**
  - `speechAvailable()` meldet nur dann false, wenn sicher keine deutsche Stimme da ist.
  - `randomKind` erzeugt `listen` trotzdem, wenn es zum Eintrag eine Aufnahme gibt (`hasRecording`).
- **Namensnennung:** Unter Einstellungen erscheint der Abschnitt „Голоси та записи / Voices and recordings“, sobald `audio.json` Sprecher enthält. Er zeigt Name, ggf. „computer voice“, Urheber, Lizenz und Link zur Quelle.
- **Messenger-WebViews:** Lädt nach 3 s noch keine Stimme, gilt das als „keine Stimme“ (statt stummer Buttons). Kommen die Stimmen später doch, korrigiert `voiceschanged` das. Fehler werden abgefangen.
- Automatisches Vorlesen bei neuen Wörtern, deutschen Abfragen und Dialogzeilen des Gegenübers.

## Audiodateien hinzufügen
1. **Quelle und Lizenz klären**, bevor eine Datei ins Repo kommt:
   - Eigene Aufnahmen (Freiwillige): schriftliche Einwilligung mit Lizenz, z. B. CC0-1.0 oder CC-BY-4.0, und gewünschter Namensnennung.
   - Frei lizenzierte Quellen: Lizenz und Namensnennung genau übernehmen. Keine Lizenz mit „NC“ (nicht kommerziell) oder „ND“, weil die App veröffentlicht wird.
   - Vorab erzeugte Sprachausgabe (z. B. Piper): Lizenz **der Stimme** prüfen (Modellkarte). Sie ist oft anders als die Lizenz des Programms.
2. **Format:**
   - Opus in Ogg oder WebM, mono, 48 kHz, ca. 24–32 kbit/s. MP3 (mono, 48–64 kbit/s) geht auch, wenn Opus nicht möglich ist. iOS spielt Opus ab iOS 17 in Ogg/WebM ab, im Zweifel MP3 beilegen.
   - Lautheit ca. −16 LUFS, Stille am Anfang und Ende auf unter 0,2 s kürzen.
   - Höchstens 200 KB pro Datei (prüft `check-content`).
3. **Dateiname:** `public/audio/<inhalts-id>.<sprecher>.<endung>`, z. B. `m1l1-guten-tag.anna.opus` oder `h12.thorsten.opus`. Nur Buchstaben, Ziffern, `.`, `-`, `_`.
4. **Eintrag in `src/content/audio.json`:**
   ```json
   {
     "speakers": {
       "anna": { "name": "Anna (Freiwillige)", "license": "CC-BY-4.0", "by": "Anna M.", "source": "https://…" },
       "thorsten": { "name": "Thorsten (Piper)", "license": "CC0-1.0", "by": "Thorsten Müller", "source": "https://…", "synthetic": true }
     },
     "clips": {
       "Guten Tag!": [
         { "file": "m1l1-guten-tag.anna.opus", "speaker": "anna" },
         { "file": "m1l1-guten-tag.thorsten.opus", "speaker": "thorsten" }
       ]
     }
   }
   ```
   - Schlüssel ist der deutsche Text **genau so wie in der App**, nach `clean()`, also ohne „…“.
   - Der Schlüssel ist der Text und nicht die ID, damit derselbe Satz überall klingt: Lektion, Dialog, Sofort-Hilfe. Ändert sich der Text, passt die Aufnahme nicht mehr. Dann liest wieder die Sprachausgabe vor, und `check-content` warnt.
5. **`npm run check-content`** prüft:
   - Sprecher haben `name`, `license`, `by` und `source` mit https.
   - Datei existiert, hat eine erlaubte Endung, ist ≤ 200 KB und wird nicht doppelt verwendet.
   - Der Sprecher ist bekannt.
   - Warnungen gibt es, wenn ein Text nicht mehr im Inhalt vorkommt oder eine Datei in `public/audio/` nicht in der Liste steht.

## Dateien
`src/speech.ts`, `src/content/audio.json`, `public/audio/`, `src/components.tsx` (`SpeakButton`), `src/exercises.ts` (`randomKind`), `src/screens/Settings.tsx` (Namensnennung), `vite.config.ts` (Runtime-Caching), `scripts/check-content.mjs`

## Offene Punkte & Ideen
- **Erste Audiodateien:**
  - Vorab erzeugte Sprachausgabe mit Piper (lokal, offline), 2–3 deutsche Stimmen. Vor dem Download Stimmen und Lizenzen prüfen und dem Nutzer vorlegen.
  - Später echte Aufnahmen von Freiwilligen für Kernsätze (Sofort-Hilfe, Dialoge).
- **Piper-Stimmen, Lizenzen** (Modellkarten auf huggingface.co/rhasspy/piper-voices, gelesen 2026-12-02, noch nichts heruntergeladen):
  | Stimme | Datensatz-Lizenz | Bewertung |
  |---|---|---|
  | `kerstin` (low, medium) | CC0 | geeignet; medium ist auf hifi_tts (CC BY 4.0) nachtrainiert |
  | `thorsten` (low, medium, high), `thorsten_emotional` | CC0 (Thorsten-Voice) | geeignet; Lizenz der Basismodelle prüfen (medium: nl_BE „rdh“, low/high: US-Englisch „lessac“/„ryan“) |
  | `mls` (medium) | CC BY 4.0 (OpenSLR 94) | geeignet mit Namensnennung |
  | `eva_k`, `karlsson`, `ramona` | M-AILABS, „See URL“ | unklar, erst prüfen |
  | `pavoque` | CC BY-NC-SA 4.0 | **nicht verwenden** (NC) |
  - Programm: `piper-tts` (OHF-Voice/piper1-gpl, GPL-3.0). Die GPL gilt für das Programm, nicht für erzeugte Audiodateien. `docs/COMMERCIAL_USE.md` und `docs/LICENSING.md` im Repo vor dem Einsatz lesen.
  - Größen: thorsten-high 114 MB, kerstin-medium 63 MB, mls-medium 77 MB (nur zum Erzeugen auf dem Rechner, nicht in der App).
- **Auf Android/iOS testen:**
  - Stimmenqualität und Offline-Verfügbarkeit.
  - iOS: Spielt `play()` nach `fetch` noch innerhalb der Nutzergeste ab? Wenn nicht, greift heute der Rückfall auf die Sprachausgabe.
- In Telegram/WhatsApp/Viber auf echten Handys testen (Checkliste in [PWA & Deployment](../pwa-deployment/README.md)).
- Hinweis anzeigen, wie man eine deutsche Stimme installiert, falls keine vorhanden ist (Text `noVoice` existiert schon in `i18n.ts`, wird noch nicht angezeigt).
- Eventuell: „Alle Aufnahmen einer Lektion vorab laden“ für offline, nur auf Wunsch.

## Verlauf
- 2026-11-30: Web Speech API, normal/langsam.
- 2026-12-01: Zeitlimit für Stimmen und Fehlerabfang für Messenger-WebViews (Recherche-Empfehlung 14).
- 2026-12-02: Audiodateien vor Sprachausgabe, mehrere Sprecher und `de-DE`-Stimmen im Wechsel, langsam per `playbackRate`, Runtime-Caching, Prüfung in `check-content`, Namensnennung in den Einstellungen (Recherche-Empfehlung 17, Kern). Noch keine Audiodateien im Repo.
