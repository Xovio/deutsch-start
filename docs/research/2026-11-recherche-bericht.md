# Deutsch Start schließt eine echte Lücke

*Forschungsbericht, Stand 30. November 2026. Behörden- und Rechtsinformationen sind Orientierung, keine Rechtsberatung.*

## Zusammenfassung

Deutsch Start sollte vor allem auf vier Dinge setzen. Erstens **szenariobasiertes Alltagsdeutsch mit festen Wendungen (Chunks)**, das vom Erkennen über das Bauen bis zum eigenen Sprechen führt. Zweitens **verteilte Wiederholung, die nie bestraft**. Drittens **kompetenzorientierte statt belohnungsorientierte Motivation**: Can-do-Meilensteine, kumulative Zähler, Wenn-dann-Pläne. Viertens **ein ruhiges, vorhersehbares, trauma-informiertes Design**, das offline und ohne Account funktioniert. Die Evidenz dafür ist ungleich verteilt. Stark belegt sind Spacing, Retrieval Practice, Wenn-dann-Pläne und der Schaden erwartbarer Belohnungen für die intrinsische Motivation. Für Trauma-Design, Gamification bei Erwachsenen und App-Lernen bei Geflüchteten gibt es dagegen fast nur Praxiswissen und kleine Studien. Die Marktlücke ist eindeutig. Es gibt gute kostenlose Sprachkurse ohne Behördenorientierung (vhs-Lernportal, DW Nicos Weg) und gute ukrainischsprachige Orientierungsportale ohne Sprachtraining (Germany4Ukraine, Integreat). Die einzige staatliche Kombi-App, „Ankommen“, stammt von 2016 und hat kein Ukrainisch. Der Bedarf ist ebenfalls klar: Ende 2023 schätzte rund die Hälfte der ukrainischen Geflüchteten das eigene Deutsch als nicht „ausreichend“ ein, obwohl 70 % einen Integrationskurs besuchten oder abgeschlossen hatten. Seit Februar 2026 ist zudem der Zugang zu Integrationskursen unsicher. Die Rolle der App ist damit die einer **Brücke** neben dem Kurs: in der Wartezeit vor dem Kurs, bei Unterbrechungen, danach und im Alltag. Langfristig sollte sie entlang der realen Meilensteine A1 → A2 → B1 (DTZ), des Tests „Leben in Deutschland“ und der Einbürgerung wachsen. Seit dem 30.10.2025 setzt die Einbürgerung 5 Jahre Aufenthalt, B1 und 17 von 33 Testfragen voraus. Die 3-Jahres-Regel gibt es nicht mehr.

**Legende Evidenzstärke** (in den Kapiteln verwendet): **stark** = Meta-Analysen oder große, replizierte Literatur bzw. repräsentative Surveys oder Gesetzestext; **mittel** = einzelne Meta-Analysen mit Einschränkungen, mehrere konsistente Studien, Firmen-A/B-Tests; **schwach** = kleine oder qualitative Studien, Praxisleitfäden, Meinung.

---

## 1. Design und UX für Geflüchtete und Migrant:innen

### Die Zielgruppe ist digital kompetent, aber unter Druck

Die erste Zielgruppe ist gut gebildet und hat Smartphones. Ihr Engpass ist nicht Lesen oder Technik, sondern Zeit, Stress und Vertrauen. Laut IAB-BAMF-SOEP-Befragung haben **97 % der ukrainischen Geflüchteten einen Sekundarschulabschluss und 75 % eine berufliche oder akademische Qualifikation** ([IAB-Forschungsbericht 5/2025](https://doku.iab.de/forschungsbericht/2025/fb0525en.pdf)). Fast alle nutzen Messenger: In einer ECPMF-Umfrage gaben jeweils rund **96 % Telegram bzw. WhatsApp und 92 % Viber** an ([ECPMF 2023](https://www.ecpmf.eu/wp-content/uploads/2023/12/Report-EN.pdf); Methodik nicht geprüft). Messenger-Gruppen sind in allen Phasen der Flucht und Ankunft die zentrale Informationsquelle ([Steinbrink, Guntrum & Reuter, CSCW 2025](https://www.peasec.de/paper/2025/2025_SteinbrinkGuntrumReuter_Ukraine_CSCW.pdf)). Eine Studie aus vier Ländern widerspricht dem Bild vom „digital defizitären“ Migranten. Allerdings liegen die Kompetenzen eher bei sozialen Medien als bei Behördenportalen oder Online-Formularen ([ReCALL-Editorial 2025](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/F373D75688968D971D032038D635D5D2/S0958344025000047a.pdf/migrants-and-refugees-digital-literacies-in-life-and-language-learning.pdf)). Für spätere Zielgruppen mit geringer Literalität gilt etwas anderes. Dort sind nicht-textuelle, audio-gestützte Oberflächen deutlich überlegen ([Medhi et al., ACM TOCHI 2011](https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ToCHI2711_Medhi.pdf)). Text ganz zu streichen ist aber falsch, denn auch gering Literalisierte nutzen Zahlen und Wortbilder ([Knoche et al., „Text is not the enemy“](https://vbn.aau.dk/ws/files/309756266/TextIsNotTheEnemy_NUI_Workshop.pdf)). Icons nachträglich über ein für Lesende gebautes Interface zu legen, reicht nicht. Nötig ist ein Neuentwurf ([Chaudry et al.](https://www2.seas.gwu.edu/~simha/research/jen-chi.pdf)).

### Trauma-informiertes Design heißt Vorhersehbarkeit, Kontrolle und Hoffnung

Zwei Rahmenwerke prägen das Feld. Chen et al. übertragen die sechs SAMHSA-Prinzipien auf Technik: Sicherheit, Vertrauenswürdigkeit und Transparenz, Peer-Support, Kollaboration, Ermächtigung durch Stimme und Wahl sowie kulturelle Sensibilität ([Chen et al., CHI 2022](https://par.nsf.gov/servlets/purl/10347453)). Die survivor-geführte Organisation Chayn formuliert acht Prinzipien, darunter Safety, Agency, Privacy und **Hope**, und stellt Vertrauen und Sicherheit über Ästhetik ([Chayn/Orbits](https://medium.com/orbiting/stopping-abuse-design-principles-for-creating-trauma-informed-technology-for-tackling-ed12bef494)). Der Bedarf ist real. In der IAB-BAMF-SOEP-Befragung zeigten **19,4 % der ukrainischen Geflüchteten depressive Symptome und 14,2 % Symptome einer Angststörung** ([DIW](https://www.diw.de/de/diw_01.c.938957.de/ukrainische_gefluechtete_in_deutschland__teilhabe_waechst__doch_viele_huerden_bleiben.html)). Eine evaluierte trauma-informierte Lern-App für Geflüchtete gibt es aber nicht. Für die Praxis bedeutet das: neutrale Fehlerfarben, keine Countdowns, kein Autoplay, eine klare Vorschau („5 Übungen“), Pausieren ohne Verlust, `prefers-reduced-motion` respektieren und keine Kriegs-, Sirenen-, Uniform- oder Fluchtmotive in Beispielsätzen.

### Vertrauen ist ein Feature, das man zeigen muss

Asylsuchende in Deutschland sind sich der Smartphone-Risiken oft bewusst, etwa Auslesen durch Behörden, Schleuser oder den Herkunftsstaat ([Steinbrink et al., CSCW 2021](https://webcf.waybackmachine.org/web/20220626224835/https://www.peasec.de/paper/2021/2021_SteinbrinkReichertMendeReuter_DigitalPrivacyPerceptionAsylumSeekers_CSCW.pdf)). Langlebige Angebote haben Glaubwürdigkeit bewusst gestaltet. Bei Integreat ist „credibility“ ein eigenes Designprinzip ([TUM, Schreieck et al. 2017](https://cs.cit.tum.de/bpm/krcmar/research/current-projects/information-platform-for-refugees)). Signpost/Refugee.Info stützt sich auf Moderatoren, die selbst geflüchtet sind, und auf Faktenchecks ([IRC](https://www.rescue.org/article/impact-signpost-bridging-information-gap-people-crisis)). Deutsch Start hat strukturell den besten denkbaren Datenschutz: kein Account, kein Tracking, nur localStorage. Das wirkt aber nur, wenn es in der App sichtbar und verständlich erklärt wird.

### Barrierefreiheit, Mehrsprachigkeit, Offline: die Standards sind klar

WCAG 2.2 bestätigt die Projektregeln. Text braucht einen Kontrast von **4,5:1** ([SC 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)), UI-Elemente 3:1 ([SC 1.4.11](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)). Bei **320 px** Breite muss der Inhalt umbrechen ([SC 1.4.10](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)). 44 × 44 px Touch-Ziele entsprechen AAA ([SC 2.5.5](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html)). Farbe darf nie das einzige Merkmal für richtig oder falsch sein ([SC 1.4.1](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html)). Deutsche Textstellen in ukrainischer Oberfläche brauchen ein `lang`-Attribut ([SC 3.1.2](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html)). Das ist auch für Schriftwahl und Sprachausgabe wichtig. Für eine spätere RTL-Erklärsprache sind sich die großen Designsysteme einig. Richtungs-Icons werden gespiegelt, Medien-Icons, Zahlen, Uhren und URLs nicht ([Material](https://m2.material.io/go/design-bidirectionality); [Apple HIG](https://developer.apple.com/design/human-interface-guidelines/right-to-left); [Microsoft](https://learn.microsoft.com/en-us/globalization/input/mirroring)). Zur Pflege zeigen die Erfahrungen: Viele Geflüchteten-Apps von 2015/16 fanden kaum Anklang und veralteten schnell ([UNHCR Innovation](https://www.unhcr.org/innovation/?p=28432)). Die Integreat-Studie mit über 11 Millionen Seitenaufrufen zeigt, dass praktische Alltagsthemen am stärksten genutzt werden und dass Ukrainisch- und Russischsprechende vor allem Wohnen und Sprachkurse suchen. Die meisten Kommunen investieren **unter 4 Stunden pro Woche** in die Pflege ([Integreat-Studie](https://integreat-app.de/en/study-examines-the-use-of-the-integreat-digital-integration-platform-in-germany/)). Stiftung Warentest lobte den Sprachteil von „Ankommen“, kritisierte aber Übungen, die Scrollen erfordern ([test.de](https://www.test.de/Apps-zum-Deutschlernen-Nur-zwei-von-zwoelf-empfehlenswert-4989440-5000078/detail/2016503000!1/)).

| Kernbefund | Evidenzstärke |
|---|---|
| Nicht-textuelle/audio-gestützte UIs helfen gering Literalisierten; Text nicht ersetzen, sondern ergänzen | mittel (peer-reviewed, ICTD-Kontext, nicht Deutschland) |
| Trauma-informierte Prinzipien (Sicherheit, Kontrolle, Transparenz, Hoffnung) | schwach–mittel (Rahmenwerke, keine Evaluation in Lern-Apps) |
| Vertrauen durch Transparenz, Datensparsamkeit, erkennbare Herkunft und Quellen | mittel (qualitative CSCW-Studien, Praxisberichte) |
| WCAG-2.2-Mindestwerte für Kontrast, Reflow, Zielgröße, Sprachauszeichnung | stark (Standard) |
| Messenger sind der Verbreitungskanal; veraltende Inhalte sind das Hauptrisiko | mittel (Surveys, Praxisberichte) |

---

## 2. Lernmethoden: Lernpsychologie und Spracherwerb in der Migration

### Spacing und Abrufen sind die zwei verlässlichsten Hebel

Dunlosky et al. bewerteten zehn Lerntechniken. Nur **verteiltes Üben und Übungstests** erhielten das Urteil „high utility“, weil sie über Alter, Material und Kontext hinweg wirken. Wiederlesen und Markieren schnitten schlecht ab ([APS](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html)). Testen schlägt erneutes Lernen mit **g = 0,50**. Bei Behaltensintervallen über einem Tag steigt der Effekt auf **g = 0,69** ([Rowland 2014](https://pubmed.ncbi.nlm.nih.gov/25150680/)). Beim Spacing ist entscheidend, *ob* und *wie viel* verteilt wird. Die genaue Form ist zweitrangig. Erweiterndes und gleichmäßiges Spacing unterscheiden sich beim L2-Wortschatz kaum, während die Menge des Spacings große Effekte hat ([Nakata 2015](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-expanding-and-equal-spacing-on-second-language-vocabulary-learning/D1D796306985C52F9BE7A1200AC50DB9)). Der Algorithmus FSRS sagt Erinnerung besser vorher als SM-2: Er hat bei **99,6 % der Anki-Nutzenden** eine geringere Log-Loss ([Expertium-Benchmark](https://expertium.github.io/Benchmark.html)). Ob das in echten Lernergebnissen oder weniger Wiederholungen spürbar wird, ist nicht belegt. Das vorhandene Leitner-System von Deutsch Start fängt also den Großteil des Nutzens ein. Wichtiger als der Algorithmus ist, dass Lernende zurückkommen und dass Wiederholungen echtes Abrufen sind.

### Was geübt wird, wird gelernt: vom Erkennen zum Sprechen

Erkennen baut rezeptives Wissen auf, Abrufen und Produzieren bauen produktives Wissen auf. Nur produktiver Abruf verbesserte Ergebnisse in produktiven Tests ([Yanagisawa 2016](https://www.jstage.jst.go.jp/article/katejournal/30/0/30_11/_article); [Nakata 2016](https://www.degruyterbrill.com/document/doi/10.1515/iral-2015-0022/html?lang=en); [Webb 2005](https://cambridge.org/core/journals/studies-in-second-language-acquisition/article/receptive-and-productive-vocabulary-learning-the-effects-of-reading-and-writing-on-word-knowledge/DDF362AE7B13D1949B1CD591DA2F3414)). Genau hier liegt die dokumentierte Schwäche großer Apps. Eine unabhängige Duolingo-Fallstudie fand, dass **schriftliche Fertigkeiten sich stärker entwickelten als mündliche** und dass Durchhalten ein Problem war ([Loewen et al. 2019](https://www.cambridge.org/core/journals/recall/article/abs/mobileassisted-language-learning-a-duolingo-case-study/A4D7C8F71782A37D258C19F357DDBCBE)). Die positiven Duolingo-Befunde zu Lesen und Hören stammen teils von Firmenautor:innen ([Jiang et al. 2021](https://experts.nau.edu/en/publications/evaluating-the-reading-and-listening-outcomes-of-beginning-level-/)). Die Übungen von Deutsch Start (Intro, Multiple Choice, Hören, Satz bauen) decken heute Erkennen und Bauen ab. Was fehlt, ist eigenes Sprechen oder Schreiben. Multiple Choice allein sollte ein Wort nicht in lange Wiederholungsintervalle schicken.

### Chunks und Aufgaben passen zum Alltag zuerst

Feste Wendungen werden schon von Anfänger:innen schneller und fehlerfreier verarbeitet ([IRAL 2022](https://www.degruyterbrill.com/document/doi/10.1515/iral-2022-0005/html)). Ihr Gebrauch hängt mit Flüssigkeit zusammen. Wie man sie am besten unterrichtet, ist aber offen, und bloßes Bewusstmachen reicht nicht ([Boers & Lindstromberg, zitiert in TESL Canada Journal](https://teslcanadajournal.ca/index.php/tesl/article/download/1271/1106)). Aufgabenbasiertes Lernen (TBLT) wirkt mittelstark. Nach einer Reanalyse liegt der Effekt bei **g ≈ 0,61** statt der ursprünglich berichteten d = 0,93 ([CASLAR 2025](https://www.degruyterbrill.com/document/doi/10.1515/caslar-2025-2003/html)). Belege dafür, dass App-Rollenspiele in echte Begegnungen übertragen werden, fehlen. Es spricht viel dafür, Lektionen um Szenarien herum zu bauen statt um reine Wortfelder. Das Lernen eng verwandter Wörter gleichzeitig (etwa alle Körperteile) kann zu Interferenz führen. Die Befunde dazu sind gemischt ([Healy et al. 2025](https://www.mdpi.com/2076-328X/15/5/692)).

### Hören und Aussprache: Sprachausgabe reicht als Basis, Nachsprechen ist billig und wirksam

Moderne Sprachausgabe (TTS) wird als ähnlich verständlich, aber weniger natürlich als menschliche Stimmen bewertet. Die Lernergebnisse waren in kleinen Studien vergleichbar ([Bione & Cardoso 2020](https://www.lltjournal.org/item-detail/944/)). Aussprachefeedback per Spracherkennung wirkt mit **g = 0,69**, vor allem bei einzelnen Lauten und mit expliziter Korrektur ([Ngo, Chen & Lai, ReCALL](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D)). Browser-Spracherkennung schickt Audio aber meist an einen Server und widerspricht damit dem Datenschutzprinzip. Shadowing, also Hören und sofort Nachsprechen, verbessert laut einem systematischen Review Verständlichkeit, Flüssigkeit und Prosodie ([Oxford ORA 2024](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)). Es braucht keine Technik außer Audio.

### Lernen unter Stress und mit wenig Zeit

PTBS und Belastungen nach der Migration gehen mit schlechterem Arbeitsgedächtnis, schwächerer Aufmerksamkeit und langsamerem Spracherwerb einher ([PMC5328389](https://pmc.ncbi.nlm.nih.gov/articles/PMC5328389)). Die Wirkung läuft vermutlich in beide Richtungen. Bei afghanischen Geflüchteten in Wien war unter allen Belastungsfaktoren nur „Spracherwerb und Sprachbarrieren“ in der CPTSD-Gruppe signifikant erhöht ([Schiess-Jokanovic et al. 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8654416/)). Bei Ukrainer:innen in Deutschland hängen schlechtere Gesundheit, höheres Alter und für Frauen ein Kind unter 3 Jahren mit schwächeren Deutschkenntnissen zusammen ([IAB-FB 5/2025](https://doku.iab.de/forschungsbericht/2025/fb0525en.pdf)). Für die Kernnutzerin heißt das: kurze Einheiten, wenige neue Wörter pro Lektion, hohe Erfolgsquoten und jederzeit Abbrechen ohne Verlust. Für eine optimale Sitzungsdauer oder Zahl neuer Wörter gibt es **keine belastbare Zahl**. Die Werte 2–5 bzw. 10 Minuten und 5–10 neue Einheiten sind Heuristiken. Studien zu mobilem Sprachenlernen zeigen im Mittel moderate Effekte (**0,55** laut [Sung et al. 2015](https://scholar.lib.ntnu.edu.tw/en/publications/how-effective-are-mobile-devices-for-language-learning-a-meta-ana-2/)). Sie leiden aber unter starkem Publikationsbias ([Burston & Giannakou 2021](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/4FE89DA5D55A233B4E34650E96FADB9D/S0958344021000240a.pdf/mall-language-learning-outcomes-a-comprehensive-meta-analysis-1994-2019.pdf)). Lernende und Anbieter bewerten **blended und begleitetes** Lernen am besten ([JRC/Colucci et al.](https://publications.jrc.ec.europa.eu/repository/handle/JRC106146)). „Andere Deutschkurse“, darunter kurze Online-Kurse, hängen schwächer mit dem Lernerfolg zusammen als der Integrationskurs ([IAB-FB 5/2025](https://doku.iab.de/forschungsbericht/2025/fb0525en.pdf)). Die App sollte den Kurs also ergänzen, nicht ersetzen.

### Typische Schwierigkeiten ukrainischsprachiger Lernender

Eine Handreichung der Berliner Senatsverwaltung, die Ukrainisch und Deutsch kontrastiv vergleicht, nennt die Stolpersteine genau ([Gagarina & Pchelintseva 2022](https://chdtu.edu.ua/media/k2/attachments/Handreichung_Das_Ukrainische_Sprachbetrachtung_druck_(1)_1.pdf)). Ukrainisch hat **keine Artikel** und markiert Kasus über Endungen (7 Fälle). Das grammatische Geschlecht lässt sich meist an der Endung ablesen. Deshalb hilft die Erstsprache beim oft willkürlichen *der/die/das* gar nicht. Die **Wortstellung ist frei** und folgt der Informationsstruktur. Die Verbzweitstellung und das Verb am Ende des Nebensatzes sind daher neu. Ukrainisch kennt **keinen Unterschied zwischen langen und kurzen Vokalen**, sodass Paare wie *kämen/kämmen* schwer zu hören und zu sprechen sind. Hinzu kommen die lateinische Schrift, eine weniger lautgetreue Rechtschreibung, viele Komposita und ein Aspektsystem, das im Deutschen fehlt. Als Anker gibt es rund 1.000 deutsche Lehnwörter (*dach*, *jarmarok*). Auch bei russischsprachigen Lernenden gelten Artikel als hartnäckige Fehlerquelle ([Böttger, Uni Hamburg](https://ediss.sub.uni-hamburg.de/bitstream/ediss/2054/1/Boettger.pdf)). Englisch als Brückensprache ist sinnvoll: **19 % berichten gutes oder sehr gutes Englisch, weitere 22 % mittleres** ([IAB-FB 5/2025](https://doku.iab.de/forschungsbericht/2025/fb0525en.pdf)). Wichtig ist eine Einschränkung: Das alles ist kontrastive Linguistik. Eine Fehlerkorpus-Studie mit erwachsenen ukrainischen Geflüchteten wurde nicht gefunden.

| Kernbefund | Evidenzstärke |
|---|---|
| Verteiltes Üben und Abruf-Übungen sind die wirksamsten Techniken | stark |
| Art des Spacings (erweiternd/gleich) und Algorithmus (Leitner/SM-2/FSRS) sind zweitrangig für Lernerfolg | mittel (FSRS: stark für Vorhersage, Lerneffekt unbelegt) |
| Produktive Übungen nötig für produktives Können; Apps entwickeln Sprechen schwach | mittel |
| Chunks werden schneller verarbeitet; beste Vermittlungsmethode unklar | mittel / schwach |
| TBLT wirkt mittelstark (g ≈ 0,6); Transfer von App-Rollenspielen unbelegt | mittel |
| TTS als Basis ausreichend; Shadowing hilft Verständlichkeit/Flüssigkeit | schwach–mittel |
| Trauma/Stress verlangsamt Spracherwerb (wechselseitig) | mittel (Zusammenhang), schwach (Kausalität) |
| Ukrainisch-Deutsch-Kontraste: Artikel/Genus, V2/Verbletzt, Vokallänge, Schrift | mittel (kontrastive Analyse, keine Lernerstudien) |
| App als Ergänzung zum Kurs („blended“) | mittel–stark (korrelativ) |

---

## 3. Gamification und Motivation

### Punkte bezahlen, statt zu motivieren

Eine Meta-Analyse über 128 Experimente zeigt: Erwartbare Belohnungen, die an Aufgaben geknüpft sind, **senken die intrinsische Motivation (d = −0,28 bis −0,40)**. Bei Kindern ist der Effekt stärker als bei Erwachsenen. Verbales, informierendes Lob wirkt bei Erwachsenen dagegen eher förderlich ([Deci, Koestner & Ryan 1999](https://pubmed.ncbi.nlm.nih.gov/10589297/)). In einem Experiment mit Erwachsenen steigerten Punkte, Level und Ranglisten nur die *Menge* der Arbeit, nicht die intrinsische Motivation oder das Kompetenzerleben ([Mekler et al. 2017](https://glassmanlab.seas.harvard.edu/annotated_works/mekler17.pdf)). In einem Hochschulkurs mit Badges und Rangliste sanken Motivation und Prüfungsleistung sogar stärker als in der Kontrollgruppe ([Hanus & Fox 2015](https://dblp.org/rec/journals/ce/HanusF15)). Über alle Studien hinweg hat Gamification kleine bis mittlere Effekte. Am robustesten ist der kognitive Effekt (**g = 0,49**), motivationale (g = 0,36) und Verhaltenseffekte (g = 0,25) sind instabiler. Rahmengeschichten und Kooperation erweisen sich als wirksame Moderatoren ([Sailer & Homner 2020](https://link.springer.com/article/10.1007/s10648-019-09498-w)). Speziell für erwachsene Sprachlernende in Apps fehlt eine Meta-Analyse.

### Streaks steigern die Rückkehr, nicht das Lernen

Duolingos eigene Daten zeigen, dass Streaks die Rückkehrquote erhöhen. Eine 7-Tage-Streak geht mit einer **2,4-fach** höheren Wahrscheinlichkeit einher, am nächsten Tag zurückzukommen. Nachdem die Hürde auf „eine Lektion reicht“ gesenkt wurde, stieg die Day-14-Retention um 3,3 % ([Duolingo Blog](https://blog.duolingo.com/improving-the-streak)). Das sind Firmenangaben zur Bindung, nicht zum Lernerfolg. Eine qualitative Analyse von neun Jahren Forenbeiträgen beschreibt „Gamification Misuse“: Nutzende fixieren sich auf das Spielsystem statt auf das Lernen ([Hadi Mogavi et al. 2022](https://arxiv.org/abs/2203.16175)). Eine andere Analyse findet manipulative Muster wie übermäßige Benachrichtigungen und emotional aufgeladene Bilder ([Castro & Valença 2025](https://deceptive.design/articles/teaching-or-manipulating-on-the-adoption-of-bright-and-deceptive-patterns-by-duolingo)). Gut gestützt ist das Prinzip „Slack“. Ziele mit kleinen Notreserven halten Menschen nach einem verpassten Tag eher bei der Stange, weil Scheitern sich wie Fortschritt anfühlt ([Sharif & Shu](https://anderson-review.ucla.edu/emergency-reserves/)). Für diese Zielgruppe folgt daraus: **ein kumulativer Zähler, der nie verfällt** („Tage mit Deutsch: 23“), passt besser als jede verlierbare Streak.

### Was trägt: Wenn-dann-Pläne, Selbstmitgefühl, Can-do

Den stärksten Beleg haben **Wenn-dann-Pläne** („Wenn ich im Wartezimmer sitze, mache ich eine Lektion“). Laut einer Meta-Analyse über 94 Tests hatten sie den Effekt **d = 0,65** auf die Zielerreichung ([Gollwitzer & Sheeran 2006](https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f)). Selbstmitfühlende Rückmeldung nach Fehlern führte in vier Experimenten zu mehr Lernaufwand und weniger wiederholten Fehlern als Selbstwert-Ermutigung ([Breines & Chen 2012](https://pubmed.ncbi.nlm.nih.gov/22645164/)). Can-do-Beschreibungen („Ich kann einen Arzttermin vereinbaren“) sind im Europäischen Sprachenportfolio Pflicht. Der Europarat empfiehlt sie ausdrücklich für Zielsetzung und Selbsteinschätzung erwachsener Migrant:innen ([Council of Europe, ELP](https://www.coe.int/en/web/lang-migrants/european-language-portfolio-elp-)). Ihre motivierende Wirkung ist allerdings nur in kleinen Schulstudien belegt. Erinnerungen steigern das Engagement moderat (**RR 1,27** in digitalen Gesundheitsinterventionen, [Alkhaldi et al. 2016](https://jmir.org/2016/1/e6)). Ihr Effekt nutzt sich aber ab, und Duolingo arbeitet dagegen mit algorithmischer Variation ([Yancey & Settles 2020](https://research.duolingo.com/papers/yancey.kdd20.pdf)). Echte Web-Push-Nachrichten brauchen einen Server und widersprechen damit dem Prinzip „nichts verlässt das Gerät“. Die Dark-Pattern-Taxonomie von Mathur et al. taugt als Negativ-Checkliste: Dringlichkeit, Confirmshaming und Nagging vermeiden ([Mathur et al. 2019](https://arxiv.org/abs/1907.07032v2)). Rechtlich verbietet Art. 25 DSA manipulative Oberflächen auf Online-Plattformen ([DSA Art. 25](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-25/)). Auf eine nicht-kommerzielle PWA ist er vermutlich nicht anwendbar. Das wurde aber nicht geprüft.

| Kernbefund | Evidenzstärke |
|---|---|
| Erwartbare Belohnungen untergraben intrinsische Motivation; informierendes Feedback fördert | stark |
| Gamification wirkt klein bis mittel, kognitiv am robustesten; Narrativ und Kooperation moderieren | stark (aber kleines k), Sprachlernen: schwach |
| Punkte/Level/Ranglisten steigern Menge, nicht Motivation; Ranglisten riskant | mittel |
| Streaks erhöhen Retention (Firmendaten), fördern Fixierung; „Slack“ hilft nach Rückschlägen | schwach (Streak) / mittel (Slack) |
| Wenn-dann-Pläne | stark |
| Selbstmitfühlende Fehler-Rückmeldung | mittel |
| Can-do-Meilensteine als Motivator | schwach (empirisch), stark (konzeptionell, Europarat) |
| Erinnerungen wirken moderat, nutzen sich ab | mittel |

---

## 4. Integration und Einbürgerung in Deutschland (Stand November 2026)

### Die Meilensteine sind A1 → A2 → B1 und 310 Wissensfragen

Der allgemeine Integrationskurs umfasst weiterhin **600 Unterrichtseinheiten Sprachkurs und 100 Unterrichtseinheiten Orientierungskurs**. Ziel ist B1 ([Migazin, 23.07.2026](https://www.migazin.de/2026/07/23/bund-hebt-zulassungsstopp-fuer-integrationskurse-teilweise-auf/)). Abgeschlossen wird er mit dem **DTZ**: 100 Minuten Hören, Lesen und Schreiben plus etwa 15 Minuten mündliche Paarprüfung ([IntTestV § 3](https://www.gesetze-im-internet.de/inttestv/__3.html)). Prüfungsformate sind unter anderem ein kurzer Brief oder eine E-Mail und ein Gespräch, in dem man gemeinsam etwas plant. Die Tests „Leben in Deutschland“ und Einbürgerungstest nutzen **denselben Katalog mit 310 Fragen** (300 bundesweite plus 10 je Bundesland). Gefragt werden 33 Fragen in 60 Minuten. Für den Integrationskurs reichen 15 richtige Antworten, für die Einbürgerung braucht man **17** ([EinbTestV](https://www.gesetze-im-internet.de/einbtestv/BJNR164900008.html); [BAMF](https://www.bamf.de/EN/Themen/Integration/ZugewanderteTeilnehmende/Integrationskurse/Abschlusspruefung/abschlusspruefung-node.html)). Die Ergebnisse sind ernüchternd: 2025 erreichten nur **55,0 % aller Teilnehmenden B1** im DTZ, bei Erstprüfungen 54,4 % nach 68,9 % im Jahr 2023 ([hib 388/2026](https://www.bundestag.de/presse/hib/kurzmeldungen-1174954); Zahlen aus Suchauszügen, nicht im Volltext geprüft).

### 2026 brachte einen Zulassungsstopp und eine teilweise Öffnung

Laut BAMF-Rundschreiben vom 9. Februar 2026 sollten Anträge auf freiwillige Teilnahme abgelehnt werden. Betroffen waren schätzungsweise **129.500 Menschen**, darunter Geflüchtete aus der Ukraine ([taz](https://taz.de/Bundesamt-blockiert-Zulassung/!6153153/)). Das Budget sank von etwa 1,24 Mrd. Euro (2024) auf geplante rund 600 Mio. Euro für 2026 ([Migazin](https://www.migazin.de/2026/07/23/bund-hebt-zulassungsstopp-fuer-integrationskurse-teilweise-auf/)). Seit der Sechsten Änderungsverordnung zur Integrationskursverordnung (in Kraft 28.07.2026) gehören Personen mit **§ 24 AufenthG wieder zu den vorrangigen Gruppen**. Zugelassen werden sie aber nur bei freien Plätzen und vorhandenen Haushaltsmitteln ([BGBl. I 2026 Nr. 218](https://www.recht.bund.de/bgbl/1/2026/218/regelungstext.pdf?__blob=publicationFile&v=1); [Flüchtlingsrat BW](https://fluechtlingsrat-bw.de/aktuelles/aenderung-der-integrationskursverordnung/)). Auch die Berufssprachkurse wurden gekürzt und 2026 umgebaut. Für Kurse ab dem 01.10.2026 sinkt die Höchstzahl bestimmter Kurse von 600 auf 500 Unterrichtseinheiten ([BAG Arbeit](https://www.bagarbeit.de/wp-content/uploads/2026/05/TRS_BSK_09_26_Anpassung-max-UE.pdf)). Wartezeiten und Unsicherheit werden damit zum Normalfall. Genau dort hat eine Brücken-App ihren Wert.

### Einbürgerung: 5 Jahre, B1, Test, keine Turbo-Option mehr

Seit dem **30. Oktober 2025** gilt einheitlich: frühestens nach **5 Jahren** rechtmäßigem gewöhnlichem Aufenthalt. Die Einbürgerung nach 3 Jahren mit besonderen Integrationsleistungen ist abgeschafft ([Bundesregierung](https://www.bundesregierung.de/breg-de/aktuelles/kabinett-einbuergerung-2350620)). § 10 StAG verlangt unter anderem Deutsch auf **B1**, Kenntnisse der Rechts- und Gesellschaftsordnung (in der Regel durch den Einbürgerungstest nachgewiesen), Lebensunterhalt ohne SGB II/XII und Bekenntnisse zur freiheitlichen demokratischen Grundordnung und zur besonderen historischen Verantwortung Deutschlands ([StAG § 10](https://www.gesetze-im-internet.de/stag/__10.html)). Für die Niederlassungserlaubnis gelten B1 und Grundkenntnisse über das Integrationskurs-Zertifikat als nachgewiesen ([AufenthG § 9](https://www.gesetze-im-internet.de/aufenthg_2004/__9.html)). Eine Falle: Die BAMF-Seite nennt noch die veraltete Verkürzung „von 8 auf 7 Jahre“. Die App darf solche Angaben nicht übernehmen.

### Ukrainer:innen: der Status ist gesichert, die Zukunft offen

In Deutschland gelten § 24-Titel per Verordnung automatisch **bis 4. März 2027** ([UkraineAufenthFGV](https://www.gesetze-im-internet.de/ukraineaufenthfgv/BJNR14E0A0023.html); [Integrationsbeauftragte](https://www.bundesregierung.de/ib-de/ich-moechte-mehr-wissen-ueber/flucht-und-asyl/aufenthaltstitel-verlaengern-sich-erneut-automatisch-um-ein-jahr-bis-zum-4-maerz-2027-2266260)). Die EU hat den vorübergehenden Schutz bis **4. März 2028** verlängert ([EEAS](https://www.eeas.europa.eu/delegations/ukraine/eu-countries-agree-extend-temporary-protection-those-fleeing-ukraine-until-march-2028_en)). Eine deutsche Umsetzung dieser Verlängerung wurde nicht gefunden. Einen direkten Weg von § 24 zur Niederlassungserlaubnis gibt es nicht. Üblich ist der Wechsel etwa in einen Fachkräftetitel ([asyl.net](https://www.asyl.net/view/gefluechtete-aus-der-ukraine-mit-voruebergehendem-schutz-moeglichkeiten-der-aufenthaltsverfestigung)). Der **Rechtskreiswechsel** sieht für Ankünfte ab dem 1.4.2025 Leistungen nach dem Asylbewerberleistungsgesetz statt Bürgergeld bzw. Grundsicherung vor. Er war am 29.07.2026 noch nicht beschlossen ([Städte- und Gemeindebund NRW](https://kommunen.nrw/themen/migration-und-integration/aktueller-stand-leistungsrechtsanpassungsgesetz-rechtskreiswechsel-ukrainer/)). Der Stand im November 2026 ist unklar.

### Bedarfe und Angebotslücken

Die Bedarfe sind gut belegt. **78 %** der Ukrainer:innen kamen ohne Deutschkenntnisse. Ende 2023 schätzten nur **52 %** ihr Deutsch als mindestens „ausreichend“ ein. Bei den 3- bis 6-Jährigen lag die Kita-Quote rund 15 Prozentpunkte unter dem deutschen Schnitt. **73 %** wünschen sich mehr Information und Unterstützung zur Anerkennung von Abschlüssen, und **94 %** der Nicht-Erwerbstätigen wollen arbeiten ([DIW](https://www.diw.de/de/diw_01.c.938957.de/ukrainische_gefluechtete_in_deutschland__teilhabe_waechst__doch_viele_huerden_bleiben.html)). Gut **69 %** der späteren Ankunftskohorte wollen bleiben ([IAB-FB 5/2025](https://doku.iab.de/forschungsbericht/2025/fb0525en.pdf)). Persönliche Netzwerke vermitteln 51 % der Jobs und die meisten Privatwohnungen. Ausländerbehörden sind überlastet: Laut Bertelsmann-Studie leiden sie unter Belastung, Doppelarbeit und schleppender Digitalisierung ([Bertelsmann Stiftung](https://www.bertelsmann-stiftung.de/de/unsere-projekte/migration-fair-gestalten/projektnachrichten/studie-auslaenderbehoerden-zwischen-anspruch-und-alltag)), und Termine gibt es oft nur online. Die vorhandenen Angebote teilen sich in zwei Lager:

| Angebot | Sprachtraining | System-Orientierung | Ukrainisch | Offline | Ohne Account |
|---|---|---|---|---|---|
| [vhs-Lernportal](https://epale.ec.europa.eu/de/resource-centre/content/vhs-lernportal-alle-kurse-und-apps) | ja (A1–B1, Curriculum) | kaum | nicht bestätigt | ja (Apps) | nein |
| [DW Nicos Weg](https://learngerman.dw.com/uk/overview) | ja (A1–B1) | kaum | ja (A1/A2) | nicht belegt | ja |
| [Ankommen](https://www.bpb.de/lernen/digitale-bildung/werkstatt/231970/orientierungshilfe-bei-praktischen-fragen-die-ankommen-app/) (2016) | ja | ja (asylzentriert) | nein | ja | ja |
| [Germany4Ukraine](https://www.germany4ukraine.de/EN/deutschkurs-fuer-ukrainer/deutsch-lernen/seite_node.html) | nein (Links) | ja | ja | teils | ja |
| [Integreat](https://integreat-app.de/en/our-solution/) | nein | ja (kommunal) | je Kommune | ja | ja |
| [Babbel für Ukrainer:innen](https://support.babbel.com/hc/en-gb/articles/4985331352980-Courses-for-Ukrainian-refugees) | ja | nein | ja | – | nein |

Kein gefundenes Angebot verbindet Szenario-Training für Ausländerbehörde, Jobcenter, Arzt, Vermieter und Kita mit dem nötigen Hintergrundwissen, ukrainischen Erklärungen, Offline-Nutzung und ohne Account. Auch „Brief verstehen“ auf Ukrainisch fehlt.

| Kernbefund | Evidenzstärke |
|---|---|
| Integrationskurs 600+100 UE, Ziel B1; DTZ-Format; 310-Fragen-Katalog, 15/17 richtige | stark (Gesetz/Verordnung, BAMF) |
| Zulassungsstopp 2026, § 24 seit 28.07.2026 wieder vorrangig (nur bei freien Plätzen/Mitteln) | stark (BGBl.) / mittel (Presse zur Praxis) |
| Einbürgerung: 5 Jahre, B1, Test 17/33; 3-Jahres-Regel abgeschafft seit 30.10.2025 | stark (StAG, Bundesregierung) |
| § 24 in DE bis 4.3.2027; EU bis 4.3.2028; deutsche Umsetzung offen | stark / unklar |
| Rechtskreiswechsel: Stand Ende 2026 unklar | schwach (letzter Beleg Juli 2026) |
| Bedarfe: ~48 % ohne „ausreichendes“ Deutsch, Kita-Lücke, 73 % Anerkennungs-Infobedarf | stark (repräsentatives Panel, Daten 2023) |
| Lücke: Sprachtraining + Orientierung + Ukrainisch + offline + ohne Account | mittel (Marktsichtung, keine Nutzerbefragung) |

---

## Empfehlungen für Deutsch Start

Die Empfehlungen ergeben sich aus den Befunden oben. Die Priorität richtet sich nach Nutzen, Evidenz und Aufwand für eine kleine PWA.

### Sofort

**1. Ein „Sprechen“-Schritt in jede Lektion und jeden Dialog (Übungen, Dialoge).** Nach „Satz bauen“ und in den Rollenspielen kommt ein Schritt „Anhören, laut nachsprechen, aufdecken, selbst bewerten (gewusst / fast / noch nicht)“. Er braucht keine Spracherkennung, funktioniert offline und schließt die am besten dokumentierte Lücke von Apps, das Sprechen. Die Leitner-Wiederholung sollte Wörter erst nach einem produktiven Abruf in hohe Fächer befördern, nicht nach Multiple Choice allein. *(Evidenz: mittel–stark)*

**2. Wiederholung ohne Strafe absichern (Wiederholung/Leitner).** Verpasste Tage verschieben fällige Karten nur, sie dürfen nicht zu einem Berg werden. Bei Rückkehr: „Willkommen zurück, 12 Sätze sind bereit“ mit einer kleinen, leichten Wiederholungsrunde. Wiederholungen mit neuem Stoff mischen und neue Einheiten pro Lektion auf etwa 5–10 begrenzen. Das Leitner-System beibehalten. FSRS ist eine Verfeinerung, keine Pflicht. *(stark für Spacing; schwach für die Zahlen)*

**3. Fehler-Feedback und Farben prüfen (Design, grünes Theme, Hell/Dunkel).** Richtig und falsch nie nur über Grün und Rot zeigen, sondern mit Icon und Text („Fast! Richtig ist: …“ plus Audio). Den Grünton in beiden Themes gegen 4,5:1 bzw. 3:1 prüfen. Deutsche Textstellen mit `lang="de"` auszeichnen, `prefers-reduced-motion` respektieren, eine Aufgabe pro Bildschirm ohne Scrollen ab 320 px. *(stark, WCAG)*

**4. Vertrauen sichtbar machen (Start/Einstellungen, Wissensdatenbank).** Ein Satz auf Ukrainisch und Englisch: „Kein Konto. Nichts verlässt dein Handy. Wir sind keine Behörde.“ Dazu eine ehrliche „Über“-Seite und das `asOf`-Datum bei jedem Wissensartikel prominent anzeigen. *(mittel)*

**5. Die 11 Wissensartikel auf den Stand November 2026 prüfen (Wissensdatenbank).** Im Fokus stehen die veränderlichen Punkte: Zugang zum Integrationskurs (2026 eingeschränkt, § 24 vorrangig), Gültigkeit von § 24 (DE bis 4.3.2027, EU bis 4.3.2028), Leistungen (Rechtskreiswechsel offen; keine Beträge nennen, an Jobcenter oder Sozialamt verweisen) und Einbürgerung (5 Jahre, B1, Test 17/33, keine 3-Jahres-Regel). Veraltete Angaben wie „7/8 Jahre“ oder „Turbo nach 3 Jahren“ ausschließen. *(stark)*

**6. Kontrastive Mini-Erklärungen auf Ukrainisch und Englisch in den Kurs aufnehmen (Kurs, Satz bauen).** Drei kurze Hinweise, an den Stellen, wo sie zuerst gebraucht werden: „Deutsch hat Artikel, lerne jedes Nomen mit der/die/das“ (Artikel farblich codieren), „Das Verb steht an zweiter Stelle“ und später „Im Nebensatz geht das Verb ans Ende“. Satz-bauen-Übungen gezielt für V2 nutzen. *(mittel)*

**7. Inhalte trauma-sensibel prüfen (alle Module, besonders Notfall & Gesundheit, Behörden).** In Beispielsätzen und Bildern keine Krieg-, Sirenen-, Uniform- oder Fluchtmotive. Behördenszenen sachlich und ermutigend darstellen. Notfallsätze bleiben, aber zukunftsgerichtet formuliert. *(schwach–mittel, Praxiskonsens)*

### Mittelfristig

**8. Can-do-Meilensteine und kumulative Zähler statt Punkte (Kurs, Start).** Pro Lektion bzw. Dialog ein Satz wie „Ich kann einen Arzttermin vereinbaren“, als Inhaltsdaten mit stabiler `id`, `uk`/`en` und Prüfung durch `check-content`. Optional „Habe ich im echten Leben benutzt“. Dazu „Tage mit Deutsch: N“ als Zähler, der nie zurückgesetzt wird. Keine XP, keine Ranglisten, keine Belohnungswährung. Die Speicherstruktur versioniert erweitern und migrieren. *(stark gegen Belohnungen; schwach–mittel für Can-do)*

**9. Optionaler Wenn-dann-Plan beim Start und Erinnerungen ohne Server.** „Wann passt Deutsch in deinen Tag?“ mit Vorschlägen wie im Bus, im Wartezimmer oder nach dem Kaffee, nur lokal gespeichert. Dazu ein Hinweis beim Öffnen der App und optional ein .ics-Export für den eigenen Kalender. Standardmäßig aus und nie schuldbasiert. *(stark für Wenn-dann-Pläne)*

**10. Neue Szenarien nach realem Bedarf (Kurs, Dialoge, Sofort-Hilfe).** Priorität für ukrainische Mütter: **Kita und Schule** (Anmeldung, Krankmeldung, Elterngespräch), **Kinderarzt**, **Jobcenter und Ausländerbehörde** (Online-Termin, Nachfragen, Formulare), **Arbeit und Anerkennung**, **Nachbarn und Small Talk** (Netzwerke führen zu Wohnung und Job). Chunks als eigene Lerneinheiten mit Slot-Variation („Ich brauche **einen Termin / ein Formular / eine Bescheinigung**“). Passende Sätze auch in die Sofort-Hilfe übernehmen. *(mittel)*

**11. „Brief verstehen“ und DTZ-nahe Formate (Wissensdatenbank, Übungen).** Typische Behördenbriefe Schritt für Schritt auf Ukrainisch und Englisch erklären. Kurze Übungen „E-Mail schreiben“ (Termin absagen, um etwas bitten) und Dialoge im Format „gemeinsam etwas planen“ ergänzen. Das füllt eine Marktlücke und bereitet zugleich auf den DTZ vor. *(stark für Prüfungsformat; mittel für Lücke)*

**12. Optionaler Einstieg „Lateinische Schrift und deutsche Laute“ (neues Startmodul vor Erste Schritte).** Behandelt verwechselbare Buchstaben (р/r, н/n, в/v, с/s), *sch, ch, ei/ie, ä/ö/ü, ß* und Vokallänge mit Minimalpaaren im Hören-Übungstyp. *(mittel)*

**13. Reale Mini-Missionen und Offline-Teilen.** Nach Lektionen Vorschläge wie „Probier diesen Satz diese Woche in der Apotheke“. Dazu eine „Zeig, was du kannst“-Liste oder ein Spickzettel über `navigator.share` für Lehrkraft, Tandem oder Arzttermin. Ein Dialog-Rollenspiel kann auch mit einer echten Person gespielt werden. *(mittel, Kooperation als Moderator)*

**14. Verbreitung über Messenger und Kurse.** Prüfen, ob die App im In-App-Browser von Telegram, WhatsApp und Viber läuft. Ein gutes Link-Vorschaubild anlegen und den Status „offline bereit“ anzeigen. Die App in Integrationskursen und Beratungsstellen als Begleitmaterial anbieten, mit A1/A2-Kennzeichnung der Module. *(mittel)*

### Später

**15. Vorbereitung auf „Leben in Deutschland“ und Einbürgerungstest.** Ein Übungsmodus mit dem 310er-Katalog und Erklärungen auf Ukrainisch und Englisch deckt beide Tests ab. Vorher die Nutzungsrechte am BAMF-Katalog und die aktuelle Fassung von Anlage 1 EinbTestV klären. Die Wissensdatenbank thematisch an den Orientierungskurs anlehnen (Grundgesetz, Föderalismus, Geschichte, Sozialstaat). *(stark für Bedarf)*

**16. Bis B1 erweitern, aber nicht duplizieren.** DTZ-nahe Aufgaben bis B1 ergänzen. Für vollständige A1–B1-Curricula auf vhs-Lernportal und DW verlinken. *(mittel)*

**17. Echte Audioaufnahmen und mehrere Stimmen (Hören).** Sie ergänzen die Sprachausgabe und bringen Natürlichkeit und Stimmvielfalt (HVPT-Gedanke). Langsame Wiedergabe. Audio nur bei Bedarf cachen, damit das Bundle klein bleibt. *(schwach–mittel)*

**18. Weitere Erklärsprachen mit RTL.** Vorbereiten mit CSS Logical Properties, `dir` und `lang` pro Container, Sprachwahl in Eigenbezeichnung und ohne Flaggen sowie Screenshot-Tests durch Muttersprachler:innen. Für gering literalisierte Gruppen braucht es ein audio-first-Design, das über reine Inhaltsdateien hinausgeht. Russisch nur auf ausdrücklichen Wunsch der Zielgruppe. *(stark für Standards)*

**19. Aussprachefeedback per Spracherkennung nur lokal und opt-in.** Es wirkt (g = 0,69), aber nur, wenn eine Erkennung auf dem Gerät ohne Server verfügbar ist. *(mittel)*

**20. Ko-Design statt Analytics.** Regelmäßige Gespräche mit Testnutzer:innen und optional anonymes Feedback, das die Nutzerin selbst aktiv abschickt. Feste Review-Termine für `asOf`. Ukrainische Texte muttersprachlich gegenlesen. *(mittel)*

---

## Offene Fragen und Unsicherheiten

- **Rechtskreiswechsel:** Ob das Leistungsrechtsanpassungsgesetz zwischen August und November 2026 beschlossen wurde oder in Kraft ist, ist unbekannt (letzter Beleg: 29.07.2026).
- **§ 24 nach März 2027:** Die EU hat bis 4.3.2028 verlängert. Eine deutsche Fortgeltungsverordnung über 2027 hinaus wurde nicht gefunden.
- **Integrationskurs 2027:** Budget und Zulassungspraxis für 2027 sind offen. Ob Wiederholer-Stunden (300 UE) noch gelten, ist widersprüchlich belegt.
- **Mehrstaatigkeit und Anrechnung der § 24-Zeit** auf die 5 Jahre: In Fachquellen bejaht, aber nicht am Gesetzestext geprüft.
- **Nutzungsrechte** am BAMF-Fragenkatalog und mögliche Katalogänderungen seit 2024 sind ungeklärt.
- **Wirksamkeit für die Zielgruppe:** Es gibt keine Studie zu App-Lernen ukrainischer Geflüchteter in Deutschland, keine Fehlerkorpus-Studie Ukrainisch → Deutsch und keine belegten Werte für optimale Sitzungsdauer oder Zahl neuer Wörter.
- **Transfer:** Ob Rollenspiele in der App in echte Gespräche beim Amt oder Arzt übertragen werden, ist unbelegt. Der Erfolg lässt sich ohne Tracking nur über Gespräche erfassen.
- **Geräte:** Es gibt keine aktuellen Daten zu Android-Versionen und verfügbaren deutschen TTS-Stimmen auf den Geräten der Zielgruppe.
- **Präferenz Ukrainisch vs. Russisch** als Oberflächensprache ist nicht erhoben.
- **Methodischer Vorbehalt:** Mehrere Quellen (u. a. Steinbrink et al., Medhi et al., IAB-Kurzbericht 3/2026, DTZ-Quoten) wurden nur über Abstracts oder Suchauszüge ausgewertet. Vor öffentlicher Verwendung exakter Zahlen sollten die Originale geprüft werden.

---

## Quellenverzeichnis

**Design und UX**
- Medhi et al. (2011): Designing Mobile Interfaces for Novice and Low-Literacy Users – https://www.microsoft.com/en-us/research/wp-content/uploads/2016/02/ToCHI2711_Medhi.pdf
- Knoche et al.: Text is not the enemy – https://vbn.aau.dk/ws/files/309756266/TextIsNotTheEnemy_NUI_Workshop.pdf
- Chaudry et al. (CHI) – https://www2.seas.gwu.edu/~simha/research/jen-chi.pdf
- Chen et al. (2022): Trauma-Informed Computing – https://par.nsf.gov/servlets/purl/10347453
- Chayn/Orbits: Design principles for trauma-informed technology – https://medium.com/orbiting/stopping-abuse-design-principles-for-creating-trauma-informed-technology-for-tackling-ed12bef494
- Steinbrink et al. (2021): Digital Privacy Perception of Asylum Seekers – https://webcf.waybackmachine.org/web/20220626224835/https://www.peasec.de/paper/2021/2021_SteinbrinkReichertMendeReuter_DigitalPrivacyPerceptionAsylumSeekers_CSCW.pdf
- Steinbrink, Guntrum & Reuter (2025), CSCW – https://www.peasec.de/paper/2025/2025_SteinbrinkGuntrumReuter_Ukraine_CSCW.pdf
- ECPMF Report (2023) – https://www.ecpmf.eu/wp-content/uploads/2023/12/Report-EN.pdf
- TUM: Information Platform for Refugees (Integreat) – https://cs.cit.tum.de/bpm/krcmar/research/current-projects/information-platform-for-refugees
- Integreat-Studie – https://integreat-app.de/en/study-examines-the-use-of-the-integreat-digital-integration-platform-in-germany/
- IRC: Impact of Signpost – https://www.rescue.org/article/impact-signpost-bridging-information-gap-people-crisis
- UNHCR Innovation – https://www.unhcr.org/innovation/?p=28432
- Stiftung Warentest: Apps zum Deutschlernen – https://www.test.de/Apps-zum-Deutschlernen-Nur-zwei-von-zwoelf-empfehlenswert-4989440-5000078/detail/2016503000!1/
- W3C WCAG 2.2 Understanding: 1.4.1 https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html · 1.4.3 https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html · 1.4.10 https://www.w3.org/WAI/WCAG22/Understanding/reflow.html · 1.4.11 https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html · 2.5.5 https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html · 3.1.2 https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html
- Material Design: Bidirectionality – https://m2.material.io/go/design-bidirectionality
- Apple HIG: Right to left – https://developer.apple.com/design/human-interface-guidelines/right-to-left
- Microsoft Globalization: Mirroring – https://learn.microsoft.com/en-us/globalization/input/mirroring

**Lernmethoden und Spracherwerb**
- Dunlosky et al. (2013), APS – https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html
- Rowland (2014) – https://pubmed.ncbi.nlm.nih.gov/25150680/
- Nakata (2015), SSLA – https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-expanding-and-equal-spacing-on-second-language-vocabulary-learning/D1D796306985C52F9BE7A1200AC50DB9
- Expertium: SRS-Benchmark – https://expertium.github.io/Benchmark.html
- Yanagisawa (2016) – https://www.jstage.jst.go.jp/article/katejournal/30/0/30_11/_article
- Nakata (2016), IRAL – https://www.degruyterbrill.com/document/doi/10.1515/iral-2015-0022/html?lang=en
- Webb (2005), SSLA – https://cambridge.org/core/journals/studies-in-second-language-acquisition/article/receptive-and-productive-vocabulary-learning-the-effects-of-reading-and-writing-on-word-knowledge/DDF362AE7B13D1949B1CD591DA2F3414
- Chunk-Verarbeitung (IRAL 2022) – https://www.degruyterbrill.com/document/doi/10.1515/iral-2022-0005/html
- TESL Canada Journal (zu Boers & Lindstromberg) – https://teslcanadajournal.ca/index.php/tesl/article/download/1271/1106
- TBLT-Reanalyse (CASLAR 2025) – https://www.degruyterbrill.com/document/doi/10.1515/caslar-2025-2003/html
- Healy et al. (2025) – https://www.mdpi.com/2076-328X/15/5/692
- Sung, Chang & Yang (2015) – https://scholar.lib.ntnu.edu.tw/en/publications/how-effective-are-mobile-devices-for-language-learning-a-meta-ana-2/
- Burston & Giannakou (2021) – https://www.cambridge.org/core/services/aop-cambridge-core/content/view/4FE89DA5D55A233B4E34650E96FADB9D/S0958344021000240a.pdf/mall-language-learning-outcomes-a-comprehensive-meta-analysis-1994-2019.pdf
- Loewen et al. (2019) – https://www.cambridge.org/core/journals/recall/article/abs/mobileassisted-language-learning-a-duolingo-case-study/A4D7C8F71782A37D258C19F357DDBCBE
- Jiang et al. (2021) – https://experts.nau.edu/en/publications/evaluating-the-reading-and-listening-outcomes-of-beginning-level-/
- Bione & Cardoso (2020) – https://www.lltjournal.org/item-detail/944/
- Ngo, Chen & Lai: ASR-Meta-Analyse – https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D
- Shadowing-Review (Oxford 2024) – https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2
- ReCALL-Editorial (2025): Migrants and refugees' digital literacies – https://www.cambridge.org/core/services/aop-cambridge-core/content/view/F373D75688968D971D032038D635D5D2/S0958344025000047a.pdf/migrants-and-refugees-digital-literacies-in-life-and-language-learning.pdf
- JRC/Colucci et al. (2017) – https://publications.jrc.ec.europa.eu/repository/handle/JRC106146
- Schiess-Jokanovic et al. (2021) – https://pmc.ncbi.nlm.nih.gov/articles/PMC8654416/
- PTBS und Kognition – https://pmc.ncbi.nlm.nih.gov/articles/PMC5328389
- Gagarina & Pchelintseva (2022): Das Ukrainische – https://chdtu.edu.ua/media/k2/attachments/Handreichung_Das_Ukrainische_Sprachbetrachtung_druck_(1)_1.pdf
- Böttger, Diss. Uni Hamburg – https://ediss.sub.uni-hamburg.de/bitstream/ediss/2054/1/Boettger.pdf

**Gamification und Motivation**
- Deci, Koestner & Ryan (1999) – https://pubmed.ncbi.nlm.nih.gov/10589297/
- Mekler et al. (2017) – https://glassmanlab.seas.harvard.edu/annotated_works/mekler17.pdf
- Hanus & Fox (2015) – https://dblp.org/rec/journals/ce/HanusF15
- Sailer & Homner (2020) – https://link.springer.com/article/10.1007/s10648-019-09498-w
- Duolingo: Improving the streak – https://blog.duolingo.com/improving-the-streak
- Hadi Mogavi et al. (2022) – https://arxiv.org/abs/2203.16175
- Castro & Valença (2025) – https://deceptive.design/articles/teaching-or-manipulating-on-the-adoption-of-bright-and-deceptive-patterns-by-duolingo
- Sharif & Shu: Emergency Reserves – https://anderson-review.ucla.edu/emergency-reserves/
- Gollwitzer & Sheeran (2006) – https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f
- Breines & Chen (2012) – https://pubmed.ncbi.nlm.nih.gov/22645164/
- Council of Europe: European Language Portfolio (LIAM) – https://www.coe.int/en/web/lang-migrants/european-language-portfolio-elp-
- Council of Europe: Language Support for Adult Refugees – https://www.coe.int/en/web/language-support-for-adult-refugees
- Alkhaldi et al. (2016) – https://jmir.org/2016/1/e6
- Yancey & Settles (2020) – https://research.duolingo.com/papers/yancey.kdd20.pdf
- Mathur et al. (2019): Dark Patterns at Scale – https://arxiv.org/abs/1907.07032v2
- DSA Art. 25 – https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-25/

**Integration, Einbürgerung, Bedarfe, Angebote**
- Migazin (23.07.2026): Zulassungsstopp teilweise aufgehoben – https://www.migazin.de/2026/07/23/bund-hebt-zulassungsstopp-fuer-integrationskurse-teilweise-auf/
- taz: Bundesamt blockiert Zulassung – https://taz.de/Bundesamt-blockiert-Zulassung/!6153153/
- BGBl. I 2026 Nr. 218 – https://www.recht.bund.de/bgbl/1/2026/218/regelungstext.pdf?__blob=publicationFile&v=1
- Flüchtlingsrat BW (05.08.2026) – https://fluechtlingsrat-bw.de/aktuelles/aenderung-der-integrationskursverordnung/
- IntTestV § 3 – https://www.gesetze-im-internet.de/inttestv/__3.html
- EinbTestV – https://www.gesetze-im-internet.de/einbtestv/BJNR164900008.html
- BAMF: Abschlussprüfung – https://www.bamf.de/EN/Themen/Integration/ZugewanderteTeilnehmende/Integrationskurse/Abschlusspruefung/abschlusspruefung-node.html
- StAG § 10 – https://www.gesetze-im-internet.de/stag/__10.html
- Bundesregierung (30.10.2025): Einbürgerung – https://www.bundesregierung.de/breg-de/aktuelles/kabinett-einbuergerung-2350620
- AufenthG § 9 – https://www.gesetze-im-internet.de/aufenthg_2004/__9.html
- UkraineAufenthFGV – https://www.gesetze-im-internet.de/ukraineaufenthfgv/BJNR14E0A0023.html
- Integrationsbeauftragte: Verlängerung bis 4.3.2027 – https://www.bundesregierung.de/ib-de/ich-moechte-mehr-wissen-ueber/flucht-und-asyl/aufenthaltstitel-verlaengern-sich-erneut-automatisch-um-ein-jahr-bis-zum-4-maerz-2027-2266260
- EEAS: Verlängerung bis März 2028 – https://www.eeas.europa.eu/delegations/ukraine/eu-countries-agree-extend-temporary-protection-those-fleeing-ukraine-until-march-2028_en
- asyl.net: Aufenthaltsverfestigung – https://www.asyl.net/view/gefluechtete-aus-der-ukraine-mit-voruebergehendem-schutz-moeglichkeiten-der-aufenthaltsverfestigung
- Bundesregierung: Rechtskreiswechsel – https://www.bundesregierung.de/breg-de/aktuelles/kabinett-rechtskreiswechsel-2382474
- Städte- und Gemeindebund NRW (29.07.2026) – https://kommunen.nrw/themen/migration-und-integration/aktueller-stand-leistungsrechtsanpassungsgesetz-rechtskreiswechsel-ukrainer/
- BAG Arbeit TRS BSK 09/26 – https://www.bagarbeit.de/wp-content/uploads/2026/05/TRS_BSK_09_26_Anpassung-max-UE.pdf
- hib 388/2026 (DTZ-Ergebnisse) – https://www.bundestag.de/presse/hib/kurzmeldungen-1174954
- IAB-Forschungsbericht 5/2025 (EN) – https://doku.iab.de/forschungsbericht/2025/fb0525en.pdf
- DIW: Ukrainische Geflüchtete in Deutschland – https://www.diw.de/de/diw_01.c.938957.de/ukrainische_gefluechtete_in_deutschland__teilhabe_waechst__doch_viele_huerden_bleiben.html
- Bertelsmann Stiftung: Ausländerbehörden zwischen Anspruch und Alltag – https://www.bertelsmann-stiftung.de/de/unsere-projekte/migration-fair-gestalten/projektnachrichten/studie-auslaenderbehoerden-zwischen-anspruch-und-alltag
- bpb: Die Ankommen-App – https://www.bpb.de/lernen/digitale-bildung/werkstatt/231970/orientierungshilfe-bei-praktischen-fragen-die-ankommen-app/
- Germany4Ukraine: Deutsch lernen – https://www.germany4ukraine.de/EN/deutschkurs-fuer-ukrainer/deutsch-lernen/seite_node.html
- DW Learn German (Ukrainisch) – https://learngerman.dw.com/uk/overview
- vhs-Lernportal (EPALE) – https://epale.ec.europa.eu/de/resource-centre/content/vhs-lernportal-alle-kurse-und-apps
- Integreat – https://integreat-app.de/en/our-solution/
- Babbel: Courses for Ukrainian refugees – https://support.babbel.com/hc/en-gb/articles/4985331352980-Courses-for-Ukrainian-refugees
