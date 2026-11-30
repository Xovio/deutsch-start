# UX- und Design-Prinzipien für (Lern-)Apps für Geflüchtete und Neuzugewanderte

Recherche-Stand: 30.11.2026. Evidenzstärke je Fund in eckigen Klammern: **[PR]** = peer-reviewed Studie, **[GL]** = Richtlinie/Standard, **[PB]** = Praxis-/Organisationsbericht (oft mit Eigeninteresse), **[M]** = Meinung/Blog.
Methodischer Hinweis: Mehrere PDFs (Steinbrink et al. 2021/2025, Medhi et al. 2011, Srivastava/Kapania et al. 2021, ECPMF-Bericht) ließen sich technisch nicht im Volltext auslesen. Aussagen dazu beruhen auf Abstracts/Metadaten (Crossref) und Suchauszügen und sind entsprechend gekennzeichnet.

## 1. Design für geringe digitale Kompetenz und geringe Literalität

### Takeaway
Die HCI-Forschung (v. a. ICTD) zeigt: Für Menschen mit geringer Lese-/Digitalkompetenz schlagen nicht-textuelle, audio-gestützte Oberflächen rein textuelle deutlich; Text aber vollständig zu ersetzen ist falsch („Text is not the enemy“) – entscheidend sind flache Navigation, Audio als Ergänzung, kulturell angepasste, halb-abstrakte Grafiken und kurze, geführte Einführung. Die erste Zielgruppe (Ukrainerinnen) ist überwiegend alphabetisiert und smartphone-erfahren; die Prinzipien werden relevant für spätere Zielgruppen (Arabisch/Farsi, Zweitschriftlernende).

### Cited Findings
- [PR] Medhi et al. (ACM TOCHI 2011, Studien in Indien, Philippinen, Südafrika): textuelle Oberflächen sind für Erstnutzende mit geringer Literalität praktisch unbenutzbar; nicht-textuelle Oberflächen schneiden deutlich besser ab; empfohlen werden halb-abstrakte Grafiken und Sprach-/Audio-Feedback (laut Abstract/Suchauszug, Volltext nicht ausgelesen) — [Medhi et al., Designing Mobile Interfaces for Novice and Low-Literacy Users](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ToCHI2711_Medhi.pdf); Überblick: [Microsoft Research: UIs for Low-Literate Users](https://www.microsoft.com/en-us/research/project/uis-low-literate-users/); Monografie: [Medhi Thies 2015](https://courses.cs.washington.edu/courses/cse490c/18au/readings/medhi-thies-2015.pdf)
- [PR] Gegenposition/Nuance: Knoche & Huang zeigen, dass Menschen mit geringer Literalität Text sehr wohl nutzen (z. B. Zahlen, Wiedererkennen von Wortbildern) – „Text is not the enemy“ — [Knoche et al., Text is not the enemy](https://vbn.aau.dk/ws/files/309756266/TextIsNotTheEnemy_NUI_Workshop.pdf)
- [PR] Srivastava, Kapania et al. (CSCW 2021) leiten einen Rahmen umsetzbarer Richtlinien für Smartphone-UIs für gering literalisierte Nutzende ab, u. a. aus der Analyse von sechs Industrieberichten (Details nicht ausgelesen) — [CSCW 2021 Paper](https://www.shivanikapania.com/assets/cscw2021paper.pdf)
- [PR] Bloßes Ersetzen von Wörtern durch Icons/Audio in einem für Hochliterale entworfenen Ablauf hätte laut einer Studie zu einer App für Mexican-American-Frauen nicht funktioniert; nötig war ein Neuentwurf (Icon-Interface mit optionalem Audio) — [Chaudry et al., GWU](https://www2.seas.gwu.edu/~simha/research/jen-chi.pdf)
- [PR] CHI-2016-Studie einer Alphabetisierungs-App (n = 11 erwachsene Lernende): die meisten Designentscheidungen waren für smartphone-erfahrene gering Literale intuitiv; eine kurze Anfangsanleitung reichte, damit sie selbstständig weitermachten (Suchauszug) — [Suchergebnis-Quelle: GWU/CHI](https://www2.seas.gwu.edu/~simha/research/jen-chi.pdf)
- [PR] Kulturell nicht angepasste Icons werden in Usability-Studien als Problem genannt (Suchauszug aus derselben Literaturlinie) — [Medhi et al. 2011](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ToCHI2711_Medhi.pdf)
- [PB] Stiftung Warentest bewertete den Sprachteil der „Ankommen“-App als empfehlenswert, kritisierte aber, dass manche Übungen Scrollen erfordern und dadurch unübersichtlich werden — [test.de: Apps zum Deutschlernen](https://www.test.de/Apps-zum-Deutschlernen-Nur-zwei-von-zwoelf-empfehlenswert-4989440-5000078/detail/2016503000!1/)

### Inferences
- Für Deutsch Start: Audio (Web Speech, später echte Aufnahmen) ist kein Extra, sondern Kernkanal; jede Übung sollte ohne Scrollen auf einen kleinen Bildschirm passen; eine Aufgabe pro Bildschirm, lineare Abfolge (passt zur bestehenden Übungsfolge).
- Icons immer mit Textlabel kombinieren statt ersetzen; Icons mit Zielgruppe testen.
- Kurzes, überspringbares Onboarding (1–3 Schritte), dann „learning by doing“.

### Gaps
- Keine Studie gefunden, die spezifisch Deutsch-Lern-Apps mit gering literalisierten Geflüchteten in Deutschland evaluiert (z. B. Alphabetisierungskurs-Zielgruppe).
- Konkrete Richtlinienliste aus Srivastava/Kapania 2021 konnte nicht ausgelesen werden.

## 2. Trauma-informiertes / stresssensibles Design

### Takeaway
Es gibt zwei etablierte Rahmenwerke: Chen et al. (CHI 2022) übertragen die sechs SAMHSA-Prinzipien auf Technik, Chayn formuliert acht Designprinzipien aus der Praxis mit Gewaltüberlebenden. Kern: Sicherheit, Vorhersehbarkeit, Kontrolle/Wahlfreiheit, Transparenz, Privatsphäre, kulturelle Sensibilität, Hoffnung. Spezifische empirische Studien zu trauma-informiertem App-Design für Geflüchtete fand ich nicht.

### Cited Findings
- [PR] Chen, McDonald, Zou et al., „Trauma-Informed Computing: Towards Safer Technology Experiences for All“ (CHI 2022, DOI 10.1145/3491102.3517475): sechs Prinzipien, adaptiert von SAMHSA – Sicherheit, Vertrauenswürdigkeit/Transparenz, Peer-Support, Kollaboration, Ermächtigung (Stimme & Wahl), kulturelle/historische/Gender-Sensibilität (Intersektionalität); angewandt auf UX-Forschung/Design, Security & Privacy, KI/ML und Organisationskultur; Autorinnen argumentieren, dass der Ansatz allen Nutzenden nützt — [Chen et al. 2022 (NSF PAR)](https://par.nsf.gov/servlets/purl/10347453); [Cornell News](https://news.cornell.edu/node/324445)
- [PB] Chayn (survivor-led, seit 2013): acht Prinzipien – Safety, Agency, Equity, Privacy, Accountability, Plurality, Power sharing, Hope; Vertrauen und Sicherheit haben Vorrang vor Ästhetik oder Einfachheit — [Chayn/Orbits: Design principles for trauma-informed technology](https://medium.com/orbiting/stopping-abuse-design-principles-for-creating-trauma-informed-technology-for-tackling-ed12bef494); [Promo Cymru: Trauma informed design principles](https://promo.cymru/?p=18736)
- [PB] Konkretes Beispiel für Vorhersehbarkeit: Chayns Bloom-Kurs veröffentlicht Kursvideos immer am selben Wochentag mit konsistenten Botschaften — [Promo Cymru: Trauma informed design – introduction for non-profits](https://promo.cymru/resource/trauma-informed-design-an-introduction-for-non-profits)
- [PB] Trauma-informiertes Design verlangt Bereitschaft, gängige Praxis aufzugeben, wenn Bedürfnisse es erfordern; Produkte und Arbeitsweisen können selbst Schaden verursachen — [Promo Cymru](https://promo.cymru/?p=18736)
- [M/PR] Eggleston & Noel (Diseña, 2024) beschreiben zwei praktische Ansätze für trauma-informiertes Web-/App-Design — [UX Magazine: Trauma-informed design](https://uxmag.com/articles/trauma-informed-design-understanding-trauma-and-healing); [DOAJ](https://doaj.org/article/84cd2ff83f384d6896038f2fc6f82d98)
- [PR] STRENGTHS-Projekt (Burchert et al., Frontiers in Psychiatry 2018): frühes Prototyping und Usability-Tests mit syrischen Geflüchteten in Deutschland, Schweden, Ägypten für eine psychosoziale App; Fokus auf Umsetzungsbarrieren (Details nicht ausgelesen) — [Burchert et al. 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6355704)

### Inferences
- Übertragen auf eine Lern-App: keine Leben/Strafen/Countdowns (bereits Projektregel), neutrale statt roter Fehlermeldungen, „Noch einmal“ statt „Falsch“, jederzeit Pause/Abbruch ohne Verlust, klare Vorschau „was kommt“ (z. B. „5 Übungen“).
- Inhalte vermeiden, die triggern können (Krieg, Flucht, Sirenen, Uniformen, Grenzen) in Beispielsätzen und Bildern; Behördenszenen sachlich-ermutigend darstellen.
- Ruhige Farbpalette, keine aufdringlichen Animationen/Töne, keine unerwarteten Audioausgaben (Autoplay vermeiden oder abschaltbar).
- „Hope“: Fortschritt positiv zeigen („Du kannst jetzt beim Arzt einen Termin machen“), ohne Verlustangst.

### Gaps
- Keine peer-reviewte Evaluation einer explizit trauma-informierten Lern-App für Geflüchtete gefunden.
- Chayns vollständiges Whitepaper mit Definitionen pro Prinzip nicht abgerufen (chayn.co listete es nicht direkt).

## 3. Mehrsprachige UX, RTL und gemischte Schriften

### Takeaway
Design-Systeme (Material, Apple HIG, Microsoft, Wikimedia Codex, Firefox) sind sich im Kern einig: Layout und richtungsweisende Icons spiegeln, nicht-richtungsbezogene Icons, Medien-Steuerung, Uhren/Zeit, Zahlen, URLs nicht spiegeln; Bidi-Fehler entstehen in der visuellen Darstellung und müssen mit Screenshots von RTL-Lesenden geprüft werden. Für eine App, die deutschen (LTR) Lernstoff in arabischer/persischer (RTL) Erklärsprache zeigt, ist gemischte Richtung der Normalfall.

### Cited Findings
- [GL] Richtungsweisende Icons (Zurück/Vor, Bewegung) werden gespiegelt, Navigationsbuttons vertauscht — [Material Design: Bidirectionality](https://m2.material.io/go/design-bidirectionality); [Material v1](https://m1.material.io/usability/bidirectionality.html)
- [GL] Medien-Icons (Vor-/Zurückspulen, Play) behalten in LTR und RTL dieselbe Orientierung — [Microsoft Globalization: Mirroring](https://learn.microsoft.com/en-us/globalization/input/mirroring)
- [GL] Icons zur Zeit (Uhr) und Häkchen nicht spiegeln — [Adobe Spectrum: Bi-directionality](https://spectrum.adobe.com/page/bi-directionality)
- [GL] Vertraute Objekt-Icons nur spiegeln, wenn sie Richtung anzeigen; benachbarte lateinische und arabische Schrift optisch ausbalancieren (Arabisch wirkt neben lateinischen Großbuchstaben oft zu klein) — [Apple HIG: Right to left](https://developer.apple.com/design/human-interface-guidelines/right-to-left)
- [GL] URLs und E-Mail-Adressen unverändert lassen; Buttons und zugehörige Richtungs-Icons gemeinsam spiegeln — [Wikimedia Codex: Bidirectionality](https://doc.wikimedia.org/codex/latest/style-guide/bidirectionality.html)
- [GL] Firefox gruppiert Icons: richtungsimplizierende werden gespiegelt, symmetrische/neutrale (X, Stern) nicht — [Firefox RTL Guidelines](https://firefox-source-docs.mozilla.org/code-quality/coding-style/rtl_guidelines.html)
- [M] Zahlen werden auch in arabischem Text von links nach rechts gelesen — [freeCodeCamp: Designing for the Arab user](https://www.freecodecamp.org/news/designing-for-the-arab-user-basic-arabic-ux-for-business-6ff29d4c7c60/)
- [M] Framework-RTL-Unterstützung reicht nicht: Zeichen sind in logischer Reihenfolge korrekt, Fehler entstehen in der visuellen Reihenfolge nach dem Bidi-Algorithmus; Prüfung über gerenderte Screenshots durch Arabisch-Lesende empfohlen — [DEV: RTL checklist](https://dev.to/jam-techcirkle/an-rtl-checklist-that-catches-what-frameworks-miss-jcd)
- [GL] Arabisch kennt keine Großbuchstaben; Kursiv/Unterstreichung als Hervorhebung problematisch (Einzelquelle schlägt Überstreichung vor) — [Greenpeace RTL design principles (PDF)](https://jira.greenpeace.org/secure/attachment/27098/Right-to-Left%20_%20Overall%20design%20principles.pdf)
- [GL] WCAG 3.1.2 „Language of Parts“: Abschnitte in anderer Sprache müssen programmatisch ausgezeichnet sein (`lang`), damit Screenreader/Sprachausgabe korrekt aussprechen — [W3C: Understanding SC 3.1.2](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html)
- [PB] Integreat-Studie (Khalil 2025, >11 Mio. Seitenaufrufe 2018–2024, >100 Kommunen): Ukrainisch/Russisch-Sprechende fragen v. a. Unterkunft und Sprachkurse nach, Arabisch-Sprechende Rechtsinformationen, Farsi/Dari-Sprechende überdurchschnittlich LGBTQ-Inhalte; Empfehlung: Arabisch und Ukrainisch als Schlüsselsprachen, Englisch als Brückensprache; vor dem Krieg bot keine Kommune ukrainische Inhalte an, drei Monate später 70 % — [Integreat: Study examines the use of Integreat](https://integreat-app.de/en/study-examines-the-use-of-the-integreat-digital-integration-platform-in-germany/); [Handlungsempfehlungen (PDF)](https://integreat-app.de/wp-content/uploads/2023/12/Integreat-Studie_Handlungsempfehlungen.pdf)

### Inferences
- Technisch: CSS Logical Properties (`margin-inline-start` statt `margin-left`), `dir="auto"`/`dir` pro Erklärsprache am Container, deutsche Lerninhalte immer in `<span lang="de" dir="ltr">` (bzw. `<bdi>`) einbetten; `lang`-Attribute auch für korrekte Font-Auswahl (Kyrillisch/Arabisch) und Sprachausgabe.
- Sprachwahl: beim ersten Start als großer, in der jeweiligen Sprache selbst beschrifteter Auswahlbildschirm („Українська“, „English“, „العربية“), jederzeit in den Einstellungen änderbar, ohne Fortschrittsverlust; keine Flaggen als Sprachsymbole (Flaggen ≠ Sprachen; politisch heikel z. B. bei RU/UK) – das ist eine verbreitete Praxisregel, hier nicht gesondert belegt.
- Russisch als zusätzliche Erklärsprache ist für Teile der ukrainischen Geflüchteten relevant, aber politisch sensibel – nur auf Wunsch der Zielgruppe.

### Gaps
- Keine Forschung gefunden zu Lern-Apps mit gemischter LTR-Zielsprache / RTL-Erklärsprache speziell.
- Keine Quelle zu Präferenz Ukrainisch vs. Russisch als UI-Sprache bei ukrainischen Geflüchteten in Deutschland abgerufen (ECPMF-Bericht nicht lesbar).

## 4. Schwache Geräte, begrenzte Daten, geteilte Geräte, schlechte Verbindung

### Takeaway
Globale UNHCR/GSMA-Daten zeigen große Lücken bei Geräten, Datenkosten und Lade-/Netzmöglichkeiten; für Ukrainerinnen in Deutschland ist Smartphone-Besitz praktisch universell und Messenger sind zentral. Offline-Fähigkeit wird in Praxisbeispielen (Ankommen-App) explizit als Merkmal hervorgehoben; Pflege- und Aktualisierungsaufwand ist der Hauptrisikofaktor.

### Cited Findings
- [PB] UNHCR „Connecting Refugees“ (2016, mit Accenture, 44 Länder): Geflüchtete haben im Vergleich zur Gesamtbevölkerung eine 50 % geringere Wahrscheinlichkeit, ein internetfähiges Telefon zu besitzen; 29 % der Geflüchteten-Haushalte haben gar kein Telefon; viele bewerten ein vernetztes Gerät als so wichtig wie Nahrung, Wasser, Unterkunft — [UNHCR Connectivity for Refugees (Archiv)](https://webarchive.archive.unhcr.org/20160930162244mp_/http:/www.unhcr.org/connectivity-for-refugees.html); [ALNAP](https://alnap.org/help-library/resources/connecting-refugees-how-internet-and-mobile-connectivity-can-improve-refugee-well-being/)
- [PB] Stadt-Land-Gefälle: 68 % der Geflüchteten-Haushalte in Städten vs. 22 % in ländlichen Gebieten mit internetfähigem Handy (UNHCR, 2016) — [UNHCR Connectivity (Archiv)](https://webarchive.archive.unhcr.org/20160919103423mp_/http:/www.unhcr.org/connectivity-for-refugees.html)
- [PB] GSMA/UNHCR „Digital Lives of Refugees“: Hauptbarrieren sind Bezahlbarkeit, Literalität/digitale Kompetenz und Lademöglichkeiten; deutlicher Gender-Gap (in Bidi Bidi 47 % geringere Besitzwahrscheinlichkeit bei Frauen) — [GSMA: Mobile is a Lifeline (2017)](https://www.gsma.com/solutions-and-impact/connectivity-for-good/mobile-for-development/wp-content/uploads/2017/07/Mobile-is-a-Lifeline.pdf_old_file_190717)
- [PR] Steinbrink, Guntrum, Reuter (CSCW 2025, 17 Interviews mit Ukrainer:innen in Deutschland): Messenger-Gruppen spielen in allen Phasen (Vorflucht, Flucht, Ankunft) eine zentrale Rolle für Informationsbeschaffung (laut Abstract/Crossref) — [Crossref 10.1145/3711067](https://api.crossref.org/works/10.1145%2F3711067); [PDF](https://www.peasec.de/paper/2025/2025_SteinbrinkGuntrumReuter_Ukraine_CSCW.pdf)
- [PB] ECPMF-Umfrage unter ukrainischem Publikum in Deutschland: fast alle nutzen Telegram (96 %), WhatsApp (96 %), YouTube (97 %), Viber (92 %); über drei Viertel nutzen Telegram häufig (Zahlen aus Suchauszug, Methodik nicht geprüft) — [ECPMF Report (2023)](https://www.ecpmf.eu/wp-content/uploads/2023/12/Report-EN.pdf)
- [PR] Homescreen-Analyse (AbuJarour et al., AMCIS 2019): Smartphones von 101 Geflüchteten, 107 Deutschen und 72 Zugewanderten verglichen, Homescreen-Platzierung als Proxy für Nutzungshäufigkeit — [AIS eLibrary](https://aisel.aisnet.org/amcis2019/social_inclusion/social_inclusion/3)
- [PB] „Ankommen“-App (BAMF, BA, Goethe-Institut, BR; 2016): fünf Sprachen, drei Bereiche (Deutsch lernen, Leben in Deutschland, Asyl/Ausbildung/Amt), offline nach Download nutzbar; ca. 135.000 Downloads nach ~3 Monaten, ca. 230.000 bis Feb. 2017; Übersetzungskosten ca. 46.000 € — [bpb: Die Ankommen-App](https://www.bpb.de/lernen/digitale-bildung/werkstatt/231970/orientierungshilfe-bei-praktischen-fragen-die-ankommen-app/); [deutschland.de](https://www.deutschland.de/en/topic/life/society-integration/award-winning-app); [BAMF](https://www.bamf.de/EN/Themen/Integration/ZugewanderteTeilnehmende/ErsteOrientierung/AppAnkommen/app-ankommen-node.html); [Bundestag-Anfrage](https://kleineanfragen.de/bundestag/19/5396-ankommen-app.pdf)

### Inferences
- PWA mit Precaching aller Lerninhalte nach erstem Besuch; Speicherbedarf und „offline bereit“-Status sichtbar machen; keine Funktion darf Netz voraussetzen.
- Teilen über Messenger (Telegram/WhatsApp/Viber-Link mit gutem Vorschaubild) ist der realistische Verbreitungskanal; Link muss im In-App-Browser des Messengers funktionieren.
- Geteilte Geräte: mehrere lokale Profile oder zumindest „Fortschritt exportieren/zurücksetzen“ erwägen; keine sensiblen Daten speichern.
- Leichtgewichtig bleiben: keine Webfonts für jede Schrift (Systemschriften), Audio nur on-demand cachen.

### Gaps
- Keine aktuellen Daten zu Gerätetypen (Android-Version, RAM) ukrainischer oder arabischsprachiger Geflüchteter in Deutschland gefunden.
- Keine Quelle zu geteilten Geräten speziell in deutschen Unterkünften gefunden; globale Zahlen (2016/2017) sind veraltet und betreffen v. a. Camps außerhalb Europas.

## 5. Vertrauen, Privatsphäre und Datenschutz

### Takeaway
Asylsuchende in Deutschland sind sich der Smartphone-Risiken (Überwachung, Auslesen durch Behörden, Schleuser, Herkunftsstaat) oft bewusst; Vertrauen entsteht durch Transparenz, Datensparsamkeit, verlässliche/aktuelle Inhalte, menschliche bzw. Peer-Moderation und erkennbare, seriöse Herkunft der Information.

### Cited Findings
- [PR] Steinbrink, Reichert, Mende, Reuter (CSCW 2021, 14 Interviews mit Asylsuchenden in Deutschland): Asylsuchende sind sich häufig der verschiedenen Risiken bewusst, die aus Smartphone-/IKT-Nutzung entstehen; die Autoren leiten Designimplikationen für Assistenz-Apps und -Plattformen ab (Volltext nicht abrufbar, Angaben aus Abstract) — [Steinbrink et al. 2021 (Archiv-PDF)](https://webcf.waybackmachine.org/web/20220626224835/https://www.peasec.de/paper/2021/2021_SteinbrinkReichertMendeReuter_DigitalPrivacyPerceptionAsylumSeekers_CSCW.pdf)
- [PR] Schreieck et al. (PACIS 2017) zu Integreat: Designprinzipien für interkulturelles Design u. a. zu Informationsvisualisierung, Struktur, Usability und **Glaubwürdigkeit (credibility)**; Leuphana-Arbeit „Between usability and trustworthiness“ betont das Spannungsfeld — [TUM: Information Platform for Refugees](https://cs.cit.tum.de/bpm/krcmar/research/current-projects/information-platform-for-refugees); [Leuphana](https://fis.leuphana.de/en/publications/between-usability-and-trustworthiness-the-potential-of-informatio/)
- [PB] Signpost/Refugee.Info (IRC, seit 2015 Griechenland): Vertrauen über Moderatoren, die selbst Geflüchtete sind; Faktencheck von Gerüchten mit Behörden/UNHCR; Selbstauskunft: 88 % vertrauen den Informationen, 81 % fühlen sich entscheidungsfähiger (Methodik unklar, Eigendarstellung) — [IRC: Impact of Signpost](https://www.rescue.org/article/impact-signpost-bridging-information-gap-people-crisis); [Mercy Corps Pressemitteilung](https://www.mercycorps.org/press-room/releases/signpost-digital-initiative-reaches-1-million-people-across-three-continents)
- [PB] IRC: Erfahrungen Geflüchteter sind oft durch Fehlinformation, Gerüchte und mangelndes Vertrauen in Regierungen und Organisationen geprägt — [IRC](https://www.rescue.org/article/impact-signpost-bridging-information-gap-people-crisis)
- [PR] Chen et al. 2022: „Trustworthiness and transparency“ als eigenes trauma-informiertes Prinzip, explizit auf Security & Privacy angewandt — [Chen et al. 2022](https://par.nsf.gov/servlets/purl/10347453)

### Inferences
- Deutsch Start ist hier strukturell gut aufgestellt (kein Account, keine Analytics, nur localStorage). Das sollte **sichtbar und verständlich** kommuniziert werden: kurzer Satz in UK/EN auf Start-/Infoseite („Keine Anmeldung. Nichts verlässt dein Handy. Keine Verbindung zu Behörden.“).
- Wer steht dahinter? Ehrliches Impressum/„Über“-Seite (privates, kostenloses Projekt, keine Behörde) – sowohl Abgrenzung von Behörden als auch Seriosität schaffen Vertrauen.
- Quellen sichtbar machen (bereits in der Wissensdatenbank mit `sources`/`asOf`) – unterstützt Glaubwürdigkeit; Stand-Datum prominent.
- Keine Abfrage von Aufenthaltsstatus, Herkunft o. Ä.; Mikrofon nur, falls je Sprechübungen kommen, und dann lokal.
- Integreat-Erkenntnis „Click-Statistiken auswerten“ steht im Konflikt mit „kein Tracking“ – Alternative: freiwilliges, anonymes Feedback oder Gespräche mit Testnutzenden.

### Gaps
- Konkrete Designimplikationen aus Steinbrink et al. 2021 konnten nicht im Volltext geprüft werden (u. a. Aussagen zu Datenträgerauswertung durch das BAMF).
- Keine Studie speziell zu Datenschutzwahrnehmung ukrainischer Geflüchteter gefunden.

## 6. Barrierefreiheit (WCAG) – Kontrast, Schriftgröße, Touch-Ziele, Dark Mode

### Takeaway
WCAG 2.2 liefert klare, prüfbare Mindestwerte, die die Projektregeln stützen (44 px Touch-Ziele = AAA, 320 px Reflow = AA). Für stark gestresste, sehbeeinträchtigte oder ältere Nutzende sind Kontrast, skalierbare Schrift und einfache Sprache besonders relevant.

### Cited Findings
- [GL] Kontrast: Text mind. 4,5:1, großer Text 3:1 (SC 1.4.3, AA) — [W3C Understanding 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)
- [GL] Nicht-Text-Kontrast für UI-Komponenten und Grafiken mind. 3:1 (SC 1.4.11) — [W3C Understanding 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
- [GL] Text auf 200 % vergrößerbar ohne Funktionsverlust (SC 1.4.4) und Reflow ohne horizontales Scrollen bei 320 CSS-Pixel Breite (SC 1.4.10) — [W3C Understanding 1.4.4](https://www.w3.org/WAI/WCAG22/Understanding/resize-text.html); [W3C Understanding 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
- [GL] Zielgröße: mind. 24×24 CSS-px (SC 2.5.8, AA, neu in 2.2); 44×44 CSS-px (SC 2.5.5, AAA) — [W3C Understanding 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html); [W3C Understanding 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)
- [GL] Farbe nicht als einziges Unterscheidungsmerkmal (SC 1.4.1) – relevant für richtig/falsch-Feedback — [W3C Understanding 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)
- [GL] Sprache der Seite und von Teilen auszeichnen (SC 3.1.1/3.1.2) — [W3C Understanding 3.1.2](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html)
- [GL] Kein Zeitlimit bzw. einstellbar (SC 2.2.1) – deckt sich mit „kein Druck“ — [W3C Understanding 2.2.1](https://www.w3.org/WAI/WCAG22/Understanding/timing-adjustable.html)

### Inferences
- Richtig/Falsch nicht nur grün/rot, sondern mit Icon + Text; Grünton des App-Designs gegen 4,5:1 prüfen (auch im Dark Mode).
- Dark Mode über `prefers-color-scheme` respektieren (spart Akku auf OLED, angenehmer abends); WCAG schreibt Dark Mode nicht vor.
- Schriftgrößen in `rem`, Systemschriftgröße respektieren; Zeilenlänge kurz, Zeilenhöhe ≥ 1,5 (SC 1.4.12 Text Spacing).
- Bewegung reduzieren bei `prefers-reduced-motion` (passt zu trauma-informiertem Design).

### Gaps
- Keine Studie gefunden, die Kontrast-/Schriftpräferenzen speziell von Geflüchteten untersucht; Dark-Mode-Nutzen für diese Gruppe nicht belegt.

## 7. Lehren aus bestehenden Apps (Ankommen, Integreat, Refugee.info/Signpost, Handbook Germany, UNHCR, IRC)

### Takeaway
Viele 2015/16 entstandene Geflüchteten-Apps in Europa fanden laut UNHCR kaum Anklang und veralteten schnell. Erfolgsfaktoren der langlebigen Angebote: Alltagsnähe, Mehrsprachigkeit nach echtem Bedarf, dauerhafte Pflege mit gesicherten Ressourcen, Verankerung bei vertrauenswürdigen Akteuren (Kommunen, Peer-Moderatoren) und Kanäle, die Zielgruppen ohnehin nutzen (Messenger, Web statt nur App).

### Cited Findings
- [PB] UNHCR Innovation: viele Geflüchteten-Apps in Europa haben bei den Communities keine Zugkraft gewonnen und sind schnell veraltet (aus Suchauszug; Seite lieferte 403) — [UNHCR Innovation](https://www.unhcr.org/innovation/?p=28432)
- [PB/PR] Integreat (Khalil 2025): meistgenutzt sind praktische Alltagsthemen (Öffnungszeiten, Verkehr, Kontakte von Behörden); mehr Inhalt → mehr Nutzung ohne Sättigung bei Sprache, Aufenthaltsrecht, Wohnen; Kommunen setzen aber eher auf Arbeit/Ausbildung, Deutschlernen, Familie – Alltagsthemen wie Verkehr/Wohnen unterversorgt; die meisten Kommunen investieren < 4 h/Woche in Pflege; Empfehlungen: Alltagsthemen stärken, Sprachen nach Bedarf planen, Nutzung auswerten, langfristige Ressourcen sichern, Übersetzungen mit anderen Regionen teilen — [Integreat Studie](https://integreat-app.de/en/study-examines-the-use-of-the-integreat-digital-integration-platform-in-germany/); [Handlungsempfehlungen PDF](https://integreat-app.de/wp-content/uploads/2023/12/Integreat-Studie_Handlungsempfehlungen.pdf)
- [PB] Integreat entstand, weil gedruckte Materialien leicht verloren gingen und schnell veralteten; Inhalte unter CC BY 4.0, Pflege durch Kommunen — [Global Compact on Refugees: Integreat](https://globalcompactrefugees.org/node/1228); [EU Home Affairs](https://home-affairs.ec.europa.eu/projects/integreat-multilingual-integration-platform-newcomers-germany_en)
- [PR] Schreieck et al. (PACIS 2017): Design-Science-Studie zu Integreat mit Prinzipien zu Visualisierung, Struktur, Usability, Glaubwürdigkeit — [TUM Projektseite](https://cs.cit.tum.de/bpm/krcmar/research/current-projects/information-platform-for-refugees)
- [PB] Ankommen-App: in wenigen Wochen entwickelt, offline nutzbar, fünf Sprachen; Downloadzahlen (230.000 bis 2017) bekannt, aber keine veröffentlichte Evaluation von Nutzung/Lernerfolg gefunden; Stiftung Warentest: Sprachteil empfehlenswert, Scrollen in Übungen unübersichtlich — [bpb](https://www.bpb.de/lernen/digitale-bildung/werkstatt/231970/orientierungshilfe-bei-praktischen-fragen-die-ankommen-app/); [test.de](https://www.test.de/Apps-zum-Deutschlernen-Nur-zwei-von-zwoelf-empfehlenswert-4989440-5000078/detail/2016503000!1/)
- [PB] Signpost/Refugee.Info: startete 2015 als mobilfreundliche **Website** (nicht App) auf den griechischen Inseln; erreichte nach eigener Angabe ca. 60 % der Geflüchteten in Griechenland; Peer-Moderation und Faktencheck als Vertrauensanker — [IRC Signpost](https://www.rescue.org/article/impact-signpost-bridging-information-gap-people-crisis); [IRC Signpost programme](https://www.rescue.org/eu/report/signpost-programme)
- [PR] J-PAL-RCT zu Integreat (Teilnehmende einer Zufallsstichprobe erhielten Informationen zur App); Ergebnisse nicht abgerufen — [J-PAL](https://povertyactionlab.org/initiative-project/can-digital-tool-foster-immigrants-integration)
- [PB] Civic-Tech-Überblick Deutschland (betterplace lab, „Digital routes to integration“) – Volltext nicht ausgewertet — [Slideshare](https://www2.slideshare.net/betterplacelab/digital-routes-to-integration-how-civic-tech-innovations-are-supporting-refugees-in-germany)

### Inferences
- Größtes Risiko für Deutsch Start ist nicht das UI, sondern **veraltende Orientierungsinhalte** → Wissensartikel bewusst auf zeitstabile Inhalte beschränken, `asOf` sichtbar, auf offizielle Stellen (Integreat, Handbook Germany, BAMF) verlinken statt Details duplizieren.
- PWA/Website statt Store-App senkt Einstiegshürde (Signpost-Lehre); Verbreitung über Messenger-Gruppen und Beratungsstellen/Sprachkurse.
- Mit Testnutzerin(nen) früh und wiederholt testen (STRENGTHS, Integreat Design Science) statt Annahmen; ukrainische Texte muttersprachlich gegenlesen.

### Gaps
- Keine Primärquelle zu Handbook Germany-Evaluation und keine IRC/Airbel-Designprinzipien-Publikation gefunden; keine Digital-Impact-Alliance-Quelle abgerufen.
- J-PAL-Ergebnisse zur Wirksamkeit von Integreat nicht verfügbar.
- Keine belastbaren Daten zu Retention/Abbruchraten von Deutschlern-Apps bei Geflüchteten.

### Konkrete Empfehlungen für Deutsch Start (Synthese, abgeleitet aus obigen Quellen)
1. **Eine Aufgabe pro Bildschirm, ohne Scrollen**, lineare Abfolge, großer „Weiter“-Button unten (Daumenzone); Fortschrittsanzeige „3 von 8“ für Vorhersehbarkeit.
2. **Audio überall**: jedes deutsche Wort/Satz antippbar zum Anhören, langsame Wiedergabe-Option; App funktioniert, wenn keine Stimme verfügbar ist (Hinweis statt Fehler).
3. **Icons + Text**, nie Icons allein; kulturell neutrale, halb-abstrakte Illustrationen; keine Kriegs-/Flucht-/Uniform-Motive.
4. **Fehler freundlich**: neutrale Farbe + Icon + Text („Fast! Richtig ist: …“), sofort die richtige Lösung zeigen und anhören lassen, später wiederholen; keine Strafen, Timer oder Verlust-Streaks.
5. **Kontrolle**: jederzeit pausieren/verlassen ohne Verlust, Erklärsprache jederzeit wechselbar, Lautstärke/Autoplay abschaltbar, `prefers-reduced-motion` respektieren.
6. **Vertrauen sichtbar machen**: „Kein Konto, keine Daten verlassen dein Gerät, wir sind keine Behörde“ in UK/EN auf Start-/Infoseite; Impressum; Quellen und Stand-Datum bei Wissensartikeln.
7. **i18n/RTL vorbereiten**: CSS Logical Properties, `dir`/`lang` pro Erklärsprache, deutsche Inhalte in `lang="de" dir="ltr"`-Spans; Sprachwahl in Eigenbezeichnung, keine Flaggen; RTL-Screenshots durch Muttersprachler prüfen lassen, bevor Arabisch/Farsi live geht.
8. **Offline & leicht**: alle Lerninhalte precachen, Systemschriften, Status „offline verfügbar“ anzeigen; Lauffähigkeit im In-App-Browser von Telegram/WhatsApp/Viber testen; teilbarer Link mit Vorschau.
9. **WCAG 2.2 AA plus**: Kontrast ≥ 4,5:1 (auch Dark Mode), Touch-Ziele ≥ 44 px, Reflow bei 320 px, Text-Zoom 200 %, Farbe nie alleiniger Informationsträger.
10. **Inhaltspflege realistisch planen**: Lerninhalte (zeitstabil) von Orientierungsinfos (veränderlich) trennen; veränderliche Infos knapp halten und auf Integreat/offizielle Stellen verweisen; regelmäßiger Review-Termin für `asOf`.
11. **Ko-Design**: Feedback über Gespräche mit Testnutzenden und optionales, anonymes In-App-Feedback statt Analytics.
