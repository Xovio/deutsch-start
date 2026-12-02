# Kurs (Module & Lektionen)
**Stand:** 2026-12-03 · **Status:** live

## Zweck
Der Lernpfad: Module zu Alltagssituationen, jedes mit Lektionen aus Wörtern und Sätzen, einem „Gut zu wissen“-Abschnitt und optional einem Dialog. Reihenfolge = Priorität im Alltag Neuankommender.

## Aktueller Inhalt (404 Einträge)
| # (Anzeige) | Modul | Niveau | Datei | Lektionen | Dialog in |
|---|---|---|---|---|---|
| – | 🔤 Buchstaben & Laute (optional) | A1 | `m0.json` | Gleich aussehen, anders klingen · Typisch deutsche Laute · Lang oder kurz? (Minimalpaare) | – |
| 1 | 👋 Erste Schritte | A1 | `m1.json` | Hallo & Tschüss · Sich vorstellen · Ich verstehe nicht · Zahlen 0–12 · Zahlen bis 100 | m1l2 (Sprachkurs) |
| 2 | 🩺 Notfall & Gesundheit | A1 | `m2.json` | Notfall · Der Körper · Schmerzen & Symptome · Beim Arzt & in der Apotheke | m2l4 (Arzt anrufen) |
| 3 | 🏛️ Behörden | A1 | `m3.json` | Ämter & Termine · Dokumente · Formulare ausfüllen · Briefe vom Amt · Satzbausteine: Ich brauche … (Slot-Variation) | m3l2 (Bürgeramt) |
| 4 | 🛒 Einkaufen & Geld | A1 | `m4.json` | Im Supermarkt · Preise & Bezahlen · Pfand & Öffnungszeiten | m4l2 (Kasse) |
| 5 | 🏠 Wohnen | A1 | `m5.json` | Die Wohnung · Miete & Vermieter · Müll & Hausordnung | m5l2 (Hausmeister) |
| 6 | 🚌 Unterwegs | A1 | `m11.json` | Bus & Bahn · Fahrkarten & Deutschlandticket · Nach dem Weg fragen · Uhrzeit & Fahrplan | m11l3 (nach dem Weg fragen), m11l4 (an der Haltestelle) |
| 7 | 🎒 Kita & Schule | A1 | `m6.json` | Ein Platz in der Kita · In der Schule · Krank melden & Elterngespräch | m6l1 (Kita anrufen), m6l3 (Schule: Kind krank) |
| 8 | 🧸 Beim Kinderarzt | A1 | `m7.json` | Termin & Vorsorge · Mein Kind ist krank | m7l2 (Kinderärztin) |
| 9 | 🏢 Jobcenter & Ausländerbehörde | A2 | `m8.json` | Einen Termin bekommen · Bei der Ausländerbehörde · Beim Jobcenter | m8l2 (Aufenthaltserlaubnis verlängern) |
| 10 | 💼 Arbeit & Anerkennung | A2 | `m9.json` | Beruf & Anerkennung · Am Arbeitsplatz | m9l2 (beim Chef krankmelden) |
| 11 | 🏡 Nachbarn & Small Talk | A2 | `m10.json` | Im Treppenhaus · Zusammen etwas planen | m10l2 (Hoffest planen, DTZ „gemeinsam planen“) |

## Wie es funktioniert
- Datenmodell in `src/content/types.ts`: `Module` → `Lesson` → `Item` (`id`, `de`, `tr.{uk,en}`, optional `note`), `Lesson.dialog` optional, `Lesson.canDo` und `Lesson.mission` Pflicht (siehe [Fortschritt](../fortschritt/README.md)).
- **Niveau:** Jedes Modul hat ein Pflichtfeld `level` (`"A1"` oder `"A2"`; der Typ `Level` kennt seit 2026-12-02 auch `"B1"`, derzeit nur für Schreibaufgaben genutzt, grobe Einordnung nach dem Gemeinsamen Europäischen Referenzrahmen). Die Inhaltsprüfung lehnt fehlende oder andere Werte ab. Angezeigt wird es als Schild in der Modulliste und mit kurzer Erklärung oben in der Modulansicht (`levelHint`). Es ist nur Orientierung, z. B. für Kursleitungen. Alle Module bleiben frei wählbar.
- **Satzbausteine (Slot-Variation):** Einträge mit `slot` (dem austauschbaren Teil, z. B. `"einen Termin"`) bilden mit anderen Einträgen derselben Lektion und demselben Rahmen eine Gruppe („Ich brauche ___.“). Geübt werden sie zusätzlich mit der Übungsart `slot` (siehe [Übungen](../uebungen/README.md)). Jede Variante ist ein eigener Eintrag mit eigener ID und eigenem Fortschritt.
- Modulansicht: Button „Spickzettel teilen“ (alle Sätze + Dialoge als Text).
- `src/content/index.ts` lädt alle Module (Reihenfolge = Anzeige), baut einen Index `findItem / findLesson / findModule`.
- Startseite schlägt per „Weiterlernen“-Karte die erste nicht abgeschlossene Lektion in Kursreihenfolge vor. **Optionale Module** (`"optional": true`, derzeit nur m0) werden dabei übersprungen, stehen ohne Nummer mit Schild „Optional“ in der Liste, und neue Nutzer:innen sehen unter der Startkarte einen Link dorthin.
- Eine Lektion gilt als abgeschlossen, wenn sie einmal durchgespielt wurde (`completedLessons`). Ihre Wörter kommen dann in die [Wiederholung](../wiederholung/README.md). Gespeichert wird **sofort beim Erreichen des Abschluss-Bildschirms**, nicht erst beim Knopf (seit 2026-12-03, siehe [Übungen](../uebungen/README.md)).
- **„Корисно знати“ vor der ersten Lektion:** Solange in einem Modul noch keine Lektion abgeschlossen ist, zeigt der Start einer Lektion zuerst das `info` des Moduls (`src/screens/ModuleIntro.tsx`) mit „Почати урок →“. Auf der Modulseite bleibt es eingeklappt. Kein Speicherfeld: Wer abbricht, sieht es beim nächsten Start noch einmal.
- Mengenangaben („11 слів“, „0/5 уроків“) mit richtigen Pluralformen über `plural()` (siehe [Mehrsprachigkeit](../mehrsprachigkeit/README.md)).

## Dateien
`src/content/m*.json`, `src/content/index.ts`, `src/content/types.ts`, `src/screens/Home.tsx`, `src/screens/ModuleView.tsx`, `scripts/check-content.mjs`

## Erweitern
**Neues Modul:**
1. `src/content/mN.json` anlegen (Struktur wie `m3.json`), mit `level` (`A1`/`A2`).
2. In `src/content/index.ts` importieren und in `modules` eintragen.
3. `npm run build`: die Inhaltsprüfung meldet fehlende Übersetzungen, doppelte IDs, Lektionen mit < 4 Einträgen.

**Regeln für Einträge:**
- IDs: `m<Modul>l<Lektion>-<kurzname>`, z. B. `m3l2-reisepass`. **Nie umbenennen**, sonst geht Fortschritt verloren.
- Nomen immer mit Artikel (`der Brief`). Höflich mit „Sie“.
- **Minimalpaare:** `pair` zeigt auf den Partner in derselben Lektion (gegenseitig, sonst Fehler in der Inhaltsprüfung). Der Partner steht dann immer unter den Antwortoptionen, und Hörübungen kommen für solche Einträge häufiger (`exercises.ts`).
- 8–12 Einträge pro Lektion, mindestens 4 (für Multiple-Choice-Ablenker).
- Sätze ohne „…“ mit ≥ 3 Wörtern werden automatisch auch als „Satz bauen“ abgefragt. Platzhalter „…“ nur, wo die Lernende selbst etwas einsetzt.
- `note` für Grammatik-/Kulturhinweise, kurz halten.
- **Satzbausteine:** `slot` muss genau einmal in `de` vorkommen. Pro Rahmen (`de` ohne den Slot) mindestens 3 Varianten in derselben Lektion, mit verschiedenen Füllungen und verschiedenen Übersetzungen (prüft `check-content`). Am besten Varianten wählen, die eine Form zeigen, z. B. einen/ein/eine oder meinen/meine/mein. Der Grammatikhinweis steht als `note` am ersten Eintrag der Gruppe.
- Jede Lektion braucht ein `canDo` („Ich kann …“), ID `cando-<lektionsId>`, und eine `mission`, ID `mission-<lektionsId>`.
- **Kontrastive Hinweise** für Ukrainisch sprechende Lernende stehen dort, wo das Phänomen zuerst vorkommt: Wortstellung in Fragen (`m1l2-wieheissen`), Verb an zweiter Stelle (`m1l3-wenig`), Artikel/Genus mit Farberklärung (`m2l2-kopf`). Weitere Stellen: Nebensatz (Verb am Ende), Vokallänge.

## Offene Punkte & Ideen
- Ukrainische Übersetzungen von Muttersprachlerin gegenlesen lassen (alle Module).
- Weitere Module: Uhrzeit & Termine (Wochentage, Datum), Bank & Post, Buchstabieren.
- Wochentage fehlen noch (passt zu „Unterwegs“ oder einem Modul „Uhrzeit & Termine“).
- m11 nennt bewusst keine Ticketpreise (Deutschlandticket-Preis ändert sich jährlich). Info-Text „Stand: Dezember 2026“, bei der nächsten `asOf`-Prüfung mitprüfen.
- Modul 3 (Behörden) und Modul 8 überschneiden sich leicht (Jobcenter, Ausländerbehörde als Wörter in m3l1). Bewusst: m3 = Grundwortschatz, m8 = konkrete Gespräche.
- Weitere Satzbausteine in anderen Modulen, z. B. „Ich hätte gern …“ (Einkaufen), „Mein Kind hat …“ (Kinderarzt).
- Niveau pro Lektion statt pro Modul? Derzeit reicht die grobe Einordnung. m3 ist A1 mit einzelnen A2-Wörtern (Bescheid, Widerspruch).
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
- 2026-12-01: GER-Niveau `level` (A1/A2) für alle Module, geprüft und angezeigt (Rest von Recherche-Empfehlung 14).
- 2026-12-01: Satzbausteine mit Slot-Variation (`Item.slot`), neue Lektion m3l5 „Satzbausteine: Ich brauche …“ mit 3 Rahmen à 3 Varianten (Rest von Recherche-Empfehlung 10). Wer m3 schon abgeschlossen hat, bekommt m3l5 als nächste Lektion vorgeschlagen.
- 2026-12-01: Modul 11 „Unterwegs“ (ÖPNV, Deutschlandticket ohne Preise, nach dem Weg fragen, Uhrzeit), 44 Einträge, 2 Dialoge, Satzbausteine mit/zum/zur und Uhrzeit (Recherche-Empfehlung 10, Runde 3).
- 2026-12-03: App-Check aus Sicht der Testnutzerin: Modul-Info vor der ersten Lektion eines Moduls, Pluralformen bei Wort- und Lektionszahlen.
- 2026-12-03: „Unterwegs“ (m11, A1) in der Anzeige nach „Wohnen“ gezogen (Nummer 6; IDs unverändert). Damit ist die Liste A1 vor A2 und folgt dem Bedarf der ersten Wochen. Die Weiterlernen-Karte folgt dieser Reihenfolge.
