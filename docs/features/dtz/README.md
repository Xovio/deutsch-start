# DTZ-Prüfung & B1
**Stand:** 2026-12-03 · **Status:** live

## Zweck
Recherche-Empfehlung 16: **Bis B1 erweitern, aber nicht duplizieren.**
- Der Integrationskurs endet mit dem „Deutsch-Test für Zuwanderer“ (DTZ). Ergebnis ist A2 oder B1. B1 wird z. B. für die Einbürgerung verlangt.
- Deutsch Start bleibt bei Alltagssituationen. Ein vollständiges A1–B1-Curriculum gibt es schon kostenlos: vhs-Lernportal und DW „Nicos Weg“ mit Ukrainisch. Dorthin **verlinken** wir, statt es nachzubauen.
- Selbst ergänzt wird nur, was prüfungsnah und alltagstauglich ist:
  - ein Überblick über die Prüfung,
  - Redemittel für die mündliche Prüfung,
  - B1-Schreibaufgaben (siehe [Brief verstehen & E-Mail schreiben](../briefe-schreiben/README.md)).

## Wie es funktioniert
- **Einstieg:** Zeile „Іспит DTZ і рівень B1“ im Tab **Üben** unter „Іспити“ (nach dem Test „Leben in Deutschland“), Route `/dtz`.
- **Einleitung:** Was der DTZ ist, Dauer (schriftlich etwa 100 Minuten, mündlich etwa 15 Minuten zu zweit), Ergebnis A2/B1.
- **Prüfungsteile:** Hören, Lesen, Schreiben, Sprechen. Je eine kurze Erklärung, dazu ein Knopf „In der App üben“ (`practice`-Route):
  - Lesen → `/briefe`,
  - Schreiben → `/schreiben`,
  - Sprechen → `/lesson/m10l2` („Zusammen etwas planen“).
- **Redemittel:** 25 Sätze in 4 Gruppen: über sich sprechen, Bild und Erfahrungen, gemeinsam planen, Meinung sagen.
  - Darstellung wie in der Sofort-Hilfe: antippen = vorlesen und groß zeigen, dazu ein Lautsprecher-Knopf.
  - Die Gruppen sind **nicht nach Teilnummern** geordnet. Die Reihenfolge der Teile unterscheidet sich je nach Format: im DTZ ist „gemeinsam planen“ Teil 3, im neueren telc-Format A2·B1 Teil 2 (Quelle: telc-/Goethe-Übungsmaterial, geprüft am 2026-12-02).
  - Bewusst Sie-Form. Im Kurs duzt man sich oft. Das passt dann auch, wird aber nicht vorausgesetzt.
- **Links „Повний курс до B1 — безкоштовно“:**
  - vhs-Lernportal: kostenlos, A1–B1, Registrierung nötig, Oberfläche Deutsch.
  - DW Nicos Weg: kostenlos, A1–B1, Erklärungen auf Ukrainisch.
  - Ein Hinweis sagt, dass die Seiten Internet brauchen und nicht zu Deutsch Start gehören. Links öffnen in einem neuen Tab (`rel="noopener noreferrer"`). Es wird nichts eingebettet, keine Drittanbieter-Skripte.
- **Hinweis am Ende:** Das Format kann sich ändern; aktuelle Infos gibt es beim Kursträger oder beim BAMF. Dazu der Stand (`asOf`).
- Keine Speicheränderung: Die Seite ist reine Information.

## Dateien
- `src/content/dtz.json`: `asOf`, `intro`, `note`, `parts[]` (`practice` optional), `phraseGroups[]` (Sätze im Format der Sofort-Hilfe, IDs `dtz-…`), `links[]`.
- `src/screens/Dtz.tsx`, Route in `src/App.tsx`, Zeile in `src/screens/Practice.tsx`.
- `src/content/types.ts`: `DtzContent`; `Level` um `B1` erweitert. `WritingTask.level` ist ein Pflichtfeld.
- `scripts/check-content.mjs` prüft:
  - Übersetzungen und eindeutige IDs,
  - `practice` ist eine App-Route, und `/lesson/…` muss es geben,
  - Links mit `https://`,
  - `asOf`,
  - `level` der Schreibaufgaben.

## Erweitern
- **Neue Redemittel:** In eine bestehende Gruppe in `dtz.json` mit neuer `id` (`dtz-…`). Immer `uk` und `en`.
- **Neuer Link:** Nur kostenlose, werbefreie Angebote ohne Pflicht zu Tracking. In `text` sagen, ob ein Konto nötig ist und in welcher Sprache die Seite ist.
- **Übungsknopf:** `practice` auf eine bestehende Route setzen. `check-content` prüft Lektions-IDs.

## Offene Punkte & Ideen
- **Lesen/Hören im DTZ-Format:** z. B. Anzeigen zuordnen, Ansagen am Bahnhof. Kurze Aufgaben, die an die Lektionen anknüpfen.
- **Bildbeschreibung mit eigenen Bildern** (nur selbst erstellte oder frei lizenzierte, trauma-sensibel).
- **Redemittel ins Wiederholungssystem** übernehmen (als Karten), falls Testnutzer:innen das wünschen.
- **Größe des Haupt-Bundles:** etwa 553 KB, Vite warnt ab 500 KB. Textinhalte wie `dtz.json`, `letters.json` und `writing.json` könnten wie der LiD-Katalog per `import()` nachgeladen werden.
- **Ukrainisch** gegenlesen lassen.

## Verlauf
- 2026-12-02: Erste Version: Prüfungsüberblick, 25 Redemittel, Links zu vhs-Lernportal und DW, 3 B1-Schreibaufgaben, `level` für Schreibaufgaben.
