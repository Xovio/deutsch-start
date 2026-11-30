# Mehrsprachigkeit
**Stand:** 2026-11-30 · **Status:** live (uk, en)

## Zweck
Die App erklärt alles in der Sprache der Lernenden. Neue Erklärsprachen sollen ohne Umbau hinzukommen.

## Wie es funktioniert
- `Lang`-Typ und `LANGS` in `src/content/types.ts`. `Tr = Record<Lang, string>`: jeder Text in allen Sprachen.
- UI-Texte in `src/i18n.ts` (`t(lang, key)`), typgeprüft: fehlende Sprache = Compilerfehler.
- Inhalte (Module, Hilfe, Wissen) tragen `tr`-Objekte. `scripts/check-content.mjs` prüft, dass alle Sprachen vorhanden sind.
- `<html lang>` wird auf die gewählte Sprache gesetzt.

## Neue Sprache hinzufügen (z. B. Russisch `ru`)
1. `Lang` / `LANGS` in `types.ts` erweitern, `LANGS` in `scripts/check-content.mjs` ergänzen.
2. Alle Texte in `i18n.ts` übersetzen (der Compiler zeigt jede Lücke).
3. Alle `tr`/`note`/`title`/… in `src/content/*.json` ergänzen (die Inhaltsprüfung zeigt jede Lücke).
4. Sprache in `Onboarding.tsx` und `Settings.tsx` anbieten. `parseState` in `storage.ts` muss den neuen Code akzeptieren.
5. Bei RTL-Sprachen (Arabisch, Farsi): `dir="rtl"` setzen und Layout prüfen.

> Hinweis: Schritte 4 und 5 sind noch Code-Änderungen. Ziel laut CLAUDE.md: Sprachliste zentral ableiten, sodass nur noch Inhaltsdateien nötig sind.

## Offene Punkte & Ideen
- Sprachliste zentralisieren (Onboarding/Settings/parseState aus `LANGS` + Anzeigenamen ableiten).
- Ukrainisch gegenlesen lassen.
- Kandidaten: Russisch, Arabisch, Farsi/Dari, Türkisch.
