# Artikeltraining (der / die / das)
**Stand:** 2026-12-03 · **Status:** in Arbeit (Branch `feature/artikeltrainer`)

## Zweck
Artikel sind eine der häufigsten Fehlerquellen. Der Trainer übt sie getrennt von der Wortbedeutung: Nomen ohne Artikel sehen, der/die/das wählen, danach eine passende Eselsbrücke bekommen (Endungsregel, zusammengesetztes Wort oder Ausnahme).

## Wie es funktioniert
- **Einstieg:** Zeile „Artikel: der, die, das“ im Tab **Üben** (`#/ueben`, mit Zähler für fällige Artikel) → `#/artikel` (Übersicht) → `#/artikel/ueben` (Übung).
- **Übersicht** (`ArticlesHome`): kurze Erklärung, Fortschritt, „Trainieren“, allgemeine Merktipps (`tips`) und Endungsregeln (`rules`) aus `src/content/articles.json`.
- **Nomen** kommen direkt aus dem Kurs: jedes Item, dessen `de` mit `der/die/das ` beginnt. Plurale (`plural` in `articles.json`) fehlen, denn „die“ sagt dort nichts über das Geschlecht. Neue Kurs-Nomen sind automatisch dabei.
- **Übung** (`ArticleDrill`): „? Wohnung“ + Übersetzung, drei große Knöpfe in den Artikelfarben. Nach der Antwort wird das Nomen mit Artikel gezeigt und vorgelesen, dazu die Eselsbrücke. Falsch beantwortete Nomen kommen **einmal** am Ende wieder.
- **Eselsbrücke** (`explain` in `src/articles.ts`): Erst wird geprüft, ob das letzte Wortteil ein bekanntes Kurs-Nomen ist (die Miete → die Kaltmiete), sonst gilt die längste passende Endung. Passt der Artikel nicht zur Regel, wird es als **Ausnahme** markiert (der Käse trotz -e).
- **Auswahl einer Runde** (`pickArticleSession`, 10 Nomen): fällige Artikel zuerst, dann neue Nomen aus schon gelernten Wörtern, dann neue in Kursreihenfolge. Sind es weniger als 5, wird mit anderen geübten Nomen aufgefüllt.
- **Wiederholung:** eigene Karten mit Schlüssel `<itemId>#art` in `state.cards`, gleiches Leitner-System wie bei den Wörtern. Die Wahl des Artikels zählt als aktiver Abruf (`productive = true`). Die normale Wiederholung ignoriert diese Karten, weil `findItem` sie nicht kennt. Speicherformat bleibt `version: 1`.
- **Inhaltsprüfung** (`check-content`): Regeln mit `strength: "always"` dürfen bei keinem Kurs-Nomen verletzt werden, und zusammengesetzte Wörter müssen den Artikel ihres letzten Wortes haben. `node scripts/check-content.mjs --articles` zeigt, welche Nomen welcher Regel zugeordnet sind.

## Dateien
`src/content/articles.json`, `src/articles.ts`, `src/screens/Articles.tsx`, `src/App.tsx` (Routen), `src/screens/Home.tsx` (Banner), `src/i18n.ts`, `src/styles.css` („Article trainer“), `scripts/check-content.mjs`

## Erweitern
- **Neue Endungsregel:** Eintrag in `rules` mit `id`, `article`, `endings` (klein geschrieben), `strength` und `text` (uk + en). `check-content` meldet, falls ein Kurs-Nomen die Regel bricht. Dann `strength: "mostly"` setzen und die Ausnahme im Text nennen.
- **Neuer Merktipp:** Eintrag in `tips`.
- **Neues Plural-Nomen im Kurs:** dessen `id` in `plural` eintragen.

## Offene Punkte & Ideen
- **Ukrainische Texte von Muttersprachlern gegenlesen lassen** (Merktipps, Regeln, UI-Texte).
- `article` auch als Übungsart in Lektionen und in der normalen Wiederholung einsetzen.
- Schwierigere Stufe im Satzbau: Artikel-Lücken mit der/die/das/den/dem (siehe [Übungen](../uebungen/README.md)).
- Mehr Regeln, sobald der Kurs passende Nomen enthält (z. B. -or, -ent für Personen, -ik).
- Plural-Übung (die Eier ← das Ei), sobald der Kurs Singular und Plural hat.

## Verlauf
- 2026-12-01: Erste Version: Übersicht, Übung, Eselsbrücken, eigene Wiederholungskarten, Inhaltsprüfung.
