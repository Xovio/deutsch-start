# Deutsch-Lern-App für Neuankommende – Konzept

## Ziel
Kostenlose, werbefreie App, die Menschen, die neu nach Deutschland kommen, **zuerst das Deutsch beibringt, das sie im Alltag sofort brauchen**: Behörden, Arzt, Einkaufen, Wohnung, Jobcenter. Grammatik kommt nur, soweit sie für diese Situationen nötig ist.

Erste Zielgruppe: Geflüchtete aus der Ukraine. Englisch als Brückensprache für alle anderen.

## Festgelegte Entscheidungen
| Thema | Entscheidung |
|---|---|
| Plattform | Zuerst Web-App/PWA (Handy + PC, offline, auf den Homescreen legbar), später ggf. als Store-App verpacken |
| Oberflächen-/Erklärsprachen | Ukrainisch, Englisch (weitere Sprachen später, Struktur von Anfang an dafür ausgelegt) |
| Daten | Nur lokal am Gerät, kein Account, kein Server; Export/Import des Fortschritts als Datei |
| Inhalte | Fester, kuratierter Kurs als Datendateien; Aussprache über die Sprachausgabe des Geräts |

## Didaktischer Ansatz
- **Situationen statt Grammatikkapitel:** Jede Einheit ist ein echtes Alltagsszenario („Termin beim Arzt machen“).
- **Fertige Sätze zuerst:** Nützliche Sätze werden als Ganzes gelernt, bevor erklärt wird, wie sie aufgebaut sind.
- **Wiederholung mit Abständen (Spaced Repetition):** Vokabeln und Sätze kommen genau dann wieder, wenn man sie fast vergessen hat.
- **Kurze Einheiten:** 5–10 Minuten, ohne Druck: keine Leben, keine Strafen, keine Werbung.
- **Hören und Sprechen:** Jeder Satz kann vorgelesen werden, langsam und normal.
- **Notfall-Sätze:** Schnell erreichbarer „Sofort-Hilfe“-Bereich (z. B. „Ich verstehe nicht. Bitte langsam.“), auch ohne Lernen nutzbar.

## Übungstypen (MVP)
1. Karteikarte (Deutsch ↔ Muttersprache, mit Audio)
2. Multiple Choice („Was bedeutet …?“)
3. Satz aus Wortbausteinen zusammensetzen
4. Hören & auswählen
5. Lückentext
6. Mini-Dialog (Rollenspiel mit vorgegebenen Antworten)

## Lehrplan – erste Module (grob A1)
1. **Erste Schritte:** Begrüßen, sich vorstellen, „Ich verstehe nicht“, Zahlen 0–100, Buchstabieren (Name!)
2. **Notfall & Gesundheit:** 112/110, Schmerzen beschreiben, Körperteile, Apotheke, Arzttermin
3. **Behörden:** Anmeldung (Bürgeramt), Ausländerbehörde, Jobcenter, Formulare verstehen, Termine, Dokumente
4. **Einkaufen & Geld:** Supermarkt, Preise, Pfand, Bezahlen, Öffnungszeiten (Sonntag!)
5. **Wohnen:** Wohnung suchen, Vermieter, Nebenkosten, Mülltrennung, Hausordnung
6. **Unterwegs:** ÖPNV, Ticket, Deutschlandticket, nach dem Weg fragen, Uhrzeit
7. **Arbeit & Schule:** Kinder in Kita/Schule anmelden, Bewerbung, Arbeitsamt
8. **Alltag & Kultur:** Höflichkeit (du/Sie), Pünktlichkeit, Termine, Small Talk

Zu jedem Modul optional ein kurzer **„Gut zu wissen“-Abschnitt** in der Muttersprache (z. B. was die Anmeldung ist und warum man sie braucht).

## Technik (Vorschlag)
- **React + TypeScript + Vite** als PWA (Service Worker für Offline-Betrieb)
- **Inhalte als JSON-Dateien** pro Modul/Lektion, Übersetzungen pro Sprache getrennt → neue Sprachen ohne Codeänderung
- **Speicherung:** IndexedDB/localStorage am Gerät
- **Audio:** Web Speech API (Sprachausgabe des Geräts, Deutsch); später optional echte Aufnahmen
- **Hosting:** kostenlos über GitHub Pages / Netlify
- Später: Verpackung als Android-/iOS-App mit Capacitor

## Roadmap
1. ✅ **MVP:** App-Gerüst, Sprachwahl (UK/EN), Modul 1 + 2 komplett, Karteikarten + Multiple Choice + Hören, Spaced Repetition, Sofort-Hilfe-Seite, offline-fähig
2. ✅ Satzbau und Mini-Dialoge, Module 3–5 (Behörden, Einkaufen & Geld, Wohnen). Offen: Lückentext
3. Feedback der Freundin einholen und Inhalte anpassen
4. 🟡 Restliche Module, Fortschritts-Export, weitere Sprachen. Stand 2026-12-01: Fortschritts-Export ✅, Module 6–10 (Kita & Schule, Kinderarzt, Jobcenter & Ausländerbehörde, Arbeit & Anerkennung, Nachbarn & Small Talk) und optionales Modul „Buchstaben & Laute“ ✅. Modul 11 „Unterwegs“ ✅, A1/A2-Kennzeichnung ✅, Satzbausteine mit Slot-Variation ✅. Offen: Buchstabieren, Wochentage/Datum, weitere Sprachen
4a. ✅ Recherche-Empfehlungen 1–13 umgesetzt (2026-11-30/12-01): Sprechen, faire Wiederholung, „Ich kann …“ + Tage mit Deutsch, Wenn-dann-Plan mit .ics, Mini-Missionen + Teilen, Brief verstehen, E-Mail schreiben (DTZ), Messenger-tauglich. Dazu 2026-12-01/02: Ko-Design (20) und Test „Leben in Deutschland“ mit amtlichem Fragenkatalog (15), DTZ & B1 mit Links zu vollständigen Kursen (16). Stand und Rest: [docs/research/README.md](docs/research/README.md)
5. ✅ **Wissensdatenbank (11 Artikel, wird erweitert) „Deutschland verstehen“:** kurze Artikel in der Muttersprache darüber, was in Deutschland anders läuft als in vielen anderen Ländern (Behördenpost per Brief statt staatlicher App, Fristen, Anmeldung, Krankenkasse/Hausarzt, Rundfunkbeitrag, Mülltrennung, Sonntagsruhe, Verträge und Kündigungsfristen …), verknüpft mit den passenden Vokabeln aus dem Kurs
6. Store-App via Capacitor
