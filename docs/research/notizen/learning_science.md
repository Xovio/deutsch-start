# Learning Science for an Adult Beginner Language App (everyday German, A1–A2)

Research notes, compiled 2026-11-30. Evidence-strength labels used below:
- **[Strong]**: multiple meta-analyses / large replicated literature
- **[Moderate]**: a meta-analysis with caveats, or several consistent studies
- **[Weak]**: single or small studies, vendor-funded, or perception-only data
- **(lab)** = laboratory / short paired-associate studies; **(real)** = real learners in courses or apps

Note on method: about 17 searches and fetches. Most claims come from abstracts, publisher pages and search-result summaries, not full-text reading. Exact numbers should be checked against the originals before they are quoted publicly.

## 1. Spaced repetition: evidence, optimal spacing, Leitner vs. SM-2 vs. FSRS

### Takeaway
Spacing is one of the two best-supported learning techniques **[Strong]**. *Whether* and *roughly how much* you space matters much more than the exact schedule. Expanding and equal spacing differ little for L2 vocabulary **[Moderate]**. FSRS predicts recall clearly better than SM-2 on Anki data **[Strong for prediction accuracy]**, but no source shows how much this changes real learning outcomes or workload **[Gap]**.

### Cited Findings
- Dunlosky et al. (2013) rated 10 learning techniques. Only **distributed practice** and **practice testing** got "high utility", because their benefits held across ages, abilities, materials, criterion tasks and educational settings. Interleaved practice got "moderate". Rereading, highlighting, summarization and the keyword mnemonic got "low". — [APS press release](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html); [PSPI journal page](https://www.psychologicalscience.org/journals/pspi/1529100612453266/)
- Cepeda, Vul, Rohrer, Wixted & Pashler (2008), *Psychological Science* 19(11): about 1,350 participants, study gaps up to 3.5 months, final tests up to 1 year later. The effect of the gap is **non-monotonic**: a longer gap first helps, then slowly hurts. The optimal gap grows with the retention interval, but **as a share of that interval it shrinks**, from about 20–40% for a 1-week test to about 5–10% for a 1-year test. (Lab/online learning of facts, adult participants.) — [PubMed](https://pubmed.ncbi.nlm.nih.gov/19076480/); [USF repository](https://digitalcommons.usf.edu/psy_facpub/1766/)
- Nakata (2015, *SSLA*): 128 Japanese university students, 20 English–Japanese word pairs. Expanding spacing had a **limited but significant** advantage. The **amount** of spacing had a much larger effect (large effect sizes). (real learners, lab-like flashcard task) — [Cambridge SSLA](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-expanding-and-equal-spacing-on-second-language-vocabulary-learning/D1D796306985C52F9BE7A1200AC50DB9)
- Nakata's dissertation found no significant difference between equal and expanding spacing on the post-test. A later review by Nakata reports that L2 vocabulary studies generally have not found benefits of expanding spacing. Another EFL study (Khoii & Fallah Abed, n=63) favored equal spacing. Overall there is **no consensus** on the type of spacing. — [Kansai Univ. repository (Nakata)](https://kansai-u.repo.nii.ac.jp/record/10256/files/KU-1100-20181000-02.pdf); [Shindo & Hoshino, SSLLT](https://pressto.amu.edu.pl/index.php/ssllt/article/view/49487)
- The FSRS benchmark (open-spaced-repetition / Expertium) used the Anki revlogs dataset: 9,999 collections and about 350 million reviews after filtering. Metrics were log loss, RMSE (bins) and AUC. **FSRS-6 has lower log loss than Anki's SM-2 for 99.6% of users.** Optimized FSRS-6 beats default-parameter FSRS-6 for 84.3% of users. A neural model (RWKV) beats FSRS on all metrics. The author warns that SM-2 was never built to predict probabilities, so a converter was added, and that no fully fair comparison is possible. — [Expertium benchmark](https://expertium.github.io/Benchmark.html)
- The benchmark page itself makes **no claim** about workload saved (reviews needed for the same retention). — [Expertium benchmark](https://expertium.github.io/Benchmark.html)
- SuperMemo disputes the benchmark's method. It argues that log loss and AUC are the wrong measures of an SRS algorithm's calibration. (Vendor with a commercial interest.) — [SuperMemo blog](https://supermemo.com/en/blog/supermemo-is-better-than-fsrs-by-far)
- Duolingo's Half-Life Regression (Settles & Meeder 2016, ACL) was trained on 13 million learning traces. Duolingo reports that its prediction error was about **half that of the Leitner system** it used before. The abstract (as reproduced) reports a **+12% increase in daily student engagement** in an operational test. Data and code are open (MIT). The benchmark reproduction found an AUC of only 0.63 for HLR. — [Duolingo blog](https://blog.duolingo.com/how-we-learn-how-you-learn); [ACL Anthology P16-1174](https://preview.aclanthology.org/landing_page/P16-1174); [GitHub duolingo/halflife-regression](https://www.github.com/duolingo/halflife-regression); [Expertium benchmark](https://expertium.github.io/Benchmark.html)

### Inferences
- For a small offline PWA with curated content, a simple scheduler (Leitner boxes or SM-2-like expanding intervals) captures most of the benefit, because the big gain is spacing vs. massing. FSRS is worth adopting if the cost is low (open-source implementations exist, e.g. ts-fsrs; not verified here). Its benefit is better-calibrated intervals, which matters most for heavy users with large card sets. It is a refinement, not a necessity.
- Algorithm choice matters less than (a) whether learners come back at all and (b) whether reviews are effortful retrieval rather than re-reading.
- Practical target: refugees need these words now and for months. Following Cepeda, early reviews within 1–2 days, then intervals growing toward weeks, is reasonable. Aim for a desired retention of about 85–90% (FSRS default range, as general knowledge; not verified in this session).
- Make review **forgiving**: the CLAUDE.md "no pressure" principle fits the evidence. Missed days should postpone, not punish. Overdue cards can simply be reviewed.

### Gaps
- No controlled study found that measures real learning outcomes (not prediction loss) for FSRS vs. SM-2 vs. Leitner in language learners.
- No source found on how many reviews FSRS saves in practice.
- Exact numeric log-loss and RMSE values were in images on the benchmark page and could not be extracted. Check the [srs-benchmark GitHub](https://github.com/open-spaced-repetition/srs-benchmark) directly.

## 2. Retrieval practice, recognition vs. recall, desirable difficulties, feedback timing

### Takeaway
Testing beats restudying with medium-to-large effects, and the effect grows over longer retention intervals **[Strong]**. What gets practiced is what improves (transfer-appropriate processing): recognition practice builds receptive knowledge, recall/production practice builds productive knowledge **[Moderate, L2-specific]**. An app aimed at real conversations therefore needs to move from recognition to production.

### Cited Findings
- Rowland (2014, *Psychological Bulletin*) meta-analysis of testing vs. restudy: **g = 0.50** overall. The effect is larger when the retention interval is over a day (**g = 0.69**). — [PubMed 25150680](https://pubmed.ncbi.nlm.nih.gov/25150680/)
- Adesope et al. (2017, *Review of Educational Research*) meta-analysis of practice tests: **g = 0.70**. Practice tests beat restudy and other non-testing conditions. — [Karpicke 2025 review (PDF)](https://learninglab.psych.purdue.edu/downloads/2025/2025_Karpicke_Retrieval_Based_Learning_Review.pdf); [WSU summary](https://education.wsu.edu/documents/2018/01/rethinking-use-tests.pdf/)
- Dunlosky et al. (2013): practice testing is rated "high utility". — [APS](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html)
- Yanagisawa (2016, KATE Journal), n=18, pseudo-words: receptive retrieval was as good as productive retrieval on a receptive test. **Only productive retrieval** improved scores on the productive test. (small, lab) — [J-STAGE](https://www.jstage.jst.go.jp/article/katejournal/30/0/30_11/_article)
- Nakata (2016, *IRAL*): **recall formats beat recognition** for productive knowledge of word form (orthography). Recognition had advantages in some other respects. (lab) — [De Gruyter IRAL](https://www.degruyterbrill.com/document/doi/10.1515/iral-2015-0022/html?lang=en)
- Webb (2005, *SSLA*): productive tasks led to more vocabulary knowledge across several aspects of word knowledge. Webb (2008): receptive vocabulary is always larger than productive vocabulary. — [Cambridge SSLA, Webb 2005](https://cambridge.org/core/journals/studies-in-second-language-acquisition/article/receptive-and-productive-vocabulary-learning-the-effects-of-reading-and-writing-on-word-knowledge/DDF362AE7B13D1949B1CD591DA2F3414); [Webb 2008](https://cambridge.org/core/journals/studies-in-second-language-acquisition/article/receptive-and-productive-vocabulary-sizes-of-l2-learners/603A8FD24DBAA2874163DD36D8BAACA3)
- Nakata (SSLA) also studied **within-session repeated retrieval**, i.e. how many retrievals per session pay off. The findings were not retrieved here. — [Cambridge SSLA](https://www.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-repeated-practice-make-perfect-the-effects-of-withinsession-repeated-retrieval-on-second-language-vocabulary-learning/F14BA8A576CD2563D14CEA46E35D842E)

### Inferences
- Exercise progression for each item: **listen + see → recognize (MC, L1→DE or audio→meaning) → build (word tiles / sentence building) → produce (type or say)**. Multiple choice alone gives inflated "known" status. It should not graduate an item to long intervals by itself.
- Sentence building (tiles) is a middle ground: it practices word order and form with low typing burden on weak phones. But it is still partly recognition (all pieces are given). Add at least occasional free recall (typing, or "say it aloud, then reveal and self-rate").
- Self-rated recall ("Did you know it? yes/almost/no") is cheap, works offline and without speech recognition, and is standard in SRS. It fits the "no pressure" principle.
- Desirable difficulty: retrieval that is effortful but successful is the goal. Very low success rates are demotivating for anxious or traumatized learners, so keep success rates high (roughly 80–90%) through scaffolding and hints rather than making items easier to look at.
- Feedback: give immediate, explanatory feedback (correct answer + audio) after errors. In an app it costs nothing and prevents learning wrong forms.

### Gaps
- No pooled recall-vs-recognition effect size was retrieved (the Karpicke 2025 review has a section on it; full text not read).
- Feedback timing (immediate vs. delayed) was not researched in this session. No sourced claim is made.

## 3. Formulaic language / lexical chunks for beginners

### Takeaway
Learning fixed phrases ("Ich hätte gern …", "Können Sie das bitte wiederholen?") is well-motivated: chunks are processed faster and more accurately, even by beginners, and their use is linked to fluency **[Moderate]**. But the evidence on *how best to teach* them and on direct fluency gains is still thin **[Weak]**.

### Cited Findings
- Boers & Lindstromberg (2012, *Annual Review of Applied Linguistics*) reviewed experimental and intervention studies on teaching formulaic sequences. Summarized by later authors: L2 use of formulaic sequences is **associated with better fluency**, but good methods to teach learners to use them **have not yet been identified**. Pure awareness-raising with incidental acquisition has not been shown to work overall. — [TESL Canada Journal article](https://teslcanadajournal.ca/index.php/tesl/article/download/1271/1106)
- The empirical research showing that formulaic sequences improve L2 oral fluency is "still small". — [Scholarspace Hawaii paper](https://scholarspace.manoa.hawaii.edu/server/api/core/bitstreams/4cfac547-6780-4c56-bdaa-7776823c329b/content)
- Learners of Chinese at beginner, intermediate and advanced levels all processed chunks **faster and with fewer errors** than non-chunks. So the chunk advantage is present even at beginner level. — [De Gruyter IRAL 2022](https://www.degruyterbrill.com/document/doi/10.1515/iral-2022-0005/html)
- Ellis (2012, ARAL) is the standard usage-based account of formulaic language in SLA (frequency-driven chunk learning). — [Ellis ARAL 2012 offprint](https://public.websites.umich.edu/~ncellis/NickEllis/Publications_files/ARAL2012offprint.pdf)

### Inferences
- For survival German, phrases should be **first-class learning items** with their own SRS entries (with ids), not only single words. Teach the chunk whole first; show the parts (e.g. articles, verb forms) later, when needed.
- Combine chunks with explicit attention (highlighting the fixed frame, slot variation: "Ich brauche **einen Termin / ein Formular / eine Bescheinigung**"). Incidental exposure alone seems insufficient.
- Dialog role-plays where the learner picks or builds the right phrase are a direct way to practice chunks in context.

### Gaps
- No meta-analysis focused on beginners or on app-based chunk teaching was found.
- No evidence was found on the best ratio of chunks to single words.

## 4. Task-based language teaching (TBLT) and scenario / role-play learning

### Takeaway
TBLT programs show positive effects on L2 achievement, likely **medium** (g ≈ 0.6 after reanalysis) rather than the large d = 0.93 first reported **[Moderate]**. Real-world tasks fit the "Alltag first" goal well. Evidence specifically for *app-based* scenario role-plays transferring to real encounters was **not found**.

### Cited Findings
- Bryfonski & McKay (2019, *Language Teaching Research* 23(5)), meta-analysis of TBLT implementation: **d = 0.93**. — [British Library record](https://eld.bl.uk/catalog/100089188607_0x000001)
- A reanalysis correcting flaws in that meta-analysis found a more modest effect: **g = 0.61**. — [De Gruyter, CASLAR 2025](https://www.degruyterbrill.com/document/doi/10.1515/caslar-2025-2003/html)
- Boers, Bryfonski, Faez & McKay (2021, *SSLA*) call for cautious interpretation of meta-analyses, including the TBLT one. — [Cambridge SSLA](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/call-for-cautious-interpretation-of-metaanalytic-reviews/76C39A1C16E34AEA928E69FF89F69E72)
- A three-level meta-analysis of **dialogue-based CALL systems for L2 speaking** exists (*ReCALL*, 2025). Its effect sizes were not retrieved. — [Cambridge ReCALL PDF](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/31847710516602398819C5E594038E7B/S0958344025100268a.pdf/dialogue-based-computer-assisted-language-learning-systems-for-second-language-speaking-development-a-three-level-meta-analysis.pdf)

### Inferences
- Organize lessons around concrete tasks (make an appointment at the doctor, register at the Bürgeramt, buy a ticket). Each lesson ends with a dialog where the learner must choose or produce the right phrase. This is close to the "focused task" idea and already matches the project's lesson/dialog structure.
- A "can-do" self-check after each scenario ("I can make a doctor's appointment by phone") gives meaningful progress without gamification pressure.
- Transfer to the real world is the main weakness of any app. Suggest offline real-world mini-tasks ("Try this phrase at the bakery this week") and a printable or screenshot phrase card for the actual situation.

### Gaps
- No evidence found for transfer from app role-plays to real encounters for migrants or refugees.
- Effect sizes of the 2025 dialogue-based CALL meta-analysis were not retrieved.

## 5. Microlearning, session length, MALL meta-analyses

### Takeaway
Mobile-assisted learning shows moderate positive average effects (about g/d 0.5–0.9) **[Moderate]**. The literature has strong publication bias, extreme heterogeneity, and many short, small, weakly designed studies. **No reliable evidence was found for an "optimal" session length.** Spacing research implies that frequent short sessions beat rare long ones.

### Cited Findings
- Sung, Chang & Yang (2015, *Educational Research Review* 16): 44 studies (1993–2013), 9,154 participants, overall **mean effect size 0.55** (moderate) for mobile-assisted language learning. Moderators included duration, setting, skills and software. — [NTNU record](https://scholar.lib.ntnu.edu.tw/en/publications/how-effective-are-mobile-devices-for-language-learning-a-meta-ana-2/)
- Burston (2015, *ReCALL* 27(1)): of 291 MALL studies, only 35 met minimal duration and sample criteria. Projects shorter than one month were excluded. 16 of those 35 had serious design flaws. Of the 19 remaining, 15 were clearly positive. **The four vocabulary studies showed no significant group differences.** The scarcity of reliable data was blamed on short projects and small samples. — [Cyprus Univ. of Technology repository](https://ktisis.cut.ac.cy/handle/20.500.14279/9419); [Cambridge PDF](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/S0958344014000159)
- Burston & Giannakou (2021, *ReCALL*), MALL outcomes 1994–2019, 84 experimental studies: similar large effect sizes, but **obvious publication bias** and heterogeneity that often approached 100%. — [Cambridge ReCALL PDF](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/4FE89DA5D55A233B4E34650E96FADB9D/S0958344021000240a.pdf/mall-language-learning-outcomes-a-comprehensive-meta-analysis-1994-2019.pdf)
- Mihaylova et al. (2022), meta-analysis of MALL apps: **g = 0.88** across 23 effect sizes. It discusses benefits and risks. — [PMC9479751](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9479751/)

### Inferences
- The MALL averages say "apps can help" but cannot tell us which design choices drive the effect. Rely on the cognitive principles (spacing, retrieval) for design.
- Pragmatic design: sessions that can be **finished in 3–10 minutes** (one lesson or one review batch). Allow stopping at any time without losing progress. This suits refugees' fragmented days and weak phones. This is an inference from spacing and retention concerns, not from session-length evidence.
- Persistence is the main problem in app learning (see §8). Low-friction re-entry ("Welcome back, 12 phrases are ready") matters more than session length.

### Gaps
- No empirical source was found for an optimal minutes-per-session or sessions-per-day value in MALL or microlearning.
- No MALL meta-analysis restricted to adult beginners or migrants was found.

## 6. Listening and pronunciation: audio, TTS vs. human, shadowing, speech-recognition feedback

### Takeaway
Modern TTS is judged about as comprehensible as human voices, but less natural. Small studies show similar learning outcomes **[Weak–Moderate]**. ASR-based pronunciation feedback has a medium effect, mostly for individual sounds, and especially with explicit corrective feedback **[Moderate]**. Shadowing helps comprehensibility, fluency and prosody **[Weak–Moderate, systematic review only]**.

### Cited Findings
- Bione & Cardoso (2020, *Language Learning & Technology*), n=29 Brazilian EFL learners: TTS and a human voice were rated **similarly comprehensible**; TTS was rated **less natural**. Performance on comprehension, dictation and aural identification was similar. — [LLT Journal](https://www.lltjournal.org/item-detail/944/)
- A Japanese study (JACET Journal): natural speech tended to be understood better than synthetic speech. Prior exposure to synthetic speech affected how comprehensible learners found it. — [Tsukuba repository PDF](https://tsukuba.repo.nii.ac.jp/record/48586/files/JacetJ_53_1.pdf)
- LARA platform (LREC 2022): TTS is now "pedagogically adequate" and roughly comparable with a non-professional human voice for showing correct pronunciation and prosody. A good human voice is still better. — [ACL Anthology LREC 2022](https://aclweb.org/anthology/2022.lrec-1.318.pdf)
- A 2024 Czech study found learners improved similarly with L1 and L2 English TTS voices. — [Brno Studies in English](https://journals.phil.muni.cz/bse/article/view/41144)
- Ngo, Chen & Lai (2023/2024, *ReCALL* 36(1)), ASR for ESL/EFL pronunciation meta-analysis: 15 studies, 38 effect sizes, overall **g = 0.69**. Effect was **large for segmentals, small for suprasegmentals**. **Explicit corrective feedback** worked best; indirect ASR dictation was moderately effective. Medium-to-long durations beat short ones. — [Cambridge ReCALL](https://www.cambridge.org/core/journals/recall/article/effectiveness-of-automatic-speech-recognition-in-eslefl-pronunciation-a-metaanalysis/A915444CF252B61D14961D2FE733822D)
- Shadowing, systematic review of 44 studies (Oxford MSc 2024): improves **comprehensibility, intelligibility, accentedness, fluency and prosody**. Evidence for segmental accuracy is inconclusive. Studies over-rely on controlled tasks. — [Oxford ORA](https://ora.ox.ac.uk/objects/uuid:3104cae1-3a6b-400a-b173-de44384238d2)
- Two weeks of choral repetition / shadowing made learners' speech significantly more comprehensible. Gains depended on auditory processing ability. — [TESOL Quarterly 2022 (UCL)](https://discovery.ucl.ac.uk/10143786/1/TESOL%20Quarterly%20-%202022.pdf)
- Shadowing review (RELC Journal, 2018): it supports bottom-up listening, mostly shown in Japanese EFL classrooms; at that time there was no summative review. — [SAGE RELC](https://journals.sagepub.com/doi/10.1177/0033688218771380)
- High-variability phonetic training (HVPT), meta-analysis of 79 studies: described as the most empirically supported phonetic perception training paradigm. — [Cambridge SSLA](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/high-variability-phonetic-training-hvpt-a-metaanalysis-of-l2-perceptual-training-studies/6ABB8C1F32D88D53EA8D05A4565E76F6/core-reader)

### Inferences
- Web Speech API TTS (`de-DE`) is an acceptable baseline. Quality varies strongly by device and OS (some low-end Android devices may lack a German voice). Keep the app fully usable without audio, as the project already requires. Later human recordings would add naturalness and the "real voice" exposure that helps listening.
- HVPT suggests **several different voices** help perception. If the device offers several German voices, rotating them could help, though this is speculative for TTS.
- Add a low-tech **"listen – repeat aloud – compare"** shadowing step (no ASR needed, works offline). It is supported for comprehensibility and fluency.
- ASR feedback has real benefits, but browser speech recognition usually needs a server (e.g. Chrome sends audio to Google). That conflicts with the project's privacy and offline rules. Defer it, or make it opt-in with a clear notice.
- Slow-speed playback plus normal speed supports beginners.

### Gaps
- No large controlled study on long-term pronunciation or listening gains from TTS vs. human models.
- Effect of slowed audio for beginners was not researched.

## 7. Interleaving vs. blocking; new items per session; cognitive load

### Takeaway
Grouping semantically similar new words (e.g. all body parts at once) **may cause interference**, but evidence is mixed **[Weak–Moderate]**. Interleaving is rated "moderate utility" in general **[Moderate]**. Thematic grouping (words around one scenario) is probably fine; tight semantic sets of near-synonyms or co-hyponyms are risky. **No sourced number** for optimal new items per session was found.

### Cited Findings
- Dunlosky et al. (2013): interleaved practice is rated **moderate** utility (limited evidence). — [APS](https://www.psychologicalscience.org/news/releases/which-study-strategies-make-the-grade.html)
- Tinkham (1993, 1997) and Waring (1997): learning **semantically clustered** words (same category) at the same time hinders learning, explained by interference. Later studies (e.g. Ishii 2015) found no significant difference. The evidence is contested. — [Healy et al. 2025, *Behavioral Sciences*](https://www.mdpi.com/2076-328X/15/5/692); [Illinois IDEALS: semantic vs. thematic clustering](https://ideals.illinois.edu/items/19069)
- Healy, Schneider & Kole (2025): blocking by semantic category may help initial learning but **may not support long-term retention** as well as mixing categories. — [MDPI Behavioral Sciences](https://www.mdpi.com/2076-328X/15/5/692)
- A study on massing vs. spacing of semantically related vs. unrelated L2 words exists (*SSLA* 2018). Detailed results were not retrieved. — [Cambridge SSLA](https://resolve.cambridge.org/core/journals/studies-in-second-language-acquisition/article/effects-of-massing-and-spacing-on-the-learning-of-semantically-related-and-unrelated-words/F58BA8D70385603B9C42E408BFCB8A10)
- Nakata & Webb (2016, *SSLA*) studied whether learning vocabulary in **smaller sets** helps. Results were not retrieved. Nakata's dissertation notes that block size and spacing were confounded in earlier studies. — [Cambridge SSLA](https://resolve-he.cambridge.org/core/journals/studies-in-second-language-acquisition/article/does-studying-vocabulary-in-smaller-sets-increase-learning/E17B75ABAE1300734AF014C363D59FBC)

### Inferences
- Lessons built around a **scenario** (thematic: "Arzttermin" = Termin, Versichertenkarte, Schmerzen, morgen) rather than a pure semantic set (all 12 body parts) fit both the evidence and the Alltag goal.
- Mix review items from earlier lessons into new lessons (interleaving + spacing at the same time).
- Separate easily confused items (der/die/das contrasts, similar-looking words) across sessions at first. Contrast them explicitly only once each is somewhat known.
- Conservative heuristic, not a sourced figure: **about 5–10 new items per lesson**, and a daily cap on new items so the review load does not snowball. In SRS, review load is proportional to new items added. The heuristic is based on cognitive load and common SRS practice.

### Gaps
- No sourced optimal number of new items per session or per day for beginners.
- The Nakata & Webb (2016) set-size results were not retrieved.

## 8. Weaknesses of gamified apps like Duolingo for real-world competence

### Takeaway
Duolingo-related studies show real gains in **reading and listening** at beginner level **[Moderate, partly company-funded]**. Independent work shows weaker **oral / speaking** development and problems with persistence and motivation **[Weak–Moderate, small samples]**. Strong efficacy claims rest heavily on vendor-commissioned or co-authored studies.

### Cited Findings
- Vesselinov & Grego (2012), commissioned by Duolingo: the authors themselves caution that results cannot be generalized to other languages. Critics argue that, given the large variability among participants, the per-hour gain is much lower than reported. — [Loewen et al. 2019 discussion, ReCALL PDF](https://cambridge.org/core/services/aop-cambridge-core/content/view/A4D7C8F71782A37D258C19F357DDBCBE/S0958344019000065a.pdf/mobileassisted_language_learning_a_duolingo_case_study.pdf)
- Loewen et al. (2019, *ReCALL*), independent case study, **n=9** learning Turkish for a semester: learners improved. There was a moderate positive correlation between time on Duolingo and gains. **Written skills developed more than oral ones.** Persistence and motivation were issues. — [Cambridge ReCALL](https://www.cambridge.org/core/journals/recall/article/abs/mobileassisted-language-learning-a-duolingo-case-study/A4D7C8F71782A37D258C19F357DDBCBE)
- Jiang, Rollinson, Plonsky, Gustafson & Pajak (2021, *Foreign Language Annals* 54(4)), partly Duolingo staff: adults who completed the **first five units** of Spanish or French reached reading and listening (ACTFL) levels **comparable to US university students after four semesters**. — [NAU Experts record](https://experts.nau.edu/en/publications/evaluating-the-reading-and-listening-outcomes-of-beginning-level-/); [Duolingo whitepaper PDF](https://duolingo-papers.s3.amazonaws.com/reports/Duolingo_whitepaper_language_read_listen_2021.pdf)
- Duolingo follow-up claims: after 7 units, learners reached intermediate reading and listening, comparable to 5 university semesters. (Vendor source.) — [Duolingo blog](https://blog.duolingo.com/effective-intermediate-learning)
- A 2024 *CALICO Journal* study on Duolingo English courses reports gains of about one more ACTFL sublevel in reading and listening. — [CALICO / Equinox](https://journal.equinoxpub.com/Calico/article/view/26704)
- Literature reviews note that some studies find comparable reading and listening with fewer hours for app users, while **others find stronger oral skills in classroom learners**. — [WorldCALL 2023 paper (IAFOR)](https://papers.iafor.org/wp-content/uploads/papers/worldcall2023/WorldCALL2023_73369.pdf)

### Inferences
- Main weaknesses to avoid: (1) emphasis on receptive skills and translation; (2) little real speaking and interaction; (3) course content not tied to the learner's actual life situations; (4) engagement mechanics (streaks, lives, leagues) that optimize for return visits and can create anxiety. This conflicts with the project's "Kein Druck" principle. Settles & Meeder's +12% engagement result shows the company optimizes for engagement as well as learning.
- Deutsch Start's differentiators are backed by these findings: scenario relevance, chunks for immediate use, production practice, and no-pressure design. Add explicit speaking practice (shadowing, say-aloud before reveal) to address the main documented gap.
- Measure success by **can-do** outcomes ("I managed the doctor's appointment") rather than XP.

### Gaps
- No independent RCT of Duolingo on speaking for adult beginners was found.
- No studies were found on gamified apps for refugees or migrants specifically.
- Evidence on streak and loss-aversion mechanics harming anxious learners was not researched here. No sourced claim is made.
