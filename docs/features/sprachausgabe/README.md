# Sprachausgabe
**Stand:** 2026-12-02 · **Status:** live (617 Texte vorab mit Piper vertont, 2 Stimmen; echte Aufnahmen noch keine) · **Auf echten Handys getestet:** nein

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

## Vorab erzeugte Sprachausgabe (Piper)
- `scripts/make-audio.py` vertont alle kurzen deutschen Texte mit 2 Piper-Stimmen: **Thorsten** und **Kerstin**, jeweils *medium*.
  - Vertont werden: Lektions-Einträge, Dialogzeilen, „Ich kann …“, Missionen, Sofort-Hilfe, DTZ-Redemittel, Brief-Wörter und -Phrasen.
  - Nicht vertont werden ganze Brieftexte und LiD-Fragen. Dort liest weiter die Handy-Stimme vor.
- Ergebnis: `public/audio/<inhalts-id>.<sprecher>.mp3` (MP3 mono, 22,05 kHz, ca. 45 kbit/s, 3–15 KB) und `src/content/audio.json`.
- Bearbeitung:
  - Tempo `length_scale` 1,1 (etwas langsamer als Standard).
  - Stille wird bis auf 60 ms gekürzt.
  - Lautheit auf RMS −20 dBFS angeglichen, Spitzen höchstens −1 dBFS.
  - Mehrere Sätze in einem Text bekommen 0,25 s Pause dazwischen.
- **Nach Inhaltsänderungen** das Skript erneut laufen lassen (Einrichtung siehe Kopf des Skripts; Python 3.14, `piper-tts`, `soundfile`, Stimmen außerhalb des Repos).
  - Es vertont nur neue oder geänderte Texte und löscht nicht mehr gebrauchte Dateien.
  - Sonst warnt `check-content` bei geänderten Texten, und dort liest wieder die Handy-Stimme vor.
- **Lizenzen** (Modellkarten, geprüft 2026-12-02):
  - Thorsten medium: Datensatz Thorsten-Voice CC0, Basismodell rdh (nl_BE) CC0.
  - Kerstin medium: Datensatz OHF-Voice CC0, Basismodell Hi-Fi TTS (Sprecherin 92) CC BY 4.0, deshalb mit Namensnennung.
  - Programm Piper: GPL-3.0. Das betrifft nur das Programm, nicht die erzeugten Dateien. Piper selbst fügt keine Einschränkungen für Stimmen hinzu (`docs/LICENSING.md` im Piper-Repo).
  - Die Namensnennung steht in der App unter Einstellungen.
- **Bewusst nicht verwendet:**
  - Alle *low*-Stimmen (thorsten, kerstin, karlsson, pavoque): Sie bauen auf „Ryan“ auf, das nur nicht-kommerziell genutzt werden darf.
  - thorsten-*high*: baut auf „Lessac“ auf (Blizzard-Lizenz, nur Forschung).
  - pavoque: CC BY-NC-SA.
  - eva_k, karlsson, ramona: M-AILABS-Lizenz unklar.
  - Basis: `docs/COMMERCIAL_USE.md` im Piper-Repo.

## Audiodateien hinzufügen
1. **Quelle und Lizenz klären**, bevor eine Datei ins Repo kommt:
   - Eigene Aufnahmen (Freiwillige): schriftliche Einwilligung mit Lizenz, z. B. CC0-1.0 oder CC-BY-4.0, und gewünschter Namensnennung.
   - Frei lizenzierte Quellen: Lizenz und Namensnennung genau übernehmen. Keine Lizenz mit „NC“ (nicht kommerziell) oder „ND“, weil die App veröffentlicht wird.
   - Vorab erzeugte Sprachausgabe (z. B. Piper): Lizenz **der Stimme** prüfen (Modellkarte). Sie ist oft anders als die Lizenz des Programms.
2. **Format:**
   - **MP3** mono, 22,05–48 kHz, ca. 48 kbit/s. Läuft auf allen Handys, auch älteren iPhones (Entscheidung 2026-12-02). Opus (Ogg/WebM) ist erlaubt, läuft aber vor iOS 17/18 evtl. nicht. Dann liest die Handy-Stimme vor.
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
`src/speech.ts`, `src/content/audio.json`, `public/audio/`, `scripts/make-audio.py`, `src/components.tsx` (`SpeakButton`), `src/exercises.ts` (`randomKind`), `src/screens/Settings.tsx` (Namensnennung), `vite.config.ts` (Runtime-Caching), `scripts/check-content.mjs`

## Offene Punkte & Ideen
- **Aussprache der Piper-Dateien stichprobenartig anhören** (noch nicht geschehen): Minimalpaare in m0 (Beet/Bett, Staat/Stadt, Ofen/offen, bieten/bitten), Zahlen („39 Grad“, „Klasse 2b“), „das Zeichen / das Aktenzeichen“, Fremdwörter (Café, Jobcenter). Falsch klingende Dateien löschen und den Eintrag aus `audio.json` nehmen (oder Text anpassen).
- **Echte Aufnahmen** von Freiwilligen für Kernsätze (Sofort-Hilfe, Dialoge), als weiterer Sprecher neben den Piper-Stimmen.
- Weitere freie Stimme: `mls` medium (CC BY 4.0, OpenSLR 94, 77 MB), falls mehr Stimmvielfalt gewünscht.
- **Auf Android/iOS testen:**
  - Stimmenqualität und Offline-Verfügbarkeit.
  - iOS: Spielt `play()` nach `fetch` noch innerhalb der Nutzergeste ab? Wenn nicht, greift heute der Rückfall auf die Sprachausgabe.
- In Telegram/WhatsApp/Viber auf echten Handys testen (Checkliste in [PWA & Deployment](../pwa-deployment/README.md)).
- Hinweis anzeigen, wie man eine deutsche Stimme installiert, falls keine vorhanden ist (Text `noVoice` existiert schon in `i18n.ts`, wird noch nicht angezeigt).
- Eventuell: „Alle Aufnahmen einer Lektion vorab laden“ für offline, nur auf Wunsch.

## Verlauf
- 2026-11-30: Web Speech API, normal/langsam.
- 2026-12-01: Zeitlimit für Stimmen und Fehlerabfang für Messenger-WebViews (Recherche-Empfehlung 14).
- 2026-12-02: Audiodateien vor Sprachausgabe, mehrere Sprecher und `de-DE`-Stimmen im Wechsel, langsam per `playbackRate`, Runtime-Caching, Prüfung in `check-content`, Namensnennung in den Einstellungen (Recherche-Empfehlung 17, Kern).
- 2026-12-02: 617 Texte mit Piper vertont (Thorsten, Kerstin; MP3), Generator `scripts/make-audio.py`.
