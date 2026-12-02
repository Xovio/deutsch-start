# Design & Theme
**Stand:** 2026-12-03 · **Status:** live

## Zweck
Ruhiges, freundliches, gut lesbares Design. Grün als Markenfarbe (Lieblingsfarbe der ersten Testnutzerin). Heller und dunkler Modus.

## Palette (CSS-Variablen in `src/styles.css`)
| Variable | Hell | Dunkel | Einsatz |
|---|---|---|---|
| `--primary` | `#1e7a46` | `#6fcf97` | Buttons, Fortschritt, Akzente |
| `--bg` | `#f3f7f2` | `#111814` | Hintergrund (nie reines Weiß/Schwarz) |
| `--surface` | `#ffffff` | `#19221d` | Karten |
| `--text` | `#17231b` | `#e6eee8` | Text |
| `--bad` | `#b42318` | `#f19a8f` | Fehler, Sofort-Hilfe |
| `--accent` | `#e8a317` | `#e9b949` | Badges („Neu“, Zähler) |

Ziel: Kontrast ≥ 4,5 : 1 (WCAG AA) für Text. **Geprüft 2026-11-30:** alle Text-/Hintergrund-Paare in beiden Modi ≥ 4,6 : 1 (knappstes: `--primary` auf `--primary-soft` hell = 4,60).

## Design-System (seit 2026-12-03)
Ziel: wie eine strukturierte App wirken, nicht wie ein Test voller bunter Kacheln. Regeln stehen auch oben in `src/styles.css`.

- **Schrift:** nur `--fs-xs` (0,75 rem, Tags/Tab-Beschriftung), `--fs-sm`, `--fs-base` (17 px), `--fs-md`, `--fs-lg`, `--fs-xl`. Keine anderen Größen.
- **Abstände:** Vielfache von 4 px. **Radien:** `--radius` (16 px, Karten/Zeilen), `--radius-sm` (12 px, Buttons/Optionen/Eingaben), Pillen 999 px.
- **Buttons:** `.btn` (Umriss), `.btn.primary` (gefüllt), `.btn.large` (56 px, Hauptaktion), Textlink `.link-hint`. Mindestens 48 px hoch, kein 3D-Rand.
- **Eine Listenzeile** für alles, was zu einem anderen Bildschirm führt: `NavRow` in `src/components.tsx` (Icon-Kachel, Titel, Untertitel, optional Zähler, Pfeil). Module/Lektionen nutzen dieselben Stile.
- **Farben:** Grün = Aktion/Fortschritt, neutral = alles andere, Rot nur für Fehler und Notrufnummern, Amber nur für den Fokusrahmen. Zähler sind grün statt orange.
- **Icons statt Emojis:** `src/icons.tsx` (Lucide-Linien-Icons, ISC-Lizenz, als SVG-Markup kopiert, keine Abhängigkeit). Komponente `<Icon name="…" />`, Farbe = Textfarbe. Das `icon`-Feld in den Inhalts-JSONs enthält einen dieser Namen; `check-content` prüft das. Neues Icon: inneres Markup aus `lucide-static/icons/<name>.svg` unter gleichem Namen in `ICONS` eintragen. Icons immer zusammen mit Text (Recherche: Icons allein werden kulturell unterschiedlich gelesen). ✓/✗ bleiben als Zeichen (Farbschwäche).

## Navigation
Untere Tab-Leiste (`TabBar` in `src/components.tsx`) auf den vier Hauptseiten, Unterseiten haben stattdessen einen Zurück-Pfeil:

| Tab | Route | Inhalt |
|---|---|---|
| Lernen | `#/` | Weiterlernen-Karte, ggf. fällige Wiederholung, Fortschritt, Plan, Kursmodule |
| Üben | `#/ueben` | Wiederholung, Artikel, Briefe, E-Mail; Prüfungen: LiD-Test, DTZ (`src/screens/Practice.tsx`) |
| Hilfe | `#/help` | Sofort-Hilfe – in einer Notlage immer mit einem Tipp erreichbar |
| Wissen | `#/wissen` | Wissensdatenbank |

Fällige Wiederholungen erscheinen als Zahl am Üben-Tab. Zurück aus Artikeln, Briefen, E-Mail, LiD und DTZ führt nach `#/ueben`.

## Theme-Umschaltung
- Einstellung `theme`: `system` (Standard) | `light` | `dark`, gespeichert in `AppState`.
- `src/theme.ts` (`useTheme`) setzt `<html data-theme>` und `meta[theme-color]`, folgt bei `system` dem Betriebssystem.
- Inline-Skript in `index.html` setzt das Theme vor dem ersten Rendern (kein Aufblitzen).

## Angewandte UX-Prinzipien
- **Ein klarer nächster Schritt:** „Weiterlernen“-Karte oben auf der Startseite (lineare Navigation hilft Menschen mit wenig App-Erfahrung).
- **Symbole + Audio statt nur Text**, einheitliche Linien-Icons (siehe Design-System).
- **Nicht nur Farbe:** ✓/✗ zusätzlich zu Grün/Rot (Farbschwäche).
- **Dark Mode:** kein reines Schwarz, entsättigtes Grün, große gesättigte Flächen vermeiden.
- Touch-Ziele ≥ 44 px, Basis-Schrift 17 px, `prefers-reduced-motion` respektiert.
- Sprachauswahl ohne Flaggen, nur Eigenbezeichnung („Українська“, „English“). Flaggen stehen für Staaten, nicht Sprachen, und Windows zeigt nur Buchstaben.
- **Artikelfarben:** `der` blau, `die` rot, `das` grün (`De`-Komponente, CSS `--art-*`). Nicht in Antwortoptionen, dort würden sie mit Richtig/Falsch-Farben konkurrieren. Ausnahme: die drei Knöpfe im [Artikeltraining](../artikel/README.md), dort ist die Farbe selbst die Merkhilfe (✓/✗ bleiben zusätzlich).
- Deutscher Text ist mit `lang="de"` ausgezeichnet (WCAG 3.1.2, Screenreader).
- **Vertrauen sichtbar:** 🔒-Hinweis „Kein Konto, nichts verlässt das Handy, keine Behörde“ in Onboarding und Einstellungen. Stand-Datum oben in jedem Wissensartikel.
- **Trauma-sensibel:** keine Kriegs-, Sirenen-, Uniform- oder Fluchtmotive. Fehler- und Rückkehr-Texte freundlich, ohne Schuld.

## Dateien
`src/styles.css`, `src/icons.tsx`, `src/components.tsx` (`Header`, `TabBar`, `NavRow`, `Chevron`), `src/screens/Practice.tsx`, `src/theme.ts`, `index.html`, `public/icon.svg`

## Offene Punkte & Ideen
- Recherche-Ergebnisse aus [research](../../research/README.md) einarbeiten.
- Kontraste bei Farbänderungen erneut messen (Rechenweg: relative Luminanz nach WCAG).
- Ukrainische Tab-Namen („Навчання“, „Вправи“, „Допомога“, „Довідник“) gegenlesen lassen.
- Eventuell eigene Illustrationen für Modul-Einstiege (einheitlicher Stil, offline).
- PNG-Icons zusätzlich zum SVG (ältere Android-Versionen, iOS-Homescreen).
- RTL-Layout vorbereiten (für Arabisch/Farsi).

## Verlauf
- 2026-12-03: Design-System: Tokens für Schrift/Abstände/Radien, einheitliche Buttons und Listenzeilen, Lucide-Icons statt Emojis (auch in den Inhalten), untere Tab-Navigation (Lernen/Üben/Hilfe/Wissen), Startseite auf Weiterlernen + Kurs reduziert.
- 2026-12-02: CSS auf logische Eigenschaften umgestellt (RTL-fähig), deutscher Text immer LTR, Pfeile mit Klasse `flip` (siehe [Mehrsprachigkeit](../mehrsprachigkeit/README.md)). Neue Stile bitte nur mit `inline-start/end` und `text-align: start/end`, nie `left/right`.
- 2026-12-01: Kopfzeilen-Titel bis zu zwei Zeilen statt abgeschnitten (lange Modulnamen wie „Jobcenter & Ausländerbehörde“ ab 320 px).
- 2026-11-30: Grünes Theme, Hell/Dunkel.
- 2026-11-30: Artikelfarben, `lang="de"`, Flaggen entfernt, Vertrauens-Hinweis, Kontraste geprüft (Recherche-Empfehlungen 3, 4, 7).
