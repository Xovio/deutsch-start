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
- Vor dem Abschluss einer Änderung: `npm run build` muss fehlerfrei durchlaufen. Der Build startet mit `npm run check-content` (eindeutige IDs, alle Sprachen vorhanden, Dialog-Struktur).
- Jeder Push auf `main` geht automatisch live (GitHub Pages: https://xovio.github.io/deutsch-start/).

## Inhaltliche Regeln
- Deutsch so, wie es im Alltag gesprochen wird: höflich mit **„Sie“** gegenüber Behörden, Ärzten und Fremden. „du“ nur, wo es üblich ist, und das dann erklären.
- Bei Nomen immer den Artikel mitlernen (`der/die/das`).
- Ukrainische Übersetzungen sollen von Muttersprachlern gegengelesen werden. Unsichere Stellen im Commit oder in einer Notiz markieren.
- Behörden- und Rechtsinfos sind **Orientierung, keine Rechtsberatung**. Bei Infos, die sich ändern können (Telefonnummern, Fristen, Ticketpreise), Stand-Datum angeben und auf offizielle Stellen verweisen.

## Dokumentation – hier starten
**Neue Chats:** Erst diese Datei, dann die Doku des Features lesen, an dem gearbeitet wird. **Nach jeder Änderung** die betroffene Feature-Doku aktualisieren (Stand-Datum, „Wie es funktioniert“, „Offene Punkte“).

Übersicht: [docs/README.md](docs/README.md)

| Woran arbeitest du? | Doku | Wichtigste Dateien |
|---|---|---|
| Module, Lektionen, Vokabeln | [docs/features/kurs](docs/features/kurs/README.md) | `src/content/m*.json`, `src/content/index.ts` |
| Übungsarten, Lektionsablauf | [docs/features/uebungen](docs/features/uebungen/README.md) | `src/exercises.ts`, `src/screens/Session.tsx` |
| Artikeltraining (der/die/das) | [docs/features/artikel](docs/features/artikel/README.md) | `src/content/articles.json`, `src/articles.ts`, `src/screens/Articles.tsx` |
| „Ich kann …“, Mini-Missionen, Tage mit Deutsch, Teilen | [docs/features/fortschritt](docs/features/fortschritt/README.md) | `src/screens/CanDoList.tsx`, `canDo` in `src/content/m*.json`, `markActive` in `src/storage.ts`, `src/share.ts` |
| Wenn-dann-Plan, Kalender-Erinnerung | [docs/features/plan](docs/features/plan/README.md) | `src/content/plan.json`, `src/plan.ts`, `src/screens/Plan.tsx` |
| Brief verstehen, E-Mail schreiben (DTZ) | [docs/features/briefe-schreiben](docs/features/briefe-schreiben/README.md) | `src/content/letters.json`, `src/content/writing.json`, `src/screens/Letters.tsx`, `src/screens/Writing.tsx` |
| Rollenspiel-Dialoge | [docs/features/dialoge](docs/features/dialoge/README.md) | `src/screens/DialogExercise.tsx` |
| Wiederholung / Spaced Repetition | [docs/features/wiederholung](docs/features/wiederholung/README.md) | `src/srs.ts` |
| Sofort-Hilfe | [docs/features/sofort-hilfe](docs/features/sofort-hilfe/README.md) | `src/content/help.json`, `src/screens/Help.tsx` |
| Wissensdatenbank | [docs/features/wissensdatenbank](docs/features/wissensdatenbank/README.md) | `src/content/knowledge.json`, `src/screens/Knowledge.tsx` |
| Design-System, Icons, Navigation (Tabs), Farben, Hell/Dunkel | [docs/features/design](docs/features/design/README.md) | `src/styles.css`, `src/icons.tsx`, `src/components.tsx`, `src/theme.ts` |
| Speicher, Einstellungen | [docs/features/speicher-einstellungen](docs/features/speicher-einstellungen/README.md) | `src/storage.ts`, `src/screens/Settings.tsx` |
| Sprachausgabe, Audiodateien, mehrere Stimmen | [docs/features/sprachausgabe](docs/features/sprachausgabe/README.md) | `src/speech.ts`, `src/content/audio.json`, `public/audio/` |
| Erklärsprachen, UI-Texte, RTL | [docs/features/mehrsprachigkeit](docs/features/mehrsprachigkeit/README.md) | `src/content/languages.json`, `src/languages.ts`, `src/i18n.ts`, `src/content/types.ts` |
| Offline, Installation, Deploy, Android-APK | [docs/features/pwa-deployment](docs/features/pwa-deployment/README.md) | `vite.config.ts`, `.github/workflows/deploy.yml`, `capacitor.config.json`, `android/`, `scripts/build-apk.mjs` |
| DTZ-Prüfung & B1, Links zu A1–B1-Kursen | [docs/features/dtz](docs/features/dtz/README.md) | `src/content/dtz.json`, `src/screens/Dtz.tsx` |
| Test „Leben in Deutschland“ / Einbürgerungstest | [docs/features/einbuergerungstest](docs/features/einbuergerungstest/README.md) | `src/content/lid/*.json`, `src/lid.ts`, `src/screens/Lid.tsx` |
| Ko-Design, Rückmeldung, Ukrainisch gegenlesen, Prüftermine (`asOf`) | [docs/features/ko-design](docs/features/ko-design/README.md) | `src/screens/Feedback.tsx`, `scripts/export-uk.mjs` |
| Grundlagen-Recherche | [docs/research](docs/research/README.md) | – |

Neues Feature → eigenen Ordner unter `docs/features/` mit der Vorlage aus [docs/README.md](docs/README.md) anlegen und hier in die Tabelle eintragen.

## Roadmap & Ideen
Konzept und Roadmap: [KONZEPT.md](KONZEPT.md). Feature-spezifische Ideen stehen in der jeweiligen Doku unter „Offene Punkte & Ideen“.
