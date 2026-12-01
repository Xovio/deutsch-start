# Fortschritt: „Ich kann …“ & Tage mit Deutsch
**Stand:** 2026-12-01 · **Status:** live (ab dem nächsten Push)

## Zweck
Fortschritt sichtbar machen, ohne Belohnungswährung und ohne Druck. Grundlage: [Recherche](../../research/2026-11-recherche-bericht.md), Empfehlung 8. Erwartbare Belohnungen (Punkte, XP) senken die intrinsische Motivation. Verlierbare Streaks erzeugen Verlustangst. Can-do-Beschreibungen empfiehlt der Europarat für erwachsene Migrant:innen.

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
- **Tage mit Deutsch:** `daysWithGerman` zählt verschiedene Tage, an denen eine Lektion, eine Wiederholung oder ein Artikeltraining abgeschlossen wurde. `markActive()` in `src/storage.ts` erhöht nur, wenn `lastActiveDay` nicht heute ist. Der Zähler **wird nie zurückgesetzt**, eine Pause kostet nichts.
- **Startseite:** schmale Leiste „🌱 Tage mit Deutsch: N · ✓ Was ich schon kann: M ›“. Sie erscheint erst nach der ersten Aktivität, damit der Start ruhig bleibt.
- Speicher: Format v2, Migration siehe [Speicher & Einstellungen](../speicher-einstellungen/README.md).

## Dateien
`src/content/types.ts` (`CanDo`), `src/content/index.ts` (`canDos`), `src/content/m*.json`, `src/screens/CanDoList.tsx`, `src/screens/Session.tsx` (Abschluss), `src/screens/ModuleView.tsx`, `src/screens/Home.tsx`, `src/storage.ts` (`markActive`), `scripts/check-content.mjs`

## Erweitern
- Jede neue Lektion braucht ein `canDo`, sonst schlägt `npm run build` fehl. Die Inhaltsprüfung verlangt:
  - ID `cando-<lektionsId>`, eindeutig. **Nie umbenennen**, daran hängt „im echten Leben benutzt“.
  - Deutsch beginnt mit „Ich kann “.
  - `tr` in allen Sprachen.
- Formulierung: eine konkrete Alltagshandlung („einen Arzttermin vereinbaren“), nicht der Stoff („Körperteile mit Artikel“ nur, wo es nichts Handlungsnäheres gibt). Kurz, ohne Fachbegriffe.

## Offene Punkte & Ideen
- Ukrainische Can-do-Sätze gegenlesen lassen (siehe [Mehrsprachigkeit](../mehrsprachigkeit/README.md)).
- Paket 3: „Zeig, was du kannst“-Liste per `navigator.share` teilen, Mini-Missionen fürs echte Leben (Empfehlung 13).
- Can-dos nach GER-Niveau (A1/A2) gruppieren, sobald Module gekennzeichnet sind.
- Mit der Testnutzerin prüfen, ob „Im echten Leben benutzt“ verstanden und genutzt wird.

## Verlauf
- 2026-12-01: 19 Can-do-Sätze (eine pro Lektion), Tage-mit-Deutsch-Zähler, Bildschirm „Was ich schon kann“, Speicherformat v2 (Recherche-Empfehlung 8).
