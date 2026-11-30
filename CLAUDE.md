# Deutsch Start – Projektregeln

Kostenlose Lern-App, die Menschen, die neu nach Deutschland kommen, **zuerst das Deutsch für den Alltag** beibringt (Behörden, Arzt, Einkaufen, Wohnen) und ihnen hilft, sich im deutschen System zurechtzufinden. Erste Testnutzerin: eine aus der Ukraine geflüchtete Freundin. Ausführliches Konzept: [KONZEPT.md](KONZEPT.md).

## Ziele & Fokus
1. **Alltagstauglichkeit vor Vollständigkeit.** Jede Lektion muss eine echte Situation abdecken, die Neuankommende in den ersten Wochen erleben. Grammatik nur, soweit sie dafür nötig ist.
2. **Kostenlos, werbefrei, ohne Account.** Keine Paywalls, kein Tracking, keine Analytics, keine Drittanbieter-Skripte.
3. **Offline-fähig und auf schwachen Handys nutzbar.** Kleine Bundles, keine schweren Abhängigkeiten, nichts, was zwingend Internet braucht.
4. **Kein Druck.** Keine Leben, Strafen, Streak-Verlustangst oder Dark Patterns. Fehler sind Lerngelegenheiten.
5. **Mehrsprachig von Grund auf.** Erklärsprachen: Ukrainisch (`uk`) und Englisch (`en`). Neue Sprachen dürfen nur Inhaltsdateien erfordern, keine Codeänderungen.

## Regeln für die Programmierung
- **Stack:** React + TypeScript (strict) + Vite, PWA über `vite-plugin-pwa`. Keine neuen Abhängigkeiten ohne guten Grund. Kleine, eigene Lösungen sind bevorzugt.
- **Inhalte sind Daten, kein Code.** Lektionen, Vokabeln, Sofort-Hilfe-Sätze und Wissensartikel liegen als JSON unter `src/content/`. UI-Texte liegen in `src/i18n.ts`. Kein Nutzer-sichtbarer Text hart im Komponenten-Code.
- **Jeder Inhaltseintrag hat eine stabile `id`.** Der Lernfortschritt hängt an diesen IDs. Bestehende IDs nie umbenennen oder wiederverwenden.
- **Jeder Text braucht alle Sprachen** (`uk`, `en`). Fehlende Übersetzungen sind ein Fehler, kein Platzhalter.
- **Daten bleiben am Gerät** (localStorage). Nichts wird an einen Server geschickt. Speicherformat versionieren (`version`-Feld) und bei Änderungen migrieren, nie stillschweigend Fortschritt löschen.
- **Aussprache** über die Web Speech API (`de-DE`). Die App muss auch ohne verfügbare Stimme funktionieren.
- **Barrierearm & mobil zuerst:** große Touch-Flächen (≥ 44 px), gut lesbare Schrift, ausreichender Kontrast, funktioniert ab 320 px Breite.
- Vor dem Abschluss einer Änderung: `npm run build` muss fehlerfrei durchlaufen.

## Inhaltliche Regeln
- Deutsch so, wie es im Alltag gesprochen wird: höflich mit **„Sie“** gegenüber Behörden, Ärzten und Fremden. „du“ nur, wo es üblich ist, und das dann erklären.
- Bei Nomen immer den Artikel mitlernen (`der/die/das`).
- Ukrainische Übersetzungen sollen von Muttersprachlern gegengelesen werden. Unsichere Stellen im Commit oder in einer Notiz markieren.
- Behörden- und Rechtsinfos sind **Orientierung, keine Rechtsberatung**. Bei Infos, die sich ändern können (Telefonnummern, Fristen, Ticketpreise), Stand-Datum angeben und auf offizielle Stellen verweisen.

## Struktur
- `src/content/` – Kursmodule (`m*.json`), Sofort-Hilfe (`help.json`), Typen (`types.ts`)
- `src/screens/` – Bildschirme (Start, Modul, Lektion/Wiederholung, Sofort-Hilfe, Einstellungen)
- `src/i18n.ts` – UI-Texte; `src/storage.ts` – lokaler Speicher; `src/srs.ts` – Wiederholung in Abständen; `src/speech.ts` – Sprachausgabe

## Ideen für später
- **Wissensdatenbank „Deutschland verstehen“:** kurze Artikel in der Muttersprache zu dem, was in Deutschland anders ist als anderswo. Zum Beispiel: Vieles läuft per Brief statt per App (Briefkasten regelmäßig leeren, Fristen in Behördenbriefen!), Anmeldung innerhalb von 14 Tagen, Termine beim Amt online buchen, Rundfunkbeitrag, Krankenkasse und Hausarzt-Prinzip, Sonntagsruhe und Ladenöffnungszeiten, Mülltrennung und Pfand, Kündigungsfristen bei Verträgen, Bargeld vs. Karte, SCHUFA. Mit passenden Vokabeln aus dem Kurs verknüpfen.
- Mini-Dialoge/Rollenspiele, Satzbau- und Lückentext-Übungen
- „Brief verstehen“: typische Behördenbriefe Schritt für Schritt erklärt
- Weitere Erklärsprachen (Russisch, Arabisch mit RTL-Layout, …)
- Echte Audioaufnahmen statt Sprachausgabe
- Verpackung als Store-App (Capacitor)
