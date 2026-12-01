# Kurs (Module & Lektionen)
**Stand:** 2026-12-01 · **Status:** live

## Zweck
Der Lernpfad: Module zu Alltagssituationen, jedes mit Lektionen aus Wörtern und Sätzen, einem „Gut zu wissen“-Abschnitt und optional einem Dialog. Reihenfolge = Priorität im Alltag Neuankommender.

## Aktueller Inhalt (351 Einträge)
| # | Modul | Datei | Lektionen | Dialog in |
|---|---|---|---|---|
| – | 🔤 Buchstaben & Laute (optional) | `m0.json` | Gleich aussehen, anders klingen · Typisch deutsche Laute · Lang oder kurz? (Minimalpaare) | – |
| 1 | 👋 Erste Schritte | `m1.json` | Hallo & Tschüss · Sich vorstellen · Ich verstehe nicht · Zahlen 0–12 · Zahlen bis 100 | m1l2 (Sprachkurs) |
| 2 | 🩺 Notfall & Gesundheit | `m2.json` | Notfall · Der Körper · Schmerzen & Symptome · Beim Arzt & in der Apotheke | m2l4 (Arzt anrufen) |
| 3 | 🏛️ Behörden | `m3.json` | Ämter & Termine · Dokumente · Formulare ausfüllen · Briefe vom Amt | m3l2 (Bürgeramt) |
| 4 | 🛒 Einkaufen & Geld | `m4.json` | Im Supermarkt · Preise & Bezahlen · Pfand & Öffnungszeiten | m4l2 (Kasse) |
| 5 | 🏠 Wohnen | `m5.json` | Die Wohnung · Miete & Vermieter · Müll & Hausordnung | m5l2 (Hausmeister) |
| 6 | 🎒 Kita & Schule | `m6.json` | Ein Platz in der Kita · In der Schule · Krank melden & Elterngespräch | m6l1 (Kita anrufen), m6l3 (Schule: Kind krank) |
| 7 | 🧸 Beim Kinderarzt | `m7.json` | Termin & Vorsorge · Mein Kind ist krank | m7l2 (Kinderärztin) |
| 8 | 🏢 Jobcenter & Ausländerbehörde | `m8.json` | Einen Termin bekommen · Bei der Ausländerbehörde · Beim Jobcenter | m8l2 (Aufenthaltserlaubnis verlängern) |
| 9 | 💼 Arbeit & Anerkennung | `m9.json` | Beruf & Anerkennung · Am Arbeitsplatz | m9l2 (beim Chef krankmelden) |
| 10 | 🏡 Nachbarn & Small Talk | `m10.json` | Im Treppenhaus · Zusammen etwas planen | m10l2 (Hoffest planen, DTZ „gemeinsam planen“) |

## Wie es funktioniert
- Datenmodell in `src/content/types.ts`: `Module` → `Lesson` → `Item` (`id`, `de`, `tr.{uk,en}`, optional `note`), `Lesson.dialog` optional, `Lesson.canDo` und `Lesson.mission` Pflicht (siehe [Fortschritt](../fortschritt/README.md)).
- Modulansicht: Button „Spickzettel teilen“ (alle Sätze + Dialoge als Text).
- `src/content/index.ts` lädt alle Module (Reihenfolge = Anzeige), baut einen Index `findItem / findLesson / findModule`.
- Startseite schlägt per „Weiterlernen“-Karte die erste nicht abgeschlossene Lektion in Kursreihenfolge vor. **Optionale Module** (`"optional": true`, derzeit nur m0) werden dabei übersprungen, stehen ohne Nummer mit Schild „Optional“ in der Liste, und neue Nutzer:innen sehen unter der Startkarte einen Link dorthin.
- Eine Lektion gilt als abgeschlossen, wenn sie einmal durchgespielt wurde (`completedLessons`). Ihre Wörter kommen dann in die [Wiederholung](../wiederholung/README.md).

## Dateien
`src/content/m*.json`, `src/content/index.ts`, `src/content/types.ts`, `src/screens/Home.tsx`, `src/screens/ModuleView.tsx`, `scripts/check-content.mjs`

## Erweitern
**Neues Modul:**
1. `src/content/mN.json` anlegen (Struktur wie `m3.json`).
2. In `src/content/index.ts` importieren und in `modules` eintragen.
3. `npm run build`: die Inhaltsprüfung meldet fehlende Übersetzungen, doppelte IDs, Lektionen mit < 4 Einträgen.

**Regeln für Einträge:**
- IDs: `m<Modul>l<Lektion>-<kurzname>`, z. B. `m3l2-reisepass`. **Nie umbenennen**, sonst geht Fortschritt verloren.
- Nomen immer mit Artikel (`der Brief`). Höflich mit „Sie“.
- **Minimalpaare:** `pair` zeigt auf den Partner in derselben Lektion (gegenseitig, sonst Fehler in der Inhaltsprüfung). Der Partner steht dann immer unter den Antwortoptionen, und Hörübungen kommen für solche Einträge häufiger (`exercises.ts`).
- 8–12 Einträge pro Lektion, mindestens 4 (für Multiple-Choice-Ablenker).
- Sätze ohne „…“ mit ≥ 3 Wörtern werden automatisch auch als „Satz bauen“ abgefragt. Platzhalter „…“ nur, wo die Lernende selbst etwas einsetzt.
- `note` für Grammatik-/Kulturhinweise, kurz halten.
- Jede Lektion braucht ein `canDo` („Ich kann …“), ID `cando-<lektionsId>`, und eine `mission`, ID `mission-<lektionsId>`.
- **Kontrastive Hinweise** für Ukrainisch sprechende Lernende stehen dort, wo das Phänomen zuerst vorkommt: Wortstellung in Fragen (`m1l2-wieheissen`), Verb an zweiter Stelle (`m1l3-wenig`), Artikel/Genus mit Farberklärung (`m2l2-kopf`). Weitere Stellen: Nebensatz (Verb am Ende), Vokallänge.

## Offene Punkte & Ideen
- Ukrainische Übersetzungen von Muttersprachlerin gegenlesen lassen (alle Module).
- Weitere Module: Unterwegs (ÖPNV, Deutschlandticket), Uhrzeit & Termine, Bank & Post.
- Modul 3 (Behörden) und Modul 8 überschneiden sich leicht (Jobcenter, Ausländerbehörde als Wörter in m3l1). Bewusst: m3 = Grundwortschatz, m8 = konkrete Gespräche.
- Satzbausteine mit Slot-Variation („Ich brauche **einen Termin / ein Formular / eine Bescheinigung**“) als eigene Übungsart (Recherche-Empfehlung 10, noch offen).
- Freischaltlogik? Bewusst keine: alle Module sind frei wählbar.
- Einstufung: Wer schon etwas kann, sollte Lektionen überspringen können.

## Verlauf
- 2026-11-30: Module 1–2 (MVP), danach Module 3–5 mit Dialogen.
- 2026-11-30: Kontrastive Grammatikhinweise, Trauma-Check der Inhalte (Recherche-Empfehlungen 6 + 7).
- 2026-12-01: „Ich kann …“-Satz für jede der 19 Lektionen (Recherche-Empfehlung 8).
- 2026-12-01: Optionales Einstiegsmodul m0 „Buchstaben & Laute“ mit Minimalpaaren zur Vokallänge, 31 Einträge (Recherche-Empfehlung 12).
- 2026-12-01: Module 8 (Jobcenter & Ausländerbehörde), 9 (Arbeit & Anerkennung), 10 (Nachbarn & Small Talk), 70 neue Einträge, 3 Dialoge (Recherche-Empfehlung 10, Runde 2).
- 2026-12-01: Module 6 (Kita & Schule) und 7 (Kinderarzt), 51 neue Einträge, 3 Dialoge (Recherche-Empfehlung 10, Runde 1).
- 2026-12-01: Mini-Mission für jede Lektion, Spickzettel pro Modul (Recherche-Empfehlung 13).
