# Ko-Design & Rückmeldung
**Stand:** 2026-12-02 · **Status:** live (Rückmeldung, Gegenlese-Export, Prüftermine), Gespräche geplant

## Zweck
Die App wird **mit** den Lernenden entwickelt, nicht anhand von Analytics (Recherche-Empfehlung 20). Es gibt kein Tracking. Stattdessen gibt es drei Wege:
1. **Gespräche mit Testnutzer:innen** nach einem festen Leitfaden (siehe unten).
2. **Rückmeldung in der App**, die die Nutzerin selbst liest und selbst abschickt. Nichts geht automatisch raus.
3. **Muttersprachliches Gegenlesen** der ukrainischen Texte mit einer exportierten Tabelle.

Dazu kommen **feste Prüftermine** für Infos, die sich ändern (`asOf`).

## Wie es funktioniert
### Rückmeldung (`/feedback`)
- Erreichbar über Einstellungen („Відгук“) und einen Link unten auf der Startseite.
- Drei optionale Fragen: Wie leicht ist die App (leicht / geht so / schwer)? Was hilft am meisten (Mehrfachauswahl)? Freitext „Was war schwierig oder fehlt?“ mit dem Hinweis, keine persönlichen Daten einzutragen.
- Auf Wunsch kommen kurze Nutzungsinfos dazu: Sprache, Zahl der abgeschlossenen Lektionen und der Tage mit Deutsch. Das ist **standardmäßig aus**.
- Der fertige Text wird vollständig als Vorschau gezeigt. „Senden oder kopieren“ öffnet das Teilen-Menü des Handys (WhatsApp, Telegram, E-Mail …) oder kopiert den Text (`ShareButton`). Die Nutzerin entscheidet, an wen er geht, z. B. an die Person, die ihr die App empfohlen hat.
- Ausgewählte Antworten stehen in der Sprache der Lernenden und in Klammern auf Englisch, damit die Entwickler:innen sie lesen können.
- Nichts wird gespeichert. Beim Verlassen der Seite ist der Entwurf weg. Kein `AppState`-Feld, daher keine Speichermigration.
- Bewusst **keine fest eingetragene Empfängeradresse**. Siehe „Offene Punkte“.

### Ukrainische Texte gegenlesen (`npm run export-uk`)
- `scripts/export-uk.mjs` sammelt alle `{ uk, en }`-Texte aus `src/content/*.json` und alle UI-Texte aus `src/i18n.ts`, rund 1.250 Zeilen.
- Ausgabe: `review/uk-review.csv` (UTF-8 mit BOM, öffnet in Excel, LibreOffice, Google Sheets). Spalten: Wo (stabile ID-Pfade, z. B. `m11l3-weit.tr`, `ui:fbTitle`), Deutsch, Englisch, Ukrainisch, Korrektur, Kommentar. Der Ordner `review/` ist in `.gitignore`.
- Nur bestimmte Bereiche: `npm run export-uk -- m6 m7 ui` (Dateinamen ohne `.json`, `ui` = `src/i18n.ts`, `lid` = Testfragen „Leben in Deutschland“, etwa 2.100 Zeilen). Welche Bereiche noch nicht gegengelesen sind, steht in [Mehrsprachigkeit](../mehrsprachigkeit/README.md).
- Rücklauf: Korrekturen von Hand in die JSON-Dateien bzw. `i18n.ts` übernehmen, dann die Zeile in der Mehrsprachigkeits-Liste streichen und den Code-Kommentar `NOCH NICHT GEGENGELESEN` entfernen.

### Prüftermine (`asOf`)
- `knowledge.json`, `letters.json` und Module mit wechselnden Fakten (derzeit `m11.json`: Tickets) haben ein Feld `asOf` (`"JJJJ-MM"`).
- `check-content` gibt eine **Warnung** (kein Fehler, der Build läuft weiter) aus, wenn ein `asOf` älter als 6 Monate ist (`REVIEW_MONTHS`). Die Warnung erscheint lokal und im Log des GitHub-Actions-Builds.
- Prüfen heißt: Inhalte mit den offiziellen Quellen abgleichen, Fehler korrigieren, `asOf` auf den aktuellen Monat setzen. Nächster regulärer Termin: **Mai 2027** (für `knowledge`, Stand 2026-11), Juni 2027 für `letters` und `m11`.

### Gesprächsleitfaden für Testsitzungen
Ca. 30 Minuten, am Handy der Testperson, in ihrer Sprache (oder mit einer vertrauten Person, die übersetzt). Trauma-sensibel: freiwillig, jederzeit abbrechbar, keine Fragen zu Flucht oder Krieg, kein Prüfungsgefühl.

1. **Einstieg (2 Min.):** „Wir testen die App, nicht Sie. Es gibt keine falschen Antworten. Sagen Sie einfach, was Sie denken.“ Erlaubnis für Notizen erfragen, keine Ton- oder Videoaufnahme ohne ausdrücklichen Wunsch.
2. **Freies Benutzen (10 Min.):** „Zeigen Sie mir, wie Sie die App normalerweise benutzen.“ Beobachten und nicht helfen. Notieren, wo sie zögert, zurückgeht oder rät.
3. **Kleine Aufgaben (10 Min.)**, je nach Stand eine bis drei:
   - eine neue Lektion beginnen und bis zur ersten Übung kommen,
   - in der Sofort-Hilfe den Satz „Ich brauche einen Arzt“ finden und vorspielen,
   - eine Lektion mit Satzbausteinen (Lücke) machen,
   - die eigene Rückmeldung über „Відгук“ abschicken.
4. **Fragen (8 Min.):**
   - Wann und wo benutzen Sie die App? Wie lange am Stück?
   - Welche Situation der letzten Woche war auf Deutsch schwierig? (→ Ideen für neue Inhalte)
   - Haben Sie einen Satz aus der App schon im echten Leben benutzt?
   - Was hat Sie gestört oder verwirrt? Ist etwas zu schnell, zu lang, zu klein?
   - Sind die ukrainischen Texte natürlich? Stolpern Sie über ein Wort?
5. **Abschluss:** Danken. Fragen, ob ein nächstes Gespräch in ca. 4 Wochen in Ordnung ist.

Ergebnisse kurz und **ohne Namen** als Notiz festhalten (Datum, Beobachtung, Idee) und in die passenden Feature-Dokus unter „Offene Punkte“ übertragen.

## Dateien
`src/screens/Feedback.tsx`, `src/components/ShareButton.tsx`, `src/i18n.ts` (Block „Paket 10“, `fb*`), `scripts/export-uk.mjs`, `scripts/check-content.mjs` (`checkAsOf`), `package.json` (`export-uk`)

## Erweitern
- Neue Frage: Schlüssel in `i18n.ts` (uk + en), in `Feedback.tsx` in `HELPS`/`EASE` aufnehmen oder als eigenen Abschnitt.
- Neue Inhaltsdatei mit wechselnden Fakten: Feld `asOf` setzen und in `check-content.mjs` `checkAsOf` aufrufen. Bei Modulen genügt das Feld.

## Offene Punkte & Ideen
- **Empfänger:** Eine feste E-Mail-Adresse oder einen Messenger-Kontakt für Rückmeldungen einrichten? Dazu wäre eine eigene, öffentliche Projekt-Adresse nötig, keine private. Bis dahin geht die Rückmeldung an die Person, die die App weitergegeben hat.
- Erste Testsitzung mit der Testnutzerin durchführen und den Leitfaden danach anpassen.
- Gegenlese-Tabelle an die Testnutzerin geben, sinnvoll in Portionen (z. B. `ui` + `m1`–`m3` zuerst).
- Später: kurze Rückmeldung direkt nach einer Lektion („War das zu lang?“), nur wenn Gespräche zeigen, dass das gewünscht ist.

## Verlauf
- 2026-12-01: Rückmeldung ohne Server, Gegenlese-Export, Warnung bei alten `asOf`-Daten, Gesprächsleitfaden (Recherche-Empfehlung 20).
