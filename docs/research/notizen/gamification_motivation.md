# Gamification & Motivationsdesign für Lern-Apps (ethisch, ohne Druck)

Kontext: kostenlose PWA, keine Accounts, kein Tracking, keine "Leben", keine Strafen, keine Streak-Verlustangst. Zielgruppe: erwachsene Neuankommende/Geflüchtete unter hohem Alltagsstress.
Evidenz-Kennzeichnung: **[stark]** = Meta-Analyse/mehrere RCTs; **[mittel]** = einzelne Experimente/Feldstudien; **[schwach]** = Firmenblog, Fallstudie, Meinung. **[Kinder/Schule]** markiert Evidenz, die nicht aus Erwachsenenkontexten stammt.

---

## 1. Self-Determination Theory (SDT), Overjustification & extrinsische Belohnungen

### Takeaway
Erwartbare, an Aufgaben gekoppelte Belohnungen untergraben die intrinsische Motivation messbar (d ≈ −0,3 bis −0,4), bei Kindern stärker als bei Erwachsenen. Punkte, Level und Ranglisten wirken in Erwachsenenexperimenten meist als extrinsischer Anreiz: Sie steigern die Menge, aber nicht die intrinsische Motivation oder das Kompetenzerleben. Gamification sollte deshalb Kompetenz (sichtbarer Fortschritt, informatives Feedback) und Autonomie (Wahlfreiheit) stärken, statt zu "bezahlen".

### Cited Findings
- Deci, Koestner & Ryan (1999), Meta-Analyse über 128 Experimente: Belohnungen, die an Beschäftigung, Abschluss oder Leistung gekoppelt sind, senkten die intrinsische Motivation im Free-Choice-Maß signifikant (d = −0,40, −0,36 bzw. −0,28). **[stark]** — [PubMed 10589297](https://pubmed.ncbi.nlm.nih.gov/10589297/); [Volltext PDF](https://depts.washington.edu/techdocs/papers/deciExtrinsicRewardsAndIntrinsicMotivation99.pdf)
- Dieselbe Meta-Analyse: Materielle Belohnungen schadeten **Kindern** stärker als College-Studierenden. Verbales Lob (positives Feedback) wirkte bei Erwachsenen eher förderlich als bei Kindern. **[stark; Alters-Moderator]** — [PubMed 10589297](https://pubmed.ncbi.nlm.nih.gov/10589297/)
- Die Arbeit von 1999 widerspricht ausdrücklich Cameron & Pierce (1994), die den Untergrabungseffekt für minimal hielten. Deci et al. halten diese Analyse für methodisch fehlerhaft, die Frage war also lange umstritten. — [PubMed 10589297](https://pubmed.ncbi.nlm.nih.gov/10589297/)
- Mekler, Brühlmann, Tuch & Opwis (2017), 2×4-Online-Experiment mit Erwachsenen (Bilder verschlagworten): Punkte, Level und Ranglisten erhöhten die **Menge** der Tags signifikant, Level und Ranglisten am stärksten. Auf intrinsische Motivation und Kompetenzerleben hatten sie keinen signifikanten Effekt. Die Autoren deuten die Elemente als extrinsische Anreize, die nur die Leistungsmenge fördern. **[mittel]** — [Mekler et al. 2017 PDF](https://glassmanlab.seas.harvard.edu/annotated_works/mekler17.pdf)
- Hanus & Fox (2015), Längsschnitt mit 71 Studierenden und 4 Messzeitpunkten, Kurs mit Badges, Rangliste und Münzen: Im gamifizierten Kurs sanken Motivation, Zufriedenheit und Empowerment über die Zeit stärker als in der Kontrollgruppe. Die niedrigeren Prüfungsnoten wurden über die geringere intrinsische Motivation vermittelt. Die Stichprobe ist klein und stammt aus einem einzigen Kurs. **[mittel; Hochschule]** — [Hanus & Fox 2015, Abstract](https://ersearch2.cvtisr.sk/vufind/SummonRecord/FETCH-LOGICAL-c408t-d82df39d2133f93d47d3d98f9c9aadee3039f9f89021367e6820fad79509cf9e3/Details?lng=en); [dblp](https://dblp.org/rec/journals/ce/HanusF15)

### Inferences
- Für die App heißt das: Keine Punkte oder Währung als "Bezahlung" für Lektionen. Fortschrittsanzeigen sollen **informieren** ("Du kannst jetzt 40 Wörter zum Thema Arzt"), nicht **kontrollieren**. In der SDT gilt informierendes Feedback als kompetenzfördernd, kontrollierendes als autonomieschädigend.
- Autonomie stärken: freie Wahl von Modul und Lektion, eigenes Tagesziel (oder keines), überspringbare Übungen.
- Verbundenheit (Relatedness) ohne Social Network: Bezug auf reale Menschen und Situationen, etwa einen Satz mit einer Freundin oder Lehrerin üben oder beim Arzt anwenden.

### Gaps
- Ich habe keine Studie gefunden, die SDT-basierte Gamification speziell bei geflüchteten Erwachsenen testet.
- Die Originalquellen zu Ryan & Deci (SDT 2000/2017) habe ich in dieser Runde nicht abgerufen. Die Grundannahmen (Autonomie, Kompetenz, Verbundenheit) sind Standardwissen, oben aber nur indirekt belegt.

---

## 2. Meta-Analysen: Gamification in Bildung und Sprachenlernen

### Takeaway
Gamification hat im Mittel kleine bis mittlere positive Effekte. Der kognitive Effekt (g ≈ 0,49) ist am robustesten, motivationale und Verhaltenseffekte sind kleiner und instabiler. Rahmengeschichte ("game fiction") und soziale Interaktion (Kooperation plus Wettbewerb) sind die bedeutsamen Moderatoren. Daten aus dem Sprachenlernen sind dünn und stammen überwiegend aus Schulkontexten.

### Cited Findings
- Sailer & Homner (2020), *Educational Psychology Review* 32(1), 77–112. Random-Effects-Modelle zeigen signifikante Effekte auf kognitive (g = 0,49, 95%-KI [0,30; 0,69], k = 19, N = 1.686), motivationale (g = 0,36, [0,18; 0,54], k = 16, N = 2.246) und verhaltensbezogene Lernergebnisse (g = 0,25, [0,04; 0,46], k = 9, N = 951). **[stark, aber kleines k]** — [Uni Augsburg OPUS](https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056); [Springer DOI](https://link.springer.com/article/10.1007/s10648-019-09498-w)
- Sailer & Homner: Der kognitive Effekt blieb auch in Studien mit hoher methodischer Strenge stabil. Motivationale und Verhaltenseffekte waren "weniger stabil". — [Uni Augsburg OPUS](https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056)
- Sailer & Homner: Rahmengeschichte und soziale Interaktion moderierten die Verhaltenseffekte signifikant. Besonders wirksam war Wettbewerb **kombiniert mit Kooperation**. Ein Teilsplit deutet an, dass diese Kombination auch motivationale Effekte fördert. Die Autoren betonen, dass weiterhin offen ist, was Gamification erfolgreich macht. — [Uni Augsburg OPUS](https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056)
- Lee & Baek (2023), Meta-Analyse zum Englischlernen in Südkorea mit 11 Studien und N = 610: Der Gesamteffekt lag bei g = 0,517. Größer war er in Abschlussarbeiten als in Journal-Artikeln und in Interventionen **ohne** Technik (g = 0,932). Punkte/Scores und Badges/Belohnungen zeigten signifikante Effekte, die Zugewinne lagen vor allem bei Wortschatz, Hören und Schreiben. **[mittel; überwiegend Kinder/Schule]** — [MDPI Sustainability 15(14) 11325](https://mdpi.com/2071-1050/15/14/11325)
- Laut Lee & Baek fand eine frühere fachübergreifende Arbeit für Sprachfächer einen kleineren Effekt (g = 0,377). — [MDPI](https://mdpi.com/2071-1050/15/14/11325)
- Eine türkische Meta-Analyse über Abschlussarbeiten (41 Studien, 2.689 Teilnehmende) berichtet g = 0,957 auf Schulleistung. Der Wert ist vermutlich durch Publikationstyp und Design aufgebläht (vgl. den Thesis-Effekt bei Lee & Baek). — [Marmara Repository](https://openaccess.marmara.edu.tr/entities/publication/78e3776d-7138-4858-a243-5e17e31be12b)
- Ein systematischer Review zu gamifizierten Tools im Fremdsprachenlernen stellt fest, dass es bisher wenige Studien gibt, die gezielt die Wirksamkeit im Fremdsprachenlernen untersuchen. — [Luo et al., PMC10135444](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10135444/)

### Inferences
- Höhere Effekte in Abschlussarbeiten und kleineren Studien sprechen für Publikations- und Qualitätsbias. Realistisch ist ein kleiner Effekt.
- Was am ehesten trägt: sofortiges, informatives Feedback, Fortschrittsvisualisierung, eine sinnstiftende Rahmung (Narrativ). In dieser App passt dafür die Erzählung "dein erster Monat in Deutschland" mit Stationen wie Anmeldung, Arzt und Wohnung.
- Soziale Interaktion ist wirksam, aber ohne Accounts nur offline umsetzbar, etwa als gemeinsames Üben oder Dialog-Rollenspiel mit einer echten Person.
- Ranglisten gehören zu den Elementen mit dem größten Risiko (Hanus & Fox) und sind ohne Accounts ohnehin nicht sinnvoll.

### Gaps
- Ich habe keine Meta-Analyse speziell zu **erwachsenen** Sprachlernenden in Apps gefunden, ebenso keine 2024er Meta-Analyse zum Sprachenlernen.
- Effektgrößen einzelner Elemente (Fortschrittsbalken vs. Badges vs. Narrativ) sind meta-analytisch nicht sauber getrennt.

---

## 3. Streaks: Nutzen, Schaden, Verlustaversion, "Streak Freeze", Kritik an Duolingo

### Takeaway
Streaks steigern die Rückkehrquote nachweislich, das belegt Duolingos eigene A/B-Testung (Retention, nicht Lernerfolg). Sie wirken aber über Verlustaversion und erzeugen Fixierung auf das Spielsystem statt aufs Lernen. "Slack" (Notreserven, Freeze) ist wissenschaftlich gestützt und hilft nach einem verpassten Tag, wieder einzusteigen. Für eine stressbelastete Zielgruppe ist ein verlierbarer Zähler riskant. Besser sind kumulative, nie verfallende Zähler.

### Cited Findings
- Duolingo: Lernende mit einer Streak von 7 Tagen kommen am nächsten Tag mit 2,4-fach höherer Wahrscheinlichkeit zurück als Lernende ohne Streak. Das ist eine korrelative Firmenangabe. **[schwach]** — [Duolingo Blog: Improving the streak](https://blog.duolingo.com/improving-the-streak)
- Duolingo hat den Streak vom Tagesziel entkoppelt, seither reicht eine Lektion. Im A/B-Test stieg die Day-14-Retention um 3,3 % (relativ), die täglich aktiven Lernenden um 1 % und der Anteil der täglich Lernenden mit Streak um 10,5 % (bei Neuen um 19 %). Nach einem Jahr hatte "gut die Hälfte" der täglich Lernenden eine Streak von mindestens 7 Tagen, vorher etwa ein Drittel. Als Nebeneffekt erreichten weniger Lernende ihr Tagesziel. Auffällig vorher: Lernende mit dem höchsten Tagesziel ("intense") hatten am seltensten eine Streak. **[schwach, Firmenquelle, aber A/B]** — [Duolingo Blog: Improving the streak](https://blog.duolingo.com/improving-the-streak)
- Duolingo begründet den Streak Freeze mit einer Studie (UPenn/UCLA), nach der etwas "Slack" motivierender ist als starre Regeln. Bis zu zwei Freezes lassen sich gleichzeitig ausrüsten. Ein "Streak Wager"-Test brachte laut Bericht +14 % Day-7-Retention. — [Duolingo Blog: How the streak builds habit](https://blog.duolingo.com/how-duolingo-streak-builds-habit)
- Sharif & Shu (Feldstudie plus 4 Laborstudien): Ziele mit kleinen "Emergency Reserves" (z. B. 7 Tage/Woche mit 2 Notfall-Skips statt 5 Tage ohne Reserve) erhöhten die Persistenz **nach einem verpassten Teilziel**. Der Mechanismus: Die Reserve verwandelt ein Gefühl des Scheiterns in eines des Fortschritts. Getestet wurde u. a. eine einmonatige Schritt-Challenge mit über 270 Teilnehmenden. Die Reserve sollte klein sein, die optimale Größe ist offen. **[mittel]** — [UCLA Anderson Review](https://anderson-review.ucla.edu/emergency-reserves/); [Sharif & Shu OBHDP PDF](https://anderson-review.ucla.edu/wp-content/uploads/2021/03/Sharif-Shu_EmergencyReserveFailure_OBHDP2019.pdf); [Wharton Feldexperiment PDF](https://marketing.wharton.upenn.edu/wp-content/uploads/2016/10/Designing-More-Effective-Goals-by-Using-Emergency-Reserves-A-Field-Experiment.pdf)
- Eine kleine Replikation (Utrecht, Ernährung, n = 11 in der Reserve-Gruppe) fand keinen signifikanten Persistenzvorteil. **[schwach]** — [Utrecht Thesis](https://studenttheses.uu.nl/handle/20.500.12932/44466)
- Hadi Mogavi et al. (2022, ACM Learning@Scale): neun Jahre Duolingo-Forumsbeiträge plus 15 Interviews. Sie beschreiben "Gamification Misuse": Nutzende fixieren sich auf die Gamification, verlieren den Lernfokus und verschwenden Zeit, was Lernleistung, Wohlbefinden und Ethik betrifft. Häufigste Ursachen sind Wettbewerbsdenken, übermäßige Verspieltheit und Herdenverhalten. **[mittel, qualitativ]** — [arXiv 2203.16175](https://arxiv.org/abs/2203.16175)
- Castro & Valença (2025, brasilianisches HCI-Symposium IHC): qualitative Analyse der Duolingo-Oberfläche. Neben fairen Mustern (klare Oberfläche) fanden sie manipulative Muster wie **exzessive Benachrichtigungen** und **emotional aufgeladene Visuals**, mit Fokus auf Kinderrechte. **[schwach–mittel; Kinder-Fokus]** — [deceptive.design Zusammenfassung](https://deceptive.design/articles/teaching-or-manipulating-on-the-adoption-of-bright-and-deceptive-patterns-by-duolingo)
- Laut Berichterstattung wählt Duolingo mit Algorithmen aus Hunderten Reminder-Varianten. Die Guilt-Tripping-Ansprache ist bewusst gewählt und nach Firmenangaben wirksam. Business Insider verweist auf eine Studie von 2010, nach der Schuld- und Scham-Appelle (in Anti-Alkohol-Werbung) Abwehrreaktionen auslösten. Das ist eine Sekundärquelle, die Studie habe ich nicht verifiziert. **[schwach]** — [Business Insider NL](https://businessinsider.nl/duolingo-is-mean-whiny-and-annoying-gen-z-loves-it/); [TechCrunch](https://techcrunch.com/?p=2145036)
- Kommentar aus der TU Eindhoven ("Guilt-tripped by an owl") und UX-Essays (z. B. "20 days of emotional blackmail") kritisieren Duolingos schuldbasierte Motivation. Das ist Meinung. — [Cursor TU/e](https://cursor.tue.nl/en/opinion/alain-starke/guilt-tripped-by-an-owl); [UX Collective](https://uxdesign.cc/20-days-of-emotional-blackmail-from-duolingo-4f566523e3c5)

### Inferences
- Duolingo optimiert auf Retention und DAU, nicht auf Lernerfolg oder Wohlbefinden. Die Streak-Belege sagen nichts über Lernzuwachs.
- Schon Duolingos eigene Daten zeigen: Hohe Hürden (großes Tagesziel) zerstören Streaks. Wenn überhaupt, dann sollte die Hürde minimal sein (1 Übung zählt).
- Für diese App passt ein **nicht verlierbarer** Zähler besser: "Tage mit Deutsch: 23" (kumulativ) statt "23 Tage am Stück". Optional kann eine Wochenansicht ohne Reset gezeigt werden ("diese Woche 3 von 7 Tagen" oder ein frei gewähltes Wochenziel wie 3×/Woche). Das entspricht dem Slack-Prinzip, ohne Verlustangst zu erzeugen.
- Nach Pausen nicht beschämen: ein "Willkommen zurück" mit einer leichten Wiederholung (Fresh-Start-Gedanke).

### Gaps
- Ich habe keine peer-reviewte Studie zu Streak Freeze und Retention gefunden. Die genannte Zahl "−21 % Churn" stammt aus einer studentischen Fallstudie ohne Primärquelle und ist unverifiziert.
- Ich habe keine kontrollierte Studie gefunden, die direkt Angst oder Stress durch Streaks bei Erwachsenen misst.
- Die Volltexte von Castro & Valença und Hadi Mogavi et al. habe ich nicht gelesen, Einzelbefunde zu Streak-Angst sind daher nicht bestätigt.

---

## 4. Ethische / "humane" Designrahmen, Dark-Pattern-Taxonomien, EU-Recht

### Takeaway
Dark Patterns sind gut taxonomiert, nach Mathur et al. 15 Typen in 7 Kategorien, darunter Dringlichkeit, Confirmshaming und Nagging. Das EU-Recht (DSA Art. 25, UCPD, GDPR, ein geplanter Digital Fairness Act) verbietet täuschende oder manipulative Interfaces für Plattformen. Rechtlich ist eine kostenlose Offline-PWA ohne Handel kaum betroffen. Die Taxonomien eignen sich aber als Negativ-Checkliste.

### Cited Findings
- Mathur et al. (2019, CSCW): Crawl von rund 11.000 Shopping-Websites und rund 53.000 Produktseiten. Sie fanden 1.818 Dark-Pattern-Instanzen aus 15 Typen in 7 Kategorien auf 1.254 Seiten (≈ 11,1 %). 183 Seiten waren klar täuschend, 22 Drittanbieter boten Dark Patterns als Fertiglösung an. Die Taxonomie ordnet die Muster nach ihrem Einfluss auf Entscheidungen (u. a. asymmetrisch, verdeckt, täuschend, informationsverbergend, restriktiv). **[stark, deskriptiv]** — [arXiv 1907.07032](https://arxiv.org/abs/1907.07032v2); [deceptive.design](https://deceptive.design/articles/dark-patterns-at-scale-findings-from-a-crawl-of-11k-shopping-websites)
- DSA, Verordnung (EU) 2022/2065, Art. 25(1): Anbieter von Online-Plattformen dürfen ihre Oberflächen nicht so gestalten, dass sie Nutzende täuschen, manipulieren oder deren freie, informierte Entscheidung wesentlich verzerren oder beeinträchtigen. Art. 25(2) nimmt Praktiken aus, die unter UCPD oder DSGVO fallen. Art. 25(3) erlaubt Kommissionsleitlinien, u. a. dazu, Kündigen nicht schwerer zu machen als Abschließen. Erwägungsgrund 67 nennt die Dark Patterns. — [Springlex DSA Art. 25](https://www.springlex.eu/en/packages/dsa/dsa-regulation/article-25/); [deceptive.design zum DSA](https://www.deceptive.design/articles/the-digital-service-act-dsa--a-new-hope-against-the-dark-side-of-online-interfaces-)
- Laut Kanzleikommentar plant die EU mit dem Digital Fairness Act weitere Regeln gegen Dark Patterns im Verbraucherrecht. — [Osborne Clarke](https://www.osborneclarke.com/insights/digital-fairness-act-unpacked-dark-patterns)
- Ahuja et al. (2025) ordnen Dark Patterns den Autonomieverletzungen des DSA zu (Täuschung, Manipulation, Verzerrung/Beeinträchtigung). — [deceptive.design: Mapping autonomy violations](https://deceptive.design/articles/dark-patterns-and-the-eu-digital-services-act-mapping-autonomy-violations-and-design-factors)

### Inferences
- Für eine Lern-App relevante Anti-Muster, als Checkliste: Confirmshaming ("Willst du wirklich aufgeben?"), Nagging (wiederholte Benachrichtigungen), künstliche Dringlichkeit ("Deine Streak endet in 2 Stunden!"), emotionale Manipulation (traurige Maskottchen), versteckte Kosten oder Paywalls und Hürden beim Abschalten von Erinnerungen.
- Die Prinzipien des Center for Humane Technology (Zeit respektieren, Nutzerziele statt Engagement-Metriken) passen zur App. Ich habe dazu in dieser Runde aber keine Primärquelle abgerufen.

### Gaps
- Die BEUC- und EU-Kommissionsberichte zu Dark Patterns (z. B. der Kommissionsbericht 2022 und der "Digital Fairness Fitness Check" 2024) habe ich nicht abgerufen.
- Die Primärquelle zu den CHT-Prinzipien fehlt.
- Ich habe keine Rechtsquelle geprüft, ob DSA Art. 25 überhaupt auf eine nicht-kommerzielle PWA ohne Nutzerinhalte anwendbar ist. Vermutlich ist er es nicht, weil sie keine "Online-Plattform" ist.

---

## 5. Motivationsdesign für Erwachsene mit wenig Zeit und hohem Stress

### Takeaway
Die am besten belegten Hebel sind Wenn-dann-Pläne (Implementation Intentions, d ≈ 0,65), selbstmitfühlende statt beschämender Rückmeldung nach Fehlern sowie flexible Ziele mit Puffer (siehe Abschnitt 3). Trauma und PTBS beeinträchtigen Aufmerksamkeit, Konzentration, Gedächtnis und Motivation. Inhalte sollten daher kurz, wiederholbar und ohne Zwang zum Wiedererzählen belastender Erlebnisse sein.

### Cited Findings
- Gollwitzer & Sheeran (2006), Meta-Analyse über 94 unabhängige Tests mit über 8.000 Teilnehmenden: Wenn-dann-Pläne ("Wenn ich nach dem Frühstück Tee trinke, mache ich eine Lektion") hatten einen mittleren bis großen Effekt auf die Zielerreichung (d = 0,65). Gegen das Abgleiten vom Ziel wirkten sie ähnlich stark (d = 0,77). Die Kontrollgruppen hatten meist bloße Zielintentionen, verglichen wird also mit einer aktiven Kontrolle. **[stark; überwiegend Erwachsene]** — [Uni Konstanz KOPS](https://kops.uni-konstanz.de/entities/publication/2e749bfb-8533-437c-8203-7e788c910c5f); [Frontiers Review 2015](https://www.frontiersin.org/articles/10.3389/fnhum.2015.00395/full)
- Breines & Chen (2012), 4 Experimente mit Erwachsenen (Studierende): Nach Fehlern führte eine Selbstmitgefühl-Induktion im Vergleich zu Selbstwert-Induktion oder positiver Ablenkung zu mehr Motivation, sich zu verbessern, mehr Lernaufwand und weniger wiederholten Fehlern. Laut Scientific American lernten die Teilnehmenden 33 % länger als die Selbstwert-Gruppe und 51 % länger als die neutrale Kontrolle. Die Prozentzahlen stammen aus der Presse, nicht direkt aus dem Paper. **[mittel]** — [PubMed 22645164](https://pubmed.ncbi.nlm.nih.gov/22645164/); [Scientific American](https://www.scientificamerican.com/article/the-self-compassion-solution/)
- Posttraumatischer Stress beeinträchtigt das verbale Lernen, die meisten DaZ- und ESL-Lehrkräfte sind darauf nicht trainiert. Wilson et al. (2023) untersuchen empirisch, wie erwachsene ESL-Lernende mit unterschiedlich starkem posttraumatischem Stress die Lernumgebung erleben. **[mittel; Erwachsene]** — [Wilson et al. 2023, Australian Educational Researcher](https://link.springer.com/content/pdf/10.1007/s13384-023-00680-2.pdf)
- Trauma zeigt sich in Aufmerksamkeit, Konzentration und Gedächtnis sowie in Rückzug oder Reizbarkeit. Betroffene meiden mitunter traumaassoziierte Themen. Wer Erlebtes wieder aufruft, riskiert eine Retraumatisierung, deshalb keine Offenlegung provozieren. **[schwach–mittel; Praxisleitfäden]** — [Learning and Work Institute: Trauma-informed ESOL](https://learningandwork.org.uk/wp-content/uploads/2023/06/Materials-to-support-trauma-informed-ESOL-delivery.pdf); [British Council TeachingEnglish](https://www.teachingenglish.org.uk/comment/214844); [Finn 2010, TESOL Quarterly](https://migrationstudiesproject.la.psu.edu/files/2023/08/Finn-2010.pdf)
- Eine Studie von 2024 mit erwachsenen Lernenden mit Fluchthintergrund fand, dass Teilnehmende den Einfluss ihrer Erlebnisse aufs Lernen als dauerhaft, situativ oder gar nicht vorhanden beschrieben. Die Perspektive der Erwachsenen selbst ist in der Forschung unterrepräsentiert. **[mittel]** — [PMC11445927](https://pmc.ncbi.nlm.nih.gov/articles/PMC11445927)

### Inferences
- **Mikro-Einheiten** von 2–5 Minuten, jederzeit unterbrechbar, ohne Fortschrittsverlust beim Abbrechen.
- **Wenn-dann-Plan** einmalig und optional beim Onboarding anbieten ("Wann passt Deutsch in deinen Tag?" mit Vorschlägen wie "im Bus", "nach dem Kaffee", "im Wartezimmer"), nur lokal gespeichert und jederzeit änderbar.
- **Kleine Erfolge sichtbar machen:** nach jeder Lektion konkret benennen, was man jetzt kann.
- **Realwelt-Reflexion:** ein Knopf "Ich habe das im echten Leben benutzt" (z. B. beim Arzt), der lokal als persönlicher Meilenstein gespeichert wird. Das stärkt Kompetenz und Sinnerleben. Die konkrete Umsetzung ist meine Ableitung, ich habe dafür keine Studie gefunden.
- **Selbstmitfühlende Mikrotexte** nach Fehlern und Pausen ("Fehler gehören dazu – so lernt das Gehirn", "Schön, dass du wieder da bist"), alle in `i18n.ts` und übersetzt.
- **Belastende Themen** (Krieg, Flucht) nicht als Übungsinhalt erzwingen. Fokus auf zukunftsgerichtete Alltagssituationen.

### Gaps
- Ich habe kein RCT zu Lern-Apps speziell für Geflüchtete mit Motivationsmaßen gefunden.
- Amabiles "Progress Principle" und die Fresh-Start-Forschung (Dai, Milkman & Riis) wurden nicht recherchiert und sollen nur als Hinweis dienen, nicht als Beleg.

---

## 6. Alternativen zu Wettbewerb ohne Accounts / soziales Netzwerk

### Takeaway
Können-Beschreibungen nach dem GER ("Ich kann …") sind vom Europarat genau für Zielsetzung und Selbsteinschätzung gedacht, auch im Programm für erwachsene Migrantinnen und Migranten (LIAM/ELP). Sie eignen sich gut als "Achievements", die echte Kompetenz statt Spielwährung abbilden. Die Evidenz für Motivationseffekte ist allerdings klein und kommt aus Schulkontexten. Soziale Verbundenheit lässt sich offline herstellen, etwa durch das Teilen mit Freundin oder Lehrerin.

### Cited Findings
- Der Europarat beschreibt das Europäische Sprachenportfolio (ELP) als Instrument für Lernerautonomie, interkulturelles Bewusstsein und Mehrsprachigkeit. Checklisten mit "Ich kann"-Deskriptoren sind in allen ELPs verpflichtend und dienen Zielsetzung und Selbsteinschätzung. Die Seite gehört zum Programm "Language Integration of Adult Migrants". — [Council of Europe: ELP (lang-migrants)](https://www.coe.int/en/web/lang-migrants/european-language-portfolio-elp-)
- Laut den Europarats-Materialien ist es bei der Deskriptorenbank wichtiger, die Fähigkeit zur Selbsteinschätzung zu entwickeln, als die Kompetenz verlässlich den GER-Niveaus zuzuordnen. — [Council of Europe rm.coe.int](https://rm.coe.int/168045b15d)
- Latkovska & Ieleja (2023), 4. Klasse Englisch in Lettland: Can-do-Statements halfen den Kindern, das Lernen auf sich zu beziehen, und könnten Selbstvertrauen und selbstreguliertes Lernen stärken. Es handelt sich um eine kleine Fallstudie. **[schwach; Kinder/Schule]** — [Latkovska & Ieleja 2023 PDF](https://www.apgads.lu.lv/fileadmin/user_upload/lu_portal/apgads/PDF/HTQE-2023/htqe.2023.58_latkovska_ieleja.pdf)
- Ein Praxisartikel warnt, dass schlecht strukturierte Selbsteinschätzung zu negativen Selbsturteilen und geringer Motivation führen kann. Das ist Meinung. — [onestopenglish](https://onestopenglish.com/assessing-learning/assessment-matters-self-assessment-and-can-do-statements/157720.article)
- Sailer & Homner: Kooperation plus Wettbewerb sowie Rahmengeschichte wirken auf Verhaltensergebnisse (siehe Abschnitt 2). — [Uni Augsburg OPUS](https://opus.bibliothek.uni-augsburg.de/opus4/frontdoor/index/index/docId/109056)

### Inferences
- **Can-do-Meilensteine** pro Modul, z. B. "Ich kann einen Arzttermin vereinbaren" oder "Ich kann nach dem Weg fragen". Sie werden nach Lektion und Dialog freigeschaltet und lassen sich optional selbst bestätigen ("Habe ich schon im echten Leben gemacht"). Die Formulierung sollte immer positiv und konkret sein und nicht als Lücke dargestellt werden ("noch nicht" statt "nicht geschafft").
- **Sammlungen:** gelernte Wörter als persönliches Wörterbuch nach Situationen, gelernte Sätze als "Spickzettel" für den Termin.
- **Offline teilen:** eine "Zeig, was du kannst"-Ansicht (Liste der Can-dos) oder ein lokal erzeugtes Bild bzw. Text zum Teilen über den Share-Sheet des Geräts. Das läuft nur, wenn die Nutzerin aktiv teilt, ohne Server. Lehrkräfte oder Ehrenamtliche können so den Stand sehen.
- **Narrativ** statt Rangliste: eine Landkarte "Mein Weg in Deutschland" mit Stationen wie Ankommen, Anmeldung, Arzt, Wohnung und Arbeit.

### Gaps
- Ich habe kein kontrolliertes Experiment zu Can-do-Statements als Motivator bei Erwachsenen gefunden.
- Ich habe keine Studie zum Teilen von Lernfortschritt mit Bezugspersonen (offline) gefunden.

---

## 7. Benachrichtigungen und Erinnerungen

### Takeaway
Erinnerungen steigern das Engagement moderat (RR ≈ 1,27 in digitalen Gesundheitsinterventionen), mehrere wirken besser als eine einzige. Neuheitseffekte nutzen sich ab, und es gibt Alarmmüdigkeit. Duolingo optimiert Reminder-Texte algorithmisch, gerade wegen dieser Abnutzung. Für eine PWA ohne Server sind Push-Nachrichten technisch ohnehin eingeschränkt. Respektvoll heißt: Opt-in, selbst gewählte Uhrzeit, ein einziger freundlicher Satz, automatisches Verstummen nach Inaktivität.

### Cited Findings
- Alkhaldi et al. (2016, JMIR), systematischer Review mit Meta-Analyse: Technikbasierte Strategien wie Erinnerungen und Prompts steigerten das Engagement in digitalen Gesundheitsinterventionen gegenüber keiner Strategie (RR 1,27; 95%-KI 1,01–1,60; I² = 71 %, hohe Heterogenität). **[mittel]** — [JMIR 2016;18(1):e6](https://jmir.org/2016/1/e6); [PMC4723726](https://pmc.ncbi.nlm.nih.gov/articles/PMC4723726)
- In einer Meta-Analyse aus 21 RCTs zu Terminerinnerungen in Kliniken wirkten mehrere Benachrichtigungen besser als eine einzige. **[mittel; anderer Kontext]** — [BMJ Open 2016, PMC5093388](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5093388/)
- Eine Übersichtsarbeit zu digitalen Triggern nennt Alarmmüdigkeit und Gewöhnung als typische Fallstricke. Sie ist narrativ und nicht gepoolt. **[schwach]** — [PMC5466696](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC5466696/)
- Yancey & Settles (Duolingo, KDD 2020) entwickelten einen "Sleeping, Recovering Bandit": Der erwartete Nutzen einer Reminder-Vorlage hängt davon ab, wie lange sie nicht verwendet wurde (Neuheitseffekt bzw. Abnutzung). Das Verfahren optimierte Millionen täglicher Reminder, Replikationsdaten umfassen rund 200 Mio. Push-Benachrichtigungen über 35 Tage. **[mittel, Firmenforschung]** — [Duolingo Research PDF](https://research.duolingo.com/papers/yancey.kdd20.pdf); [Papers with Code](https://paperswithcode.com/paper/a-sleeping-recovering-bandit-algorithm-for); [Duolingo Blog zur Duo-KI](https://blog.duolingo.com/hi-its-duo-the-ai-behind-the-meme/)
- Castro & Valença (2025) werten "exzessive Benachrichtigungen" als manipulatives Muster (siehe Abschnitt 3). — [deceptive.design](https://deceptive.design/articles/teaching-or-manipulating-on-the-adoption-of-bright-and-deceptive-patterns-by-duolingo)

### Inferences
- Reminder wirken, aber der Effekt der einzelnen Nachricht nutzt sich ab. Duolingo begegnet dem mit Variation und Emotionalisierung (Guilt), diese App sollte das bewusst nicht tun.
- Umsetzung in der PWA ohne Server: Echte Web-Push-Nachrichten brauchen einen Push-Server, das widerspricht "nichts an Server senden". Lokale Optionen sind (a) eine **In-App-Erinnerung** beim Öffnen ("Heute schon 2 Minuten?" ohne Vorwurf), (b) ein Kalendereintrag zum Export als .ics, den die Nutzerin selbst im eigenen Kalender anlegt, oder (c) die Notification Triggers API, die experimentell und nicht breit verfügbar ist. Lösung (b) ist offline, privat und vollständig nutzergesteuert.
- Regeln für respektvolle Erinnerungen: standardmäßig aus, Opt-in mit selbst gewählter Zeit und Frequenz, ein neutraler oder freundlicher Text ohne Schuldgefühle und Countdown, mit einem Tipp abschaltbar. Nach mehrtägiger Inaktivität nicht eskalieren, sondern still werden.

### Gaps
- Den Volltext von Yancey & Settles konnte ich nicht auswerten (PDF nicht lesbar). Die quantitativen Online-Effekte (z. B. Steigerung der DAU) und eine eventuelle Duolingo-Regel, Reminder nach Inaktivität einzustellen, sind nicht verifiziert.
- Ich habe keine Meta-Analyse zur zeitlichen Abnutzung von Push-Effekten gefunden.
- Die aktuelle Browser-Unterstützung für lokal geplante Benachrichtigungen in PWAs (Notification Triggers) habe ich nicht recherchiert.

---

## Konkrete Empfehlungen für "Deutsch Start" (Synthese)

Diese Empfehlungen sind Ableitungen aus den oben belegten Befunden. Die Evidenzstärke steht jeweils in Klammern.

**Nutzen**
1. **Kompetenzorientierter Fortschritt** [stark–mittel: Sailer & Homner kognitiv; SDT-Feedback]: Fortschrittsbalken pro Modul und Lektion, Wortzähler pro Situation, nach jeder Lektion ein konkretes "Das kannst du jetzt".
2. **Can-do-Meilensteine nach GER** [schwach für Motivation, stark konzeptionell durch den Europarat]: freigeschaltet durch Lektion und Dialog, optional mit Bestätigung aus dem echten Leben ("Habe ich beim Arzt benutzt").
3. **Kumulativer, nie verfallender Zähler** statt Streak, etwa "Tage mit Deutsch: N" und "Wörter gelernt: N". Optional ein selbst gewähltes Wochenziel mit eingebautem Puffer [mittel: Sharif & Shu].
4. **Wenn-dann-Plan** als optionales Onboarding mit Alltagsankern [stark: Gollwitzer & Sheeran].
5. **Selbstmitfühlende Mikrotexte** nach Fehlern und nach Pausen ("Willkommen zurück", sanfte Wiederholung) [mittel: Breines & Chen].
6. **Narrative Rahmung** "Mein Weg in Deutschland" als Karte der Stationen [mittel: game fiction als Moderator].
7. **Offline-Sozialität:** Dialog-Rollenspiel mit einer echten Person und eine "Zeig, was du kannst"-Liste zum Teilen über den System-Share-Sheet [mittel: Kooperation als Moderator].
8. **Mikro-Einheiten** von 2–5 Minuten, unterbrechbar ohne Verlust, trauma-sensible Inhalte ohne Zwang zur Offenlegung [mittel: Trauma-Literatur].

**Vermeiden**
- Leben, Herzen oder Energie und Strafen bei Fehlern (schon in CLAUDE.md festgelegt).
- Verlierbare Streaks, Countdown-Dringlichkeit, Streak-Wetten, kostenpflichtige Freezes [Verlustaversion; Muster aus der Dark-Pattern-Taxonomie].
- Ranglisten und sozialer Vergleich [Hanus & Fox; ohne Accounts ohnehin sinnlos].
- Punkte oder Währung als Lohn für Lektionen, XP-Jagd [Deci et al.; Mekler et al.; Gamification Misuse].
- Schuld- oder Scham-Botschaften, traurige Maskottchen, Confirmshaming, Nagging [Castro & Valença; Mathur et al.].
- Variable Belohnungen und Lootboxen, Zufallsbelohnungen.

**Lokale Umsetzung auf dem Gerät (passend zu storage.ts)**
- Das localStorage-Schema um eine versionierte Struktur erweitern (Migration nach den Projektregeln), zum Beispiel:
  - `activityDays: string[]`: ISO-Datumsangaben ohne Uhrzeit, nur lokal, daraus "Tage mit Deutsch" und eine Wochenansicht ableiten. Es gibt keinen Reset.
  - `milestones: { id: string; unlockedAt: string; usedInRealLife?: string }[]`: IDs der Can-do-Statements aus dem Inhalts-JSON, stabile IDs.
  - `plan?: { anchorId: string; weeklyTarget?: number }`: den Wenn-dann-Plan und ein optionales Wochenziel.
  - `reminder?: { enabled: boolean; time?: string }`: standardmäßig `false`.
- Die Can-do-Statements als Inhaltsdaten in `src/content/` ablegen (mit `uk`/`en`, stabiler `id`, Verknüpfung zu Lektions-IDs), damit sie von `check-content` geprüft werden.
- Alle Ermutigungstexte in `i18n.ts`, mehrere Varianten, die rotieren, damit sie sich nicht abnutzen (vgl. den Neuheitseffekt bei Yancey & Settles), aber immer ohne Schuldgefühle.
- Erinnerungen ohne Server: In-App-Hinweis beim Öffnen und optional ein Export als .ics für den eigenen Kalender. Auf Web-Push verzichten, weil es einen Push-Server erfordert.
- Für "Teilen" die Web Share API (`navigator.share`) mit reinem Text oder einem lokal gerenderten Bild nutzen, mit Fallback "Text kopieren". Daten verlassen das Gerät nur durch aktive Nutzerhandlung.
