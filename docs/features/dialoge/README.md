# Dialoge (Rollenspiele)
**Stand:** 2026-12-01 · **Status:** live

## Zweck
Gelernte Sätze in einer echten Gesprächssituation anwenden (Bürgeramt, Arzt anrufen, Kasse …). Die Lernende spielt eine Rolle und wählt passende Antworten.

## Wie es funktioniert
- `Lesson.dialog = { scene: Tr, partner: string, lines: DialogLine[] }`
- `who: "a"` = Gegenüber: erscheint automatisch und wird vorgelesen (ca. 1,4 s Pause pro Zeile).
- `who: "b"` = Lernende: Sie sieht die Bedeutung in ihrer Sprache und wählt zwischen der richtigen deutschen Zeile und den `wrong`-Alternativen. Falsche Wahl wird rot markiert, sie darf erneut wählen.
- Dialoge gehen nicht in die Bewertung/Wiederholung ein.
- Der Hinweis bittet, die eigenen Zeilen laut auszusprechen (Sprechen üben ohne Spracherkennung).
- **Mit einer echten Person spielen:** Die Mini-Mission der Dialog-Lektion schlägt das vor. Das Skript mit Rollen steht im Spickzettel des Moduls (Modulansicht → „Spickzettel teilen“).

## Vorhandene Dialoge
m1l2 Sprachkurs-Vorstellung · m2l4 Arzttermin am Telefon · m3l2 Anmeldung im Bürgeramt · m4l2 Supermarktkasse · m5l2 Hausmeister wegen Heizung · m6l1 Kita-Platz am Telefon · m6l3 Kind in der Schule krankmelden · m7l2 bei der Kinderärztin · m8l2 Ausländerbehörde (Verlängerung) · m9l2 beim Chef krankmelden · m10l2 Hoffest planen (DTZ-Format „gemeinsam etwas planen“)

## Regeln für neue Dialoge
- 4–8 Zeilen, abwechselnd, natürlich gesprochenes Deutsch.
- `wrong`-Alternativen: grammatisch plausibel, inhaltlich klar falsch, möglichst nur aus bekannten Wörtern. 2 Stück.
- Gegenüber realistisch benennen (`Mitarbeiterin`, `Praxis`, `Kassierer` …).
- Die Inhaltsprüfung verlangt `wrong` bei allen `b`-Zeilen.

## Dateien
`src/screens/DialogExercise.tsx`, Inhalte in `src/content/m*.json`

## Offene Punkte & Ideen
- Offene Antworten (Sätze selbst bauen) statt Auswahl.
- Verzweigte Dialoge (verschiedene Wege).
- Dialoge auch einzeln wiederholbar machen (eigener Bereich „Rollenspiele“).
- Echte Audioaufnahmen mit zwei Stimmen.

## Verlauf
- 2026-11-30: Fünf Dialoge.
- 2026-12-01: Drei weitere Dialoge (Ausländerbehörde, Arbeit, Nachbarin). m10l2 übt das DTZ-Format „gemeinsam etwas planen“: Vorschlag, Zeit aushandeln, Aufgaben verteilen.
- 2026-12-01: Drei neue Dialoge (Kita, Schule, Kinderärztin).
- 2026-12-01: Dialoge im Spickzettel als Skript mit Rollen, Mission „mit einer echten Person spielen“ (Recherche-Empfehlung 13).
