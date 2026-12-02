# Übungen
**Stand:** 2026-12-03 · **Status:** live

## Zweck
Wörter und Sätze aktiv üben: erst erkennen, dann selbst bilden. Fehler sind ohne Strafe, falsche Antworten kommen später in anderer Form noch einmal.

## Übungsarten
| `kind` | Was passiert | Wann |
|---|---|---|
| `intro` | Neues Wort zeigen und vorlesen, mit Übersetzung und Hinweis | Neue Lektion, in 3er-Gruppen |
| `mc-de` | Deutsch sehen/hören → Bedeutung wählen (4 Optionen) | Erste Abfrage jeder Gruppe |
| `mc-tr` | Übersetzung sehen → deutschen Ausdruck wählen | Gemischte Runde, Wiederholung |
| `listen` | Nur hören → deutschen Text wählen | Nur wenn eine deutsche Stimme vorhanden ist |
| `build` | Satz aus Wortbausteinen zusammentippen | Sätze ≥ 3 Wörter ohne „…“, doppelt gewichtet |
| `slot` | Satzbaustein mit Lücke: Bedeutung des ganzen Satzes sehen, Rahmen „Ich brauche ___.“ → passende Füllung wählen (Varianten desselben Rahmens) | Nur Einträge mit `slot` und ≥ 2 Geschwistern. In der Lektion bekommt jede Gruppe in der gemischten Runde mindestens eine Slot-Übung, sonst doppelt gewichtet |
| `speak` | Bedeutung sehen → **laut sagen** → aufdecken + anhören → selbst bewerten (Вийшло / Майже / Ще ні) | Gemischte Runde, Wiederholung ab Box 3. Ohne Spracherkennung, offline |
| `dialog` | Rollenspiel, siehe [Dialoge](../dialoge/README.md) | Immer am Ende der Lektion |

## Wie es funktioniert
- `src/exercises.ts` → `buildLessonQueue`: je 3 Einträge `intro` und dann `mc-de`, danach eine gemischte Runde über alle Einträge (zufällige Art außer `mc-de`), zum Schluss der Dialog.
- `buildReviewQueue`: jeder fällige Eintrag einmal. Ab Box 3 immer produktiv (`speak` oder `build`), sonst zufällige Art.
- Ablenker (`buildOptions`): andere Einträge aus dem Pool mit verschiedenem Deutsch **und** verschiedener Übersetzung. Hat ein Eintrag einen Minimalpaar-Partner (`pair`), ist dieser immer eine der Optionen; `randomKind` wählt für solche Einträge häufiger `listen`. Pool: in Lektionen die Lektion selbst, in der Wiederholung nur bereits gelernte Wörter.
- `src/screens/Session.tsx` steuert den Ablauf. Falsche Antwort → derselbe Eintrag wird in anderer Übungsart neu eingereiht, **vor** einem abschließenden Dialog. Bewertet wird nur der erste Versuch (`firstTry`: `grade` = right/almost/wrong + `productive`), das fließt in die [Wiederholung](../wiederholung/README.md).
- **Speichern beim Abschluss:** `onFinish` wird genau einmal aufgerufen, sobald der Abschluss-Bildschirm erscheint (Effekt mit `useRef`-Sperre, auch in StrictMode nur einmal). Der Knopf „Продовжити / Continue“ ruft nur `onClose` auf und navigiert. So geht nichts verloren, wenn jemand die Zurück-Taste nutzt oder die App schließt. Gleiches gilt für das Artikeltraining (`ArticleDrill`).
- Wiederholung: Die fälligen Karten werden beim Start festgehalten (`reviewIds` in `App.tsx`). Sonst würde der Abschluss-Bildschirm verschwinden, sobald das Speichern sie „nicht mehr fällig“ macht. `build` und `speak` gelten als *produktiv* (`isProductive`). Sprechen wird nach der Selbstbewertung ohne Rot/Grün-Banner direkt weitergeschaltet.
- Satzbausteine: `slotFrame` (de mit `___` statt Slot) bestimmt die Gruppe, `slotSiblings` sucht die Varianten über `findItem` in der eigenen Lektion. Deshalb funktioniert die Slot-Übung auch in der Wiederholung, wenn noch nicht alle Varianten gelernt sind. Antwortoptionen = Eintrag + bis zu 3 Varianten. Nach der Antwort wird die Lücke gefüllt und der ganze Satz vorgelesen. `slot` zählt nicht als produktiv (es ist Auswählen), die Varianten kommen aber auch als `build`/`speak` dran. Kann ein Eintrag nicht als Slot geübt werden, fällt `quiz` auf `mc-tr` zurück.
- Hören (`listen`): nur wenn eine deutsche Stimme da ist **oder** es zum Eintrag eine Audiodatei gibt (`hasRecording`, siehe [Sprachausgabe](../sprachausgabe/README.md)).
- Satzbau: `BuildExercise.tsx`, Satzzeichen am Ende bleiben fest, Vergleich wortgenau (Groß-/Kleinschreibung zählt).

## Dateien
`src/exercises.ts`, `src/screens/Session.tsx`, `src/screens/BuildExercise.tsx`, `src/screens/SpeakExercise.tsx`, `src/screens/DialogExercise.tsx`, `src/components.tsx` (ProgressBar, SpeakButton, `De` für deutschen Text mit Artikelfarben)

## Erweitern (neue Übungsart)
1. Variante zu `Exercise` in `exercises.ts` hinzufügen und in `quiz()` / `randomKind()` erzeugen.
2. Darstellung in `Session.tsx` (bei eigenem Zustand eine eigene Komponente mit `key={pos}`), Bewertung über `grade('right' | 'almost' | 'wrong')`, produktive Arten in `isProductive` eintragen.
3. UI-Texte in `src/i18n.ts` (uk + en).

## Offene Punkte & Ideen
- Lückentext (Wort im Satz ergänzen). Die Slot-Übung ist ein erster Schritt. Später: Füllung selbst tippen oder sprechen statt auswählen.
- Aussprache-Feedback per Spracherkennung, nur lokal und opt-in (Recherche: wirksam, aber Browser-Erkennung schickt meist Audio an Server).
- Tippen statt Auswählen für Fortgeschrittene.
- Lektionslänge prüfen: ca. 30–35 Schritte bei 11 Einträgen. Eventuell zu lang, Feedback abwarten.
- Lernende entscheiden lassen, Satzbau-Tiles per Drag & Drop zu verschieben.

## Verlauf
- 2026-11-30: intro/mc/listen (MVP), danach build + dialog. Bugfixes: veralteter Zustand bei schnellem Tippen, Wiederholungen hinter dem Dialog.
- 2026-11-30: `speak` (Sprechen mit Selbstbewertung) und dreistufige Bewertung, umgesetzt nach [Recherche](../../research/2026-11-recherche-bericht.md) Empfehlung 1.
- 2026-12-01: Minimalpaare (`Item.pair`) für das Modul „Buchstaben & Laute“ (Recherche-Empfehlung 12).
- 2026-12-01: Übungsart `slot` für Satzbausteine mit Slot-Variation (`Item.slot`, Recherche-Empfehlung 10).
- 2026-12-02: `listen` auch ohne Stimme, wenn es eine Audiodatei gibt (Recherche-Empfehlung 17).
- 2026-12-03: Fortschritt wird beim Erreichen des Abschluss-Bildschirms gespeichert, nicht erst beim Knopf (Fehler aus dem App-Check: Zurück-Taste/App schließen verlor Lektion bzw. Wiederholung). Knopf heißt jetzt „Продовжити / Continue“ statt „До огляду“.
- 2026-12-03: Abschluss zeigt „З першого разу: 5 із 11“ / „Right first time: 5 of 11“ statt „Правильних відповідей: 5 / 11“ (wirkt weniger wie eine Note). Gilt für Lektion, Wiederholung und Artikeltraining. Der LiD-Probetest behält „Правильних відповідей“, weil dort die Punktzahl zählt.
