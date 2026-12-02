# Wissensdatenbank „Deutschland verstehen“
**Stand:** 2026-12-03 · **Status:** live (11 Artikel) · **Inhaltlich geprüft:** gegen Recherche 2026-11 (keine überholten Rechtsangaben gefunden), fachliche Prüfung durch Beratungsstelle steht aus

## Zweck
Erklären, was in Deutschland **anders** läuft als in vielen Herkunftsländern (Post statt App, Termine, Anmeldung, Verträge …), in der Muttersprache und mit Bezug zum Sprachkurs.

## Wie es funktioniert
- `knowledge.json`: `asOf` (Stand, JJJJ-MM), `categories`, `articles`.
- Artikel: `id`, `icon`, `category`, `title`, `summary`, `paragraphs`, optional `tips` („Was tun?“), `words` (IDs von Kurseinträgen → mit Vorlese-Knopf), `sources` (offizielle https-Links).
- Stand-Datum wird oben in jedem Artikel angezeigt.
- Geöffnete Artikel werden als gelesen markiert (`readArticles`), Zähler oben in der Liste. Erreichbar über den Tab **Wissen** (`#/wissen`).
- Routen: `#/wissen`, `#/wissen/<id>`.

## Artikel
| Kategorie | Artikel (`id`) |
|---|---|
| Behörden & Post | Briefe statt Apps (`k-post`) · Anmeldung (`k-anmeldung`) · Termine (`k-termine`) · Rundfunkbeitrag (`k-rundfunk`) |
| Gesundheit | Krankenkasse & Hausarzt (`k-gesundheit`) |
| Geld & Verträge | Bargeld, Karte, Konto (`k-konto`) · SCHUFA (`k-schufa`) · Verträge & Kündigung (`k-vertraege`) |
| Alltag | Sonntagsruhe (`k-sonntag`) · Müll & Pfand (`k-muell`) · Umgangsformen (`k-umgang`) |

## Regeln
- Kurz, konkret, handlungsorientiert. Keine Rechtsberatung, Hinweis wird automatisch angezeigt.
- Beträge/Fristen, die sich ändern, nur ungefähr und mit offizieller Quelle.
- Quellen: nur offizielle oder seriöse Stellen (Behörden, Verbraucherzentrale, Handbook Germany …).
- Nach fachlicher Prüfung `asOf` aktualisieren.

## Dateien
`src/content/knowledge.json`, `src/screens/Knowledge.tsx`, Prüfung in `scripts/check-content.mjs`

## Offene Punkte & Ideen
- **Fachliche Prüfung** aller Artikel (z. B. durch Migrationsberatung).
- Weitere Themen: Integrationskurs, Kita & Schule, Arbeit & Steuern (Steuer-ID, Lohnsteuerklasse), ÖPNV & Deutschlandticket, Versicherungen (Haftpflicht), Führerschein umschreiben, Aufenthaltstitel verlängern, Einbürgerung (Voraussetzungen).
- „Brief verstehen“: typische Behördenbriefe Schritt für Schritt erklärt.
- Suche über alle Artikel.
- Verknüpfung andersherum: aus einer Lektion zum passenden Artikel springen.
