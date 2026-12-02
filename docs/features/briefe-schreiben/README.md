# Brief verstehen & E-Mail schreiben
**Stand:** 2026-12-03 · **Status:** live

## Zweck
Zwei Alltagsaufgaben, bei denen Neuankommende oft allein sind: **Behördenbriefe lesen** und **kurze, höfliche E-Mails schreiben**. Grundlage: [Recherche](../../research/2026-11-recherche-bericht.md), Empfehlung 11. „Brief verstehen“ auf Ukrainisch fehlt bei den bestehenden Angeboten. Das Schreiben entspricht dem DTZ-Prüfungsteil „kurzer Brief/E-Mail“.

## Wie es funktioniert
### Brief verstehen (`#/briefe`, `src/screens/Letters.tsx`, `src/content/letters.json`)
- Drei **Musterbriefe mit erfundenen Daten** („Jobcenter Musterstadt“): Einladung zum Gespräch, Bescheid mit Widerspruchsfrist, Aufforderung zur Mitwirkung (Unterlagen nachreichen).
- Ansicht: Der ganze Brief steht auf „Papier“, der aktuelle Abschnitt ist markiert. Darunter die Erklärung in der Erklärsprache plus Schlüsselwörter. Antippen eines Abschnitts springt dorthin.
- Am Ende: „Was tun“ (Checkliste), nützliche Sätze zum Anhören, Hinweis auf kostenlose Migrationsberatung.
- `asOf` (Monat der Prüfung) und der Hinweis „Orientierung, keine Rechtsberatung“ stehen in der Liste. Bewusst keine Beträge; Fristen nur, wo sie gesetzlich stabil sind (Widerspruch: in der Regel ein Monat).

### E-Mail schreiben (`#/schreiben`, `src/screens/Writing.tsx`, `src/content/writing.json`)
- Sechs Aufgaben im DTZ-Stil, jede mit Pflichtfeld `level`. Die Liste zeigt das Niveau als Schild.
  - **A2** (je 4 Schritte): Arzttermin absagen, Kita über Krankheit informieren, Vermieter um Reparatur bitten.
  - **B1** (je 6 Schritte, mehrere Leitpunkte wie im DTZ):
    - Beschwerde bei der Hausverwaltung (Heizung): Problem, was schon getan, Erwartung, Erreichbarkeit.
    - Anfrage an die Volkshochschule (Kurszeiten, Kinderbetreuung, Anmeldung).
    - Halbformelle Bitte an die Nachbarin („Liebe Frau Becker“, „Viele Grüße“): Register-Unterschied formell ↔ halbformell.
- Schritt für Schritt: Anrede → Grund → Bitte → Gruß. Pro Schritt 3 Optionen (gemischt), genau eine passt. **Jede** Option hat eine Erklärung (`why`), auch die falschen („zu umgangssprachlich“, „für einen Mann: geehrter“). Falsch = einfach eine andere wählen, ohne Punkte oder Strafe.
- Die E-Mail wächst oben mit. Am Ende: Anhören, Kopieren/Teilen (`ShareButton`), damit man sie für die eigene Situation anpassen kann.
- Eine fertige Aufgabe zählt als „Tag mit Deutsch“ (`markActive`).

### Einstieg
Einstieg: zwei Zeilen „Briefe verstehen“ und „E-Mail schreiben“ im Tab **Üben** (`#/ueben`), unter dem Artikeltraining.

## Dateien
`src/content/letters.json`, `src/content/writing.json`, `src/content/types.ts` (`Letter`, `WritingTask`), `src/content/index.ts`, `src/screens/Letters.tsx`, `src/screens/Writing.tsx`, `src/screens/Home.tsx`, `src/App.tsx`, `scripts/check-content.mjs`

## Erweitern
- **Neuer Musterbrief:** Eintrag in `letters.json` mit eindeutiger `id` (`brief-…`), `parts` (je `id`, `label`, `de`, `explain`, `words`), `todo`, `phrases`. Nur erfundene Absender und Nummern, nichts, was wie ein echter Bescheid aussieht. Zeilenumbrüche nur bei Adresse, Listen, Überschriften.
- **Neue Schreibaufgabe:** Eintrag in `writing.json` (`mail-…`) mit `level` (`A1`/`A2`/`B1`). Die Inhaltsprüfung verlangt mind. 3 Schritte, genau eine richtige Option pro Schritt und eine Erklärung für jede Option.
- `asOf` in `letters.json` bei jeder inhaltlichen Prüfung aktualisieren.

## Offene Punkte & Ideen
- Weitere Briefe: Ausländerbehörde (Termin, Fiktionsbescheinigung), Krankenkasse, Rundfunkbeitrag, Mahnung.
- Eigenen Brief fotografieren und Abschnitte erkennen? Nur mit Texterkennung auf dem Gerät, sonst nicht (Datenschutz).
- Freies Schreiben mit Checkliste der DTZ-Leitpunkte (ohne automatische Korrektur).
- Ukrainische Texte gegenlesen lassen, Musterbriefe von einer Beratungsstelle prüfen lassen.

## Verlauf
- 2026-12-02: 3 B1-Aufgaben (Beschwerde, Anfrage, halbformelle Bitte) und `level` pro Aufgabe (Recherche-Empfehlung 16, siehe auch [DTZ & B1](../dtz/README.md)).
- 2026-12-01: Musterbrief „Einladung“: „Bürgergeld“ durch „Leistungen“ ersetzt (Name der Leistung nach der Reform offen).
- 2026-12-01: 3 Musterbriefe, 3 Schreibaufgaben (Recherche-Empfehlung 11).
