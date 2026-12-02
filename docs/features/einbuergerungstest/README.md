# Test „Leben in Deutschland“ & Einbürgerungstest
**Stand:** 2026-12-03 · **Status:** live (Text-Fragen mit Übersetzung), Bildfragen offen

## Zweck
Recherche-Empfehlung 15. Am Ende des Integrationskurses steht der Test „Leben in Deutschland“ (LiD). Für die Einbürgerung braucht man den Einbürgerungstest. Beide nutzen **denselben amtlichen Fragenkatalog**: 300 allgemeine Fragen und je 10 Fragen pro Bundesland. Im Test werden 33 Fragen gestellt (30 allgemeine und 3 zum eigenen Bundesland).
- LiD ist bestanden ab **15** richtigen Antworten.
- Die Einbürgerung braucht **17** richtige Antworten.

Die Fragen sind nur auf Deutsch und sprachlich schwer. Die App hilft mit Übersetzung, Vorlesen und Wiederholung, ganz ohne Druck.

## Wie es funktioniert
- **Einstieg:** Zeile „Test «Життя в Німеччині»“ im Tab **Üben** unter „Іспити“, Route `/test`.
- **Übersicht (`/test`):**
  - Erklärung des Tests und Auswahl des Bundeslands. Die Auswahl wird gespeichert (`state.lid.land`).
  - Fortschritt: „X / Y Fragen sicher“ (sicher heißt: zweimal hintereinander richtig, `SURE = 2`).
  - Schalter „Übersetzung zeigen“ (`state.lid.showTr`).
  - Quelle, Stand und Hinweis auf weggelassene Bildfragen, dazu der Haftungshinweis.
- **Üben (`/test/ueben`), 10 Fragen:**
  - Reihenfolge: zuerst zuletzt falsch beantwortete Fragen, dann neue, dann noch nicht sichere. Zusätzlich bis zu 2 sichere Fragen zur Auffrischung (`pickPractice` in `src/lid.ts`).
  - Nach jeder Antwort kommt sofort eine Rückmeldung mit der richtigen Lösung.
  - Für die Fragen 72 und 73 erscheint ein Hinweis zur aktualisierten Antwort.
- **Probetest (`/test/probe`), 33 Fragen:**
  - Zusammensetzung wie im echten Test: 30 allgemeine und 3 Länderfragen.
  - Keine Rückmeldung während des Tests und **kein Timer**.
  - Am Ende: Ergebnis, die Bestehensregel (15 / 17) und eine Liste „Noch einmal ansehen“ mit den richtigen Antworten.
  - Die Formulierungen sind neutral, auch wenn es noch nicht reicht.
- **Fragenkarte:**
  - Deutsche Frage mit Vorlese-Knopf, darunter optional die Übersetzung.
  - Die Antwortoptionen stehen in der Originalreihenfolge (wie im Test), jede optional mit Übersetzung.
- **Fortschritt:**
  - `state.lid.streak[id]` zählt richtige Antworten in Folge (höchstens 9). Eine falsche Antwort setzt den Wert auf 0.
  - Jede beendete Runde zählt als „Tag mit Deutsch“ (`markActive`).
- **Ladeverhalten:**
  - Katalog und Übersetzungen sind groß (zusammen etwa 340 KB JSON). Deshalb werden sie **erst beim Öffnen** per `import()` geladen und sind nicht im Haupt-Bundle.
  - Der Service Worker speichert die Chunks vorab, also funktioniert alles offline.
- **Speicher:** Speicherformat Version 3 mit Migration in `parseLid()`. Alter Fortschritt bleibt erhalten.

### Quelle & Rechte
- Fragen und Antwortoptionen stammen aus **Anlage 1 der Einbürgerungstestverordnung (EinbTestV)**, gesetze-im-internet.de, zuletzt geändert am 21.6.2024.
- Als Teil einer Verordnung ist der Text ein amtliches Werk (§ 5 UrhG) und darf frei verwendet werden. Das ist eine Einschätzung, keine Rechtsberatung. Eine schriftliche Bestätigung vom BAMF wäre sicherer.
- Die **Bilder** (Wappen, Karten, Fotos) wurden **nicht** übernommen, weil ihre Rechte nicht geklärt sind. Ohne Bild sind 38 Fragen nicht beantwortbar:
  - 6 allgemeine Fragen (21, 55, 130, 176, 209, 226),
  - die Länderfragen 1 und 8 (Wappen) aller Länder.
  - Sie stehen mit `image: true` und `answer: null` im Katalog und werden ausgeblendet.
- Der Katalog enthält **keine Lösungen**. Der Schlüssel wurde von Hand erstellt und am 2026-12-02 Frage für Frage geprüft. Dabei war ein verrutschter Block (Fragen 182–194) aufgefallen und wurde korrigiert.
- **Zeitabhängige Fragen:** Der Katalog von 2024 ist seit der Bundestagswahl 2025 bei zwei Fragen veraltet.
  - Frage 72: Option 4 ist jetzt „Friedrich Merz“ (statt Olaf Scholz).
  - Frage 73: Option 1 ist jetzt „CDU/CSU und AfD.“ (statt „CDU/CSU und SPD.“).
  - Beide tragen ein `updated`-Feld mit einem Hinweis in uk und en.
- **Länderfragen:**
  - Wahlalter bei Kommunalwahlen: 18 in BY, HE, RP, SL und SN, sonst 16.
  - Die Bremische Bürgerschaft wird für 4 Jahre gewählt, die übrigen Landtage für 5 Jahre.

## Dateien
- `src/content/lid/questions.json`: Katalog `{asOf, source, lands[], questions[]}`.
  - Jede Frage hat die Form `{id, land, n, q, o[4], answer (0–3 | null), image?, updated?}`.
  - IDs: `lid-001` … `lid-300` und `lid-<land>-01` … `-10`. Die Länder-IDs zählen nach Position, weil die Quelle bei Brandenburg die „2“ doppelt vergibt.
- `src/content/lid/uk.json`, `src/content/lid/en.json`: Übersetzungen `{ [id]: {q, o[4]} }` für alle 422 Textfragen. Neue Sprache = neue Datei, kein Code.
- `src/lid.ts`: Laden, Fragenauswahl (`pool`, `pickPractice`, `pickTest`), Statistik, `applyResults`, Konstanten.
- `src/screens/Lid.tsx`: Übersicht, Runde (Üben/Probetest), Ergebnis.
- `src/storage.ts`: `LidProgress`, `parseLid()`.
- `scripts/check-content.mjs` prüft:
  - eindeutige IDs, bekannte Länder,
  - 4 Optionen und gültige Antwort (oder Bildfrage),
  - Übersetzung in jeder Sprache, `asOf`.
- `scripts/export-uk.mjs` exportiert mit `npm run export-uk -- lid` etwa 2.100 Zeilen zum Gegenlesen.

## Erweitern
- **Neuer Katalog vom BAMF:** Fragen neu übernehmen, IDs nach Nummer stabil lassen, Lösungen prüfen, `asOf` setzen. Geänderte Fragen neu übersetzen.
- **Bildfragen nachrüsten:** Nur mit geklärten Rechten (z. B. Wappen als gemeinfreie Hoheitszeichen nachzeichnen). Dazu im Katalog `image` mit einem Bildpfad füllen, `answer` setzen und die Übersetzungen ergänzen.
- **Neue Erklärsprache:** `src/content/lid/<lang>.json` mit denselben IDs anlegen.

## Offene Punkte & Ideen
- **Mit der BAMF-Fassung abgleichen:** Das aktuelle PDF ist automatisch nicht abrufbar. Liegt es im Projektordner, Fragen und Optionen vergleichen.
- **Bundespräsident:** Frage 75 nennt Frank-Walter Steinmeier. Seine Amtszeit endet im März 2027, die Wahl ist im Februar 2027. Danach Frage 75 mit `updated` anpassen und `asOf` erneuern.
- **Kurze Erklärung pro Frage** (warum diese Antwort stimmt), besonders für Geschichte und Politik.
- **Bildfragen** (38) nachrüsten, sobald die Rechte geklärt sind.
- **Ukrainische Übersetzungen** gegenlesen lassen (siehe Mehrsprachigkeit).
- **Themenfilter** (Politik, Geschichte, Gesellschaft) und ein Modus „nur falsch beantwortete“.

## Verlauf
- 2026-12-02: Erste Version.
  - 460 Fragen übernommen, davon 422 ohne Bild nutzbar.
  - uk/en-Übersetzungen, Üben und Probetest, Länderwahl.
  - Lösungen geprüft (Block 182–194 korrigiert), 72/73 aktualisiert.
  - Lazy Loading, check-content und Export zum Gegenlesen.
