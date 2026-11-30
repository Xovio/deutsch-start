# Design & Theme
**Stand:** 2026-11-30 · **Status:** live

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

Ziel: Kontrast ≥ 4,5 : 1 (WCAG AA) für Text.

## Theme-Umschaltung
- Einstellung `theme`: `system` (Standard) | `light` | `dark`, gespeichert in `AppState`.
- `src/theme.ts` (`useTheme`) setzt `<html data-theme>` und `meta[theme-color]`, folgt bei `system` dem Betriebssystem.
- Inline-Skript in `index.html` setzt das Theme vor dem ersten Rendern (kein Aufblitzen).

## Angewandte UX-Prinzipien
- **Ein klarer nächster Schritt:** „Weiterlernen“-Karte oben auf der Startseite (lineare Navigation hilft Menschen mit wenig App-Erfahrung).
- **Symbole + Audio statt nur Text**, Emoji-Icons für Module.
- **Nicht nur Farbe:** ✓/✗ zusätzlich zu Grün/Rot (Farbschwäche).
- **Dark Mode:** kein reines Schwarz, entsättigtes Grün, große gesättigte Flächen vermeiden.
- Touch-Ziele ≥ 44 px, Basis-Schrift 17 px, `prefers-reduced-motion` respektiert.
- Flaggen-Emojis vermeiden (Windows zeigt nur Buchstaben).

## Dateien
`src/styles.css`, `src/theme.ts`, `index.html`, `public/icon.svg`, `src/components.tsx`

## Offene Punkte & Ideen
- Recherche-Ergebnisse aus [research](../../research/README.md) einarbeiten.
- Kontraste systematisch messen (z. B. Lighthouse/axe).
- Eigene Illustrationen statt Emojis (einheitlicher Stil, offline).
- PNG-Icons zusätzlich zum SVG (ältere Android-Versionen, iOS-Homescreen).
- RTL-Layout vorbereiten (für Arabisch/Farsi).
