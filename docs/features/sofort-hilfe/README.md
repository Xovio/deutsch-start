# Sofort-Hilfe
**Stand:** 2026-12-03 · **Status:** live

## Zweck
Hilfe ohne Lernen: In einer Notsituation oder beim Amt sofort den richtigen Satz zeigen oder vorlesen lassen.

## Wie es funktioniert
- Notrufnummern (112, 110, 116 117) als `tel:`-Links.
- Satzgruppen: Verständigung, Notfall, Arzt, Amt, Kind krank. Tippen auf einen Satz → **Vollbild** (großer Text zum Hinhalten) + Vorlesen.
- Eigener Tab **Hilfe** in der unteren Navigation (`#/help`) – von jeder Hauptseite mit einem Tipp erreichbar. Notrufnummern bleiben rot.

## Dateien
`src/content/help.json`, `src/screens/Help.tsx`

## Erweitern
Neue Gruppe/Sätze in `help.json`. IDs eindeutig (`h<Nummer>` bzw. `h-<gruppe>`), alle Sprachen.

## Offene Punkte & Ideen
- Eigene Sätze speichern (z. B. eigene Adresse, Allergien, Medikamente) – nur lokal.
- Gruppen: Unterwegs/ÖPNV, Polizei.
- Rückwärts-Übersetzung: Satz auf Ukrainisch für die deutsche Gegenseite zeigen? (z. B. „Bitte sprechen Sie langsam“ für Behördenmitarbeitende)
- Telefonnummern regelmäßig prüfen (Stand-Datum).

## Verlauf
- 2026-12-01: Gruppe „Kind krank“ (h40–h45) zu den neuen Modulen Kita & Schule und Kinderarzt (Recherche-Empfehlung 10).
- 2026-11-30: Notfall-Symbol 🚨 durch 🆘 ersetzt (Sirenen-Motiv vermeiden, trauma-sensibel).
