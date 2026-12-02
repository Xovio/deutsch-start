# Fortschritt: „Ich kann …“, Mini-Missionen, Tage mit Deutsch
**Stand:** 2026-12-03 · **Status:** live

## Zweck
Fortschritt sichtbar machen, ohne Belohnungswährung und ohne Druck. Grundlage: [Recherche](../../research/2026-11-recherche-bericht.md), Empfehlungen 8 und 13. Erwartbare Belohnungen (Punkte, XP) senken die intrinsische Motivation. Verlierbare Streaks erzeugen Verlustangst. Can-do-Beschreibungen empfiehlt der Europarat für erwachsene Migrant:innen.

**Bewusst nicht:** XP, Level, Ranglisten, Streaks, „Du hast X Tage verpasst“, Vergleiche mit anderen.

## Wie es funktioniert
- **„Ich kann …“-Meilenstein pro Lektion:** `Lesson.canDo = { id, de, tr }` in `src/content/m*.json`. Der Satz steht auf Deutsch (zum Anhören) und in der Erklärsprache.
  - Gilt als erreicht, sobald die Lektion abgeschlossen ist (`completedLessons`). Er wird nicht extra gespeichert.
  - Bei Lektionen mit Dialog beschreibt der Satz die Dialog-Situation (z. B. Arzttermin am Telefon).
- **Wo er erscheint:**
  - Modulansicht: unter jeder Lektion als Ziel (🎯) bzw. erreicht (✓).
  - Abschluss-Bildschirm der Lektion: „Jetzt können Sie: …“ mit Anhören-Button.
  - Bildschirm **„Was ich schon kann“** (`#/koennen`, `src/screens/CanDoList.tsx`): erreichte Meilensteine, die nächsten drei als „Als Nächstes“ (antippen = Lektion starten).
- **„Im echten Leben benutzt“:** freiwilliger Schalter pro erreichtem Meilenstein. Er speichert die `canDo.id` in `usedInLife` und wird nirgends bewertet oder gezählt.
- **Mini-Mission pro Lektion:** `Lesson.mission = { id, de, tr }`. Ein kleiner Vorschlag, das Gelernte draußen zu benutzen, mit einem deutschen Satz zum Anhören (`de`). Bei Dialog-Lektionen: das Rollenspiel mit einer echten Person spielen (Rollen im Spickzettel).
  - Erscheint am Lektionsende (`MissionBox`, mit Hinweis „ohne Eile, ohne Bewertung“) und in „Was ich schon kann“ unter jedem erreichten Satz, solange er nicht als „im echten Leben benutzt“ markiert ist.
  - **Kein eigener Zähler:** Der Haken für die Mission ist der vorhandene Schalter „Im echten Leben benutzt“ (`usedInLife`). Kein neues Speicherfeld.
- **Teilen** (`src/share.ts`, `src/components/ShareButton.tsx`, `shareText()` in `src/env.ts`):
  - „Was ich schon kann“ → **Liste teilen**: erreichte Sätze auf Deutsch plus Erklärsprache und App-Link. Gedacht für Lehrkraft, Tandem, Familie.
  - Modulansicht → **Spickzettel teilen**: alle Sätze des Moduls mit Übersetzung und jeder Dialog als Skript mit Rollen (Gegenüber / „Ви“). Gedacht zum Mitnehmen zu Terminen oder zum Rollenspiel mit einer echten Person.
  - Ablauf: `navigator.share` (Teilen-Menü des Handys) → sonst in die Zwischenablage kopieren → sonst Text in einem Feld zum Markieren anzeigen. Nichts geht über einen eigenen Server.
- **Tage mit Deutsch:** `daysWithGerman` zählt verschiedene Tage, an denen eine Lektion, eine Wiederholung oder ein Artikeltraining abgeschlossen wurde. `markActive()` in `src/storage.ts` erhöht nur, wenn `lastActiveDay` nicht heute ist. Der Zähler **wird nie zurückgesetzt**, eine Pause kostet nichts.
- **Startseite:** Zeile mit Pflanzen-Icon „Tage mit Deutsch: N / Was ich schon kann: M“. Sie erscheint erst nach der ersten Aktivität, damit der Start ruhig bleibt.
- Speicher: Format v2, Migration siehe [Speicher & Einstellungen](../speicher-einstellungen/README.md).

## Dateien
`src/content/types.ts` (`CanDo`, `Mission`), `src/components/MissionBox.tsx`, `src/components/ShareButton.tsx`, `src/share.ts`, `src/content/index.ts` (`canDos`), `src/content/m*.json`, `src/screens/CanDoList.tsx`, `src/screens/Session.tsx` (Abschluss), `src/screens/ModuleView.tsx`, `src/screens/Home.tsx`, `src/storage.ts` (`markActive`), `scripts/check-content.mjs`

## Erweitern
- Jede neue Lektion braucht ein `canDo`, sonst schlägt `npm run build` fehl. Die Inhaltsprüfung verlangt:
  - ID `cando-<lektionsId>`, eindeutig. **Nie umbenennen**, daran hängt „im echten Leben benutzt“.
  - Deutsch beginnt mit „Ich kann “.
  - `tr` in allen Sprachen.
- Jede Lektion braucht eine `mission`. Die Inhaltsprüfung verlangt die ID `mission-<lektionsId>`, einen deutschen Satz `de` und `tr` in allen Sprachen.
- Missionen: klein, konkret, in einer Woche machbar, ohne Druck („Probieren Sie …“, nie „Sie müssen …“). Trauma-sensibel: keine Notfall-Übungen mit echten Notrufen, eher vorbereiten (Nummer speichern, Adresse laut sagen).
- Formulierung: eine konkrete Alltagshandlung („einen Arzttermin vereinbaren“), nicht der Stoff („Körperteile mit Artikel“ nur, wo es nichts Handlungsnäheres gibt). Kurz, ohne Fachbegriffe.

## Offene Punkte & Ideen
- Ukrainische Can-do-Sätze gegenlesen lassen (siehe [Mehrsprachigkeit](../mehrsprachigkeit/README.md)).
- Can-dos nach GER-Niveau (A1/A2) gruppieren, sobald Module gekennzeichnet sind.
- Mit der Testnutzerin prüfen, ob „Im echten Leben benutzt“ und die Missionen verstanden und genutzt werden.
- Spickzettel auf echten Handys teilen: Wie sieht der Text in Telegram/Viber aus? Ist er zu lang?
- Spickzettel ausdrucken (Druckansicht)?

## Verlauf
- 2026-12-01: 19 Mini-Missionen, Liste teilen, Spickzettel pro Modul (Recherche-Empfehlung 13).
- 2026-12-01: 19 Can-do-Sätze (eine pro Lektion), Tage-mit-Deutsch-Zähler, Bildschirm „Was ich schon kann“, Speicherformat v2 (Recherche-Empfehlung 8).
