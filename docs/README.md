# Dokumentation – Deutsch Start

Hier liegt das Wissen zu jedem Feature: was es tut, wo der Code liegt, wie man es erweitert und was noch offen ist. **Wer an einem Feature arbeitet, liest zuerst dessen Doku und aktualisiert sie am Ende** (Abschnitte „Stand“ und „Offene Punkte“).

## Features
| Feature | Doku | Kurz |
|---|---|---|
| Kurs (Module & Lektionen) | [features/kurs](features/kurs/README.md) | Inhalte als JSON, Modulübersicht, neue Module anlegen |
| Übungen | [features/uebungen](features/uebungen/README.md) | Übungsarten, Ablauf einer Lektion, neue Übungsarten |
| Artikeltraining | [features/artikel](features/artikel/README.md) | der/die/das üben, Eselsbrücken, eigene Wiederholungskarten |
| Fortschritt | [features/fortschritt](features/fortschritt/README.md) | „Ich kann …“-Meilensteine, Mini-Missionen, Teilen, Tage mit Deutsch (ohne Punkte) |
| Wenn-dann-Plan | [features/plan](features/plan/README.md) | „Wann passt Deutsch in deinen Tag?“, .ics-Erinnerung ohne Server |
| Brief verstehen & E-Mail schreiben | [features/briefe-schreiben](features/briefe-schreiben/README.md) | Musterbriefe Schritt für Schritt, DTZ-nahe E-Mails |
| Dialoge | [features/dialoge](features/dialoge/README.md) | Rollenspiele am Lektionsende |
| Wiederholung (Spaced Repetition) | [features/wiederholung](features/wiederholung/README.md) | Leitner-System, Fälligkeit, „gelernt“ |
| Sofort-Hilfe | [features/sofort-hilfe](features/sofort-hilfe/README.md) | Notrufnummern, Vollbild-Sätze |
| Wissensdatenbank | [features/wissensdatenbank](features/wissensdatenbank/README.md) | „Deutschland verstehen“-Artikel |
| Design & Theme | [features/design](features/design/README.md) | Grüne Palette, Hell/Dunkel, UX-Prinzipien |
| Speicher & Einstellungen | [features/speicher-einstellungen](features/speicher-einstellungen/README.md) | localStorage-Format, Migration, Export/Import |
| Sprachausgabe | [features/sprachausgabe](features/sprachausgabe/README.md) | Web Speech API, Fallbacks |
| Mehrsprachigkeit | [features/mehrsprachigkeit](features/mehrsprachigkeit/README.md) | UI-Texte, neue Erklärsprache hinzufügen |
| DTZ & B1 | [features/dtz](features/dtz/README.md) | Prüfungsaufbau, Redemittel für die mündliche Prüfung, Links zu vhs-Lernportal und DW |
| Test „Leben in Deutschland“ | [features/einbuergerungstest](features/einbuergerungstest/README.md) | amtlicher Fragenkatalog mit Übersetzung, Üben, Probetest, Länderwahl |
| Ko-Design & Rückmeldung | [features/ko-design](features/ko-design/README.md) | Rückmeldung ohne Server, ukrainische Texte exportieren, Prüftermine, Gesprächsleitfaden |
| PWA & Deployment | [features/pwa-deployment](features/pwa-deployment/README.md) | Offline, Installation, GitHub Pages |

## Recherche
[research/](research/README.md): Grundlagenrecherche zu Design, Lernmethoden, Motivation/Gamification und Integration. Entscheidungen im Code sollen sich darauf beziehen.

## Weitere Dokumente
- [../CLAUDE.md](../CLAUDE.md): Ziele, Regeln, Einstieg für neue Chats
- [../KONZEPT.md](../KONZEPT.md): Ursprungskonzept und Roadmap

## Vorlage für eine neue Feature-Doku
```markdown
# <Feature>
**Stand:** JJJJ-MM-TT · **Status:** geplant | in Arbeit | live

## Zweck
## Wie es funktioniert
## Dateien
## Erweitern
## Offene Punkte & Ideen
## Verlauf
```
