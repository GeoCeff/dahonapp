# Sources

Checked 25 December 2026 PHT. **No clinician, pharmacist or lawyer has reviewed this content.** The plant and remedy lists are written by `tools/sources.py`.

## Symptom guide · 28 December 2026

The 30 topics follow the scope of a contributed research draft (v2, 27 December). The draft is not a medical authority. We wrote shorter summaries and translated them for this prototype. Fluent and clinical reviews remain open.

Each record in `src/symptoms.js` carries its own [NHS](https://www.nhs.uk/) path. Use the linked article for context, including age limits. UK service numbers do not apply in the Philippines. Warning examples are selective, never a test for ruling out an emergency. See also [WHO dengue](https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue) and [WHO diarrhoeal disease](https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease).

- A identifies human research. Check preparation, population and limitations in the study notes and [NCCIH ginger](https://www.nccih.nih.gov/health/ginger) or [garlic](https://www.nccih.nih.gov/health/garlic).
- B identifies Philippine use in the [PITAHC directory](https://pitahc.gov.ph/herbs-directory/). A listing cannot establish effectiveness for an individual.
- C records traditional context. Bawing (Ocimum basilicum) is a companion name in the cold entry only. Confirm the original community record before adding a standalone profile. No inference about benefit follows from inclusion.
- Care steps are separate from plant references. Empty reference lists are deliberate. The selection is temporary UI state and never enters the visit record. External sources require internet.

## How evidence was handled

- [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/) is the reason the first ten plants are here. The other 24 plants and the 30 home remedies come from field surveys, StuartXchange, health services and common household practice, named beside each method. It has ten short entries and gives no full citations, so it cannot show effect size, a safe preparation or fit for one person.
- For each plant we searched PubMed, plus *Acta Medica Philippina* for four of them, and read **abstracts, not full papers**. A few were available only as titles and are described no further than that.
- "Listed by PITAHC, original human study not found" means our search did not find one. It does not mean none exists.
- `tools/cites.py` compares year and first author with PubMed for every study and stops if one is retracted. Four *Acta Medica Philippina* papers are not in PubMed and were checked against the journal or Crossref.
- Home remedy steps and amounts repeat the named source. Where a source gives no amount, the page says so. Kitchen tips marked "Our tip", and the lists of who should ask first, are written by us and need clinical review.
- The app does not check interactions or recommend a treatment.

## Plants

### Candle bush (*Senna alata*)

- Steps, ringworm (buni), an-an, athlete’s foot: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, same skin problems, if the raw juice irritates: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Study (review): Tababa, E. J. L., Flores-Genuino, R. N. S., & Salud-Gnilo, C. M. D. (2020). Senna alata (akapulko) extract versus topical antifungals for treatment of superficial fungal skin infections: A systematic review and meta-analysis. *Acta Medica Philippina, 54*(1). <https://doi.org/10.47895/amp.v54i1.1099> Limit: For the lotion the certainty was low. The studies used prepared products, not raw leaves.
- Study (before): Eusebio-Alpapara, K. M. V., Dofitas, B. L., Balita-Crisostomo, C. L. A., Tioleco-Ver, G. M. S., Jandoc, L. E., & Frez, M. L. F. (2020). Senna (Cassia) alata (Linn.) Roxb. leaf decoction as a treatment for tinea imbricata in an indigenous tribe in Southern Philippines. *Mycoses, 63*(11), 1226–1234. <https://doi.org/10.1111/myc.13159> Limit: No comparison group and a rare type of infection. The authors asked for larger trials.
- Study (trial): Thamlikitkul, V., Bunyapraphatsara, N., Dechatiwongse, T., Theerapong, S., Chantrakul, C., Thanaveerasuwan, T., Nimitnon, S., Boonroj, P., Punkrut, W., & Gingsungneon, V. (1990). Randomized controlled trial of Cassia alata Linn. for constipation. *Journal of the Medical Association of Thailand, 73*(4), 217–222. <https://pubmed.ncbi.nlm.nih.gov/2203870/> Limit: A different use from the skin tradition. It shows that swallowing the leaf has real effects.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Akapulko.html)

### Bitter melon (*Momordica charantia*)

- Steps, blood sugar, as food: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, blood sugar, as a boiled drink: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Study (trial): Mes, J. J., van den Belt, M., van der Haar, S., Oosterink, E., Luijendijk, T., Manusama, K., van Dam, L., de Bie, T., Witkamp, R., & Esser, D. (2025). Bitter gourd (Momordica charantia L.) supplementation for twelve weeks improves biomarkers of glucose homeostasis in a prediabetic population. *Journal of Ethnopharmacology, 347*, 119756. <https://doi.org/10.1016/j.jep.2025.119756> Limit: Both were small, and they disagree.
- Study (review): Laczkó-Zöld, E., Csupor-Löffler, B., Kolcsár, E. B., Ferenci, T., Nan, M., Tóth, B., & Csupor, D. (2023). The metabolic effect of Momordica charantia cannot be determined based on the available clinical evidence: a systematic review and meta-analysis of randomized clinical trials. *Frontiers in Nutrition, 10*, 1200801. <https://doi.org/10.3389/fnut.2023.1200801> Limit: Small, short trials. The authors say the effect cannot be determined yet.
- Study (review): Peter, E. L., Kasali, F. M., Deyno, S., Mtewa, A., Nagendrappa, P. B., Tolo, C. U., Ogwang, P. E., & Sesaazi, D. (2019). Momordica charantia L. lowers elevated glycaemia in type 2 diabetes mellitus patients: Systematic review and meta-analysis. *Journal of Ethnopharmacology, 231*, 311–324. <https://doi.org/10.1016/j.jep.2018.10.033> Limit: Rated low to very low quality evidence. This disagrees with the 2024 review.
- Study (review): Ooi, C. P., Yassin, Z., & Hamid, T. A. (2012). Momordica charantia for type 2 diabetes mellitus. *The Cochrane Database of Systematic Reviews, 2012*(8), CD007845. <https://doi.org/10.1002/14651858.CD007845.pub3> Limit: Risk of bias was generally high, and no product was tested twice.
- Safety: Basch, E., Gabardi, S., & Ulbricht, C. (2003). Bitter melon (Momordica charantia): a review of efficacy and safety. *American Journal of Health-System Pharmacy, 60*(4), 356–359. <https://doi.org/10.1093/ajhp/60.4.356>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Ampalaya.html)

### Garlic (*Allium sativum*)

- Steps, cholesterol, as food: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, cough and colds, in soup: Common household practice, no written source found
- Study (review): Lissiman, E., Bhasale, A. L., & Cohen, M. (2014). Garlic for the common cold. *The Cochrane Database of Systematic Reviews, 2014*(11), CD006206. <https://doi.org/10.1002/14651858.CD006206.pub4> Limit: One trial is not enough. The authors ask for more.
- Study (review): Wang, H. P., Yang, J., Qin, L. Q., & Yang, X. J. (2015). Effect of garlic on blood pressure: a meta-analysis. *Journal of Clinical Hypertension, 17*(3), 223–231. <https://doi.org/10.1111/jch.12473> Limit: Supplements differ from garlic in food. Another review calls the effect on blood pressure inconsistent.
- Study (review): Sun, Y. E., Wang, W., & Qin, J. (2018). Anti-hyperlipidemia of garlic by reducing the level of total cholesterol and low-density lipoprotein: A meta-analysis. *Medicine, 97*(18), e0255. <https://doi.org/10.1097/MD.0000000000010255> Limit: Preparations varied. Lower numbers do not prove fewer heart attacks or strokes.
- Safety: Tattelman, E. (2005). Health effects of garlic. *American Family Physician, 72*(1), 103–106. <https://pubmed.ncbi.nlm.nih.gov/16035690/>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Bawang.html)

### Guava (*Psidium guajava*)

- Steps, washing scabies (galis) and wounds with pus: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, swollen gums: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, itchy skin, or a bath after giving birth: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, dizziness: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Study (trial): Amaliya, A., Risdiana, A. S., & Van der Velden, U. (2018). Effect of guava and vitamin C supplementation on experimental gingivitis: A randomized clinical trial. *Journal of Clinical Periodontology, 45*(8), 959–967. <https://doi.org/10.1111/jcpe.12922> Limit: A short test in healthy people. It does not replace brushing or a dentist.
- Study (trial): Nayak, N., Varghese, J., Shetty, S., Bhat, V., Durgekar, T., Lobo, R., Nayak, U. Y., & U, V. (2019). Evaluation of a mouthrinse containing guava leaf extract as part of comprehensive oral care regimen- a randomized placebo-controlled clinical trial. *BMC Complementary and Alternative Medicine, 19*(1), 327. <https://doi.org/10.1186/s12906-019-2745-8> Limit: Only 20 people per group. It was a made product, not a home decoction.
- Study (trial): Lozoya, X., Reyes-Morales, H., Chávez-Soto, M. A., Martínez-García, M. d. e. l.  . C., Soto-González, Y., & Doubova, S. V. (2002). Intestinal anti-spasmodic effect of a phytodrug of Psidium guajava folia in the treatment of acute diarrheic disease. *Journal of Ethnopharmacology, 83*(1-2), 19–24. <https://doi.org/10.1016/s0378-8741(02)00185-x> Limit: A small study of one product. It does not replace rehydration or care for severe diarrhea.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Bayabas.html)

### Five-leaved chaste tree (*Vitex negundo*)

- Steps, cough: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, fever, headache and flu: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Alegado-Bagaoisan, D.-M., Castro, M. C. R., & Purificacion, J. M. (2020). A systematic review on Vitex negundo (NIRPROMP formulations) for the treatment of acute cough of mild to moderate severity in pediatric patients. *Acta Medica Philippina, 54*(1). <https://doi.org/10.47895/amp.v54i1.1096> Limit: Some trials were never published. They tested prepared medicines, not a home brew.
- Study (trial): Alvero, R. G. Y., Alvero, J. R., & Balaccua, G. P. (2022). Comparison of efficacy and safety of Vitex negundo 600 mg (Ascof® Forte) capsules with Vitex negundo 600 mg (Ascof® Forte) tablets in the treatment of acute uncomplicated cough among Filipino adults in Cavite. *Acta Medica Philippina, 56*(12). <https://doi.org/10.47895/amp.vi0.2911> Limit: Everyone took the herb, so it cannot show how many would have improved without it. It tested a branded product.
- Study (overview): Clemen-Pascual, L. M., Macahig, R. A. S., & Rojas, N. R. L. (2022). Comparative toxicity, phytochemistry, and use of 53 Philippine medicinal plants. *Toxicology Reports, 9*, 22–35. <https://doi.org/10.1016/j.toxrep.2021.12.002> Limit: This paper reports the approval but does not contain the trials. Approval of a product does not cover home preparations.
- Study (lab): Haq, R. U., Shah, A. U., Khan, A. U., Ullah, Z., Khan, H. U., Khan, R. A., & Malik, A. (2012). Antitussive and toxicological evaluation of Vitex negundo. *Natural Product Research, 26*(5), 484–488. <https://doi.org/10.1080/14786419.2010.534472> Limit: Results in mice cannot tell us what happens in people.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Lagundi.html)

### Rangoon creeper (*Quisqualis indica*)

- Steps, intestinal worms: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Study (trial): Shin, D., Zhu, G. Q., Tian, W. J., Ahn, S. T., Jeon, S. H., Cho, H. J., Ha, U. S., Hong, S. H., Lee, J. Y., Kim, S. W., Moon, D. G., & Bae, W. J. (2023). Quisqualis indica extract for men with lower urinary tract symptoms: A randomized, double-blind, placebo-controlled trial. *Investigative and Clinical Urology, 64*(1), 20–30. <https://doi.org/10.4111/icu.20220290> Limit: This did not study worms. We found no indexed human trial on worms in our search.
- Safety: Ngarmjiratam, N., & Wattanakrai, P. (2016). Photoallergic contact dermatitis caused by Quisqualis indica (Combretum indicum). *Contact Dermatitis, 74*(5), 313–314. <https://doi.org/10.1111/cod.12538>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Niyog.html)

### Ngai camphor (*Blumea balsamifera*)

- Steps, kidney stones, to increase urine: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, fever and headache: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Tolosa, E. N., Rodriguez, J. P., & Malamug, E. L. F. (2020). A systematic review on the safety and efficacy of Blumea balsamifera (L.) DC (NIRPROMP tablet) for the treatment of urinary tract stone. *Acta Medica Philippina, 54*(1). <https://doi.org/10.47895/amp.v54i1.1102> Limit: Only four trials, some never published. Stones can block urine or become infected, so they need medical care.
- Study (overview): Pang, Y., Wang, D., Fan, Z., Chen, X., Yu, F., Hu, X., Wang, K., & Yuan, L. (2014). Blumea balsamifera--a phytochemical and pharmacological review. *Molecules, 19*(7), 9453–9477. <https://doi.org/10.3390/molecules19079453> Limit: Mostly laboratory work. PITAHC lists a diuretic effect in the Philippines without naming the study.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Sambong.html)

### Fukien tea (*Carmona retusa*)

- Steps, stomach pain: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Study (lab): Villaseñor, I. M., Canlas, A. P., Faustino, K. M., & Plana, K. G. (2004). Evaluation of the bioactivity of triterpene mixture isolated from Carmona retusa (Vahl.) Masam leaves. *Journal of Ethnopharmacology, 92*(1), 53–56. <https://doi.org/10.1016/j.jep.2004.01.017> Limit: Isolated compounds in mice are not the same as a tea taken by a person.
- Safety: <https://pitahc.gov.ph/herbs-directory/>

### Shiny bush (*Peperomia pellucida*)

- Steps, uric acid, as a salad: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, uric acid, as a boiled drink: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Study (overview): Alves, N. S. F., Setzer, W. N., & da Silva, J. K. R. (2019). The chemistry and biological activities of Peperomia pellucida (Piperaceae): A critical review. *Journal of Ethnopharmacology, 232*, 90–102. <https://doi.org/10.1016/j.jep.2018.12.021> Limit: The authors call important parts questionable or missing. PITAHC lists a clinical gout topic without naming the study.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Pansit.html)

### Marsh mint (*Mentha cordifolia*)

- Steps, toothache: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, headache: [PITAHC Directory of Herbs](https://pitahc.gov.ph/herbs-directory/)
- Steps, body pain: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (trial): Garcia, M. F., & Topacio, C. O. (1985). Clinical screening of "Hierba buena" and "Lagundi" in patients with pain after dental extraction. *The Journal of the Philippine Dental Association, 35*(1), 11–14. <https://pubmed.ncbi.nlm.nih.gov/3869250/> Limit: A listed title is not evidence that it worked.

### Queen’s flower (*Lagerstroemia speciosa*)

- Steps, tea for blood sugar, or for trouble urinating: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Banaba.html)
- Steps, flu, as a sponge bath: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (trial): López-Murillo, L. D., González-Ortiz, M., Martínez-Abundis, E., Cortez-Navarrete, M., & Pérez-Rubio, K. G. (2022). Effect of Banaba (Lagerstroemia speciosa) on Metabolic Syndrome, Insulin Sensitivity, and Insulin Secretion. *Journal of Medicinal Food, 25*(2), 177–182. <https://doi.org/10.1089/jmf.2021.0039> Limit: Only 12 people took the herb. The changes reported compare each group with its own starting point.
- Study (trial): Judy, W. V., Hari, S. P., Stogsdill, W. W., Judy, J. S., Naguib, Y. M., & Passwater, R. (2003). Antidiabetic activity of a standardized extract (Glucosol) from Lagerstroemia speciosa leaves in Type II diabetics. A dose-dependence study. *Journal of Ethnopharmacology, 87*(1), 115–117. <https://doi.org/10.1016/s0378-8741(03)00122-3> Limit: Two weeks is very short, and the abstract does not say how many people took part.
- Study (overview): Stohs, S. J., Miller, H., & Kaats, G. R. (2012). A review of the efficacy and safety of banaba (Lagerstroemia speciosa L.) and corosolic acid. *Phytotherapy Research, 26*(3), 317–324. <https://doi.org/10.1002/ptr.3664> Limit: No reported side effects does not mean none exist, especially with few long studies.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Banaba.html)

### Soursop (*Annona muricata*)

- Steps, high blood pressure, fever and cramps: [Field survey, Ayta communities, Bataan, 2022](https://nopr.niscpr.res.in/bitstream/123456789/60193/1/IJTK%20Vol.21(3)%20595-604.pdf)
- Steps, swollen muscles: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, swollen feet: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Guyabano.html)
- Study (trial): Alatas, H., Sja'bani, M., Mustofa, M., Mukti, A. G., Bawazier, L. A., Irijanto, F., Zulaela, Z., & Tomino, Y. (2020). The effects of soursop supplementation on blood pressure, serum uric acid, and kidney function in a prehypertensive population in accordance with the 2017 ACC/AHA guideline. *Journal of Human Hypertension, 34*(3), 223–232. <https://doi.org/10.1038/s41371-019-0235-6> Limit: No placebo was used, so people knew who was getting the juice.
- Study (trial): Indrawati, L., Ascobat, P., Bela, B., Abdullah, M., & Surono, I. S. (2017). The effect of an Annona muricata leaf extract on nutritional status and cytotoxicity in colorectal cancer: a randomized controlled trial. *Asia Pacific Journal of Clinical Nutrition, 26*(4), 606–612. <https://doi.org/10.6133/apjcn.062016.02> Limit: This did not test whether people lived longer or whether cancer stayed away. It is not a cancer treatment.
- Safety: Cleret de Langavant, L., Roze, E., Petit, A., Tressières, B., Gharbi-Meliani, A., Chaumont, H., Michel, P. P., Bachoud-Lévi, A. C., Remy, P., Edragas, R., & Lannuzel, A. (2022). Annonaceae Consumption Worsens Disease Severity and Cognitive Deficits in Degenerative Parkinsonism. *Movement Disorders, 37*(12), 2355–2366. <https://doi.org/10.1002/mds.29222>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Guyabano.html)

### Turmeric (*Curcuma longa*)

- Steps, tea for fever, gas and stomach ache: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Dilaw.html)
- Steps, aching joints: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Zeng, L., Yu, G., Hao, W., Yang, K., & Chen, H. (2021). The efficacy and safety of Curcuma longa extract and curcumin supplements on osteoarthritis: a systematic review and meta-analysis. *Bioscience Reports, 41*(6). <https://doi.org/10.1042/BSR20210817> Limit: These were concentrated supplements, not turmeric in food or home tea.
- Study (trial): Wang, Z., Jones, G., Winzenberg, T., Cai, G., Laslett, L. L., Aitken, D., Hopper, I., Singh, A., Jones, R., Fripp, J., Ding, C., & Antony, B. (2020). Effectiveness of Curcuma longa Extract for the Treatment of Symptoms and Effusion-Synovitis of Knee Osteoarthritis : A Randomized Trial. *Annals of Internal Medicine, 173*(11), 861–869. <https://doi.org/10.7326/M20-0990> Limit: One clinic, a modest number of people and a short time.
- Safety: Halegoua-DeMarzio, D., Navarro, V., Ahmad, J., Avula, B., Barnhart, H., Barritt, A. S., Bonkovsky, H. L., Fontana, R. J., Ghabril, M. S., Hoofnagle, J. H., Khan, I. A., Kleiner, D. E., Phillips, E., Stolz, A., & Vuppalanchi, R. (2023). Liver Injury Associated with Turmeric-A Growing Problem: Ten Cases from the Drug-Induced Liver Injury Network [DILIN]. *The American Journal of Medicine, 136*(2), 200–206. <https://doi.org/10.1016/j.amjmed.2022.09.026>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Dilaw.html)

### Ginger (*Zingiber officinale*)

- Steps, sore throat, cough and hoarseness (ginger tea): [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Luya.html)
- Steps, sore throat, held in the mouth: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, aching joints and body: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Anh, N. H., Kim, S. J., Long, N. P., Min, J. E., Yoon, Y. C., Lee, E. G., Kim, M., Kim, T. J., Yang, Y. Y., Son, E. Y., Yoon, S. J., Diem, N. C., Kim, H. M., & Kwon, S. W. (2020). Ginger on Human Health: A Comprehensive Systematic Review of 109 Randomized Controlled Trials. *Nutrients, 12*(1). <https://doi.org/10.3390/nu12010157> Limit: Only about four in ten trials were rated high quality. Results for other uses disagreed.
- Study (review): Viljoen, E., Visser, J., Koen, N., & Musekiwa, A. (2014). A systematic review and meta-analysis of the effect and safety of ginger in the treatment of pregnancy-associated nausea and vomiting. *Nutrition Journal, 13*, 20. <https://doi.org/10.1186/1475-2891-13-20> Limit: No clear rise in miscarriage was seen, but the numbers were too small to be certain. Ask your doctor or midwife.
- Study (review): Moshfeghinia, R., Salmanpour, N., Ghoshouni, H., Gharedaghi, H., Zare, R., Cramer, H., Heydarirad, G., & Pasalar, M. (2024). Ginger for Pain Management in Primary Dysmenorrhea: A Systematic Review and Meta-Analysis. *Journal of Integrative and Complementary Medicine, 30*(11), 1016–1030. <https://doi.org/10.1089/jicm.2023.0799> Limit: Results varied a lot between studies, and safety was rarely reported.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Luya.html)

### Moringa (*Moringa oleifera*)

- Steps, to increase breast milk: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, small cuts and skin eruptions: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, sore muscles: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Nova, E., Redondo-Useros, N., Martínez-García, R. M., Gómez-Martínez, S., Díaz-Prieto, L. E., & Marcos, A. (2020). Potential of Moringa oleifera to Improve Glucose Control for the Prevention of Diabetes and Related Metabolic Alterations: A Systematic Review of Animal and Human Studies. *Nutrients, 12*(7). <https://doi.org/10.3390/nu12072050> Limit: Few human trials, each done differently. The authors ask for more.
- Study (trial): Gómez-Martínez, S., Díaz-Prieto, L. E., Vicente Castro, I., Jurado, C., Iturmendi, N., Martín-Ridaura, M. C., Calle, N., Dueñas, M., Picón, M. J., Marcos, A., & Nova, E. (2021). Moringa oleifera Leaf Supplementation as a Glycemic Control Strategy in Subjects with Prediabetes. *Nutrients, 14*(1). <https://doi.org/10.3390/nu14010057> Limit: A small, short study in people who did not have diabetes yet.
- Safety: Amsler, E., Mahevas, T., Soria, A., & Barbaud, A. (2023). Fixed food eruption to Moringa oleifera. *Contact Dermatitis, 89*(4), 301–302. <https://doi.org/10.1111/cod.14383>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Malunggay.html)

### Cuban oregano (*Coleus amboinicus*)

- Steps, cough, as leaf juice: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, cough and colds, as a boiled drink: [Field survey, Albay, 2019](https://journal.bicol-u.edu.ph/assets/journal_pdf/4%20Cajuday%20Banares_21-38.pdf)
- Steps, sprains and swelling: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (trial): Damanik, R., Wahlqvist, M. L., & Wattanapenpaiboon, N. (2006). Lactagogue effects of Torbangun, a Bataknese traditional cuisine. *Asia Pacific Journal of Clinical Nutrition, 15*(2), 267–274. <https://pubmed.ncbi.nlm.nih.gov/16672214/> Limit: One study. It did not test cough, and we found no human trial on cough.
- Safety: Chang, S. L., Chang, Y. C., Yang, C. H., & Hong, H. S. (2005). Allergic contact dermatitis to Plectranthus amboinicus masquerading as chronic leg ulcer. *Contact Dermatitis, 53*(6), 356–357. <https://doi.org/10.1111/j.0105-1873.2005.0592f.x>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Oregano.html)

### Aloe vera (*Aloe vera*)

- Steps, minor burns, sunburn and scrapes: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Sabila.html)
- Steps, hair and scalp: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Huang, Y. N., Chen, K. C., Wang, J. H., & Lin, Y. K. (2024). Effects of Aloe vera on Burn Injuries: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. *Journal of Burn Care & Research, 45*(6), 1536–1545. <https://doi.org/10.1093/jbcr/irae061> Limit: These were treated wounds in medical care. A large, deep or infected burn needs a doctor.
- Safety: Bottenberg, M. M., Wall, G. C., Harvey, R. L., & Habib, S. (2007). Oral aloe vera-induced hepatitis. *The Annals of Pharmacotherapy, 41*(10), 1740–1743. <https://doi.org/10.1345/aph.1K132>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Sabila.html)

### Green chiretta (*Andrographis paniculata*)

- Steps, fever, sore throat and colds: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Sinta.html)
- Study (review): Hu, X. Y., Wu, R. H., Logue, M., Blondel, C., Lai, L. Y. W., Stuart, B., Flower, A., Fei, Y. T., Moore, M., Shepherd, J., Liu, J. P., & Lewith, G. (2017). Andrographis paniculata (Chuān Xīn Lián) for symptomatic relief of acute respiratory tract infections in adults and children: A systematic review and meta-analysis. *PLOS ONE, 12*(8), e0181780. <https://doi.org/10.1371/journal.pone.0181780> Limit: Many products were mixtures, and few reports said how they were made or checked.
- Study (trial): Thamlikitkul, V., Dechatiwongse, T., Theerapong, S., Chantrakul, C., Boonroj, P., Punkrut, W., Ekpalakorn, W., Boontaeng, N., Taechaiya, S., & Petcharoen, S. (1991). Efficacy of Andrographis paniculata, Nees for pharyngotonsillitis in adults. *Journal of the Medical Association of Thailand, 74*(10), 437–442. <https://pubmed.ncbi.nlm.nih.gov/1797953/> Limit: There was no placebo group, and most sore throats get better within a week.
- Safety: Worakunphanich, W., Thavorncharoensap, M., Youngkong, S., Thadanipon, K., & Thakkinstian, A. (2021). Safety of Andrographis paniculata: A systematic review and meta-analysis. *Pharmacoepidemiology and Drug Safety, 30*(6), 727–739. <https://doi.org/10.1002/pds.5190>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Sinta.html)

### Lemongrass (*Cymbopogon citratus*)

- Steps, loose bowels and stomach discomfort: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Tanglad.html)
- Steps, aching back and sprains: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Tanglad.html)
- Study (trial): Ekpenyong, C. E., Daniel, N. E., & Antai, A. B. (2015). Effect of lemongrass tea consumption on estimated glomerular filtration rate and creatinine clearance rate. *Journal of Renal Nutrition, 25*(1), 57–66. <https://doi.org/10.1053/j.jrn.2014.08.005> Limit: No group went without the tea. The authors call the kidney change an unwanted effect.
- Study (trial): Leite, J. R., Seabra, M. d. e.  . L., Maluf, E., Assolant, K., Suchecki, D., Tufik, S., Klepacz, S., Calil, H. M., & Carlini, E. A. (1986). Pharmacology of lemongrass (Cymbopogon citratus Stapf). III. Assessment of eventual toxic, hypnotic and anxiolytic effects on humans. *Journal of Ethnopharmacology, 17*(1), 75–83. <https://doi.org/10.1016/0378-8741(86)90074-7> Limit: An older, small study in healthy people.
- Study (trial): Satthanakul, P., Taweechaisupapong, S., Paphangkorakit, J., Pesee, M., Timabut, P., & Khunkitti, W. (2015). Antimicrobial effect of lemongrass oil against oral malodour micro-organisms and the pilot study of safety and efficacy of lemongrass mouthrinse on oral malodour. *Journal of Applied Microbiology, 118*(1), 11–17. <https://doi.org/10.1111/jam.12667> Limit: A pilot study of a made product, not tea or the raw stalk.
- Safety: Ekpenyong, C. E., Daniel, N. E., & Antai, A. B. (2015). Effect of lemongrass tea consumption on estimated glomerular filtration rate and creatinine clearance rate. *Journal of Renal Nutrition, 25*(1), 57–66. <https://doi.org/10.1053/j.jrn.2014.08.005>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Tanglad.html)

### Hairy spurge (*Euphorbia hirta*)

- Steps, fever, and by many people for dengue: [Tawa-tawa survey, Acta Medica Philippina, 2018](https://actamedicaphilippina.upm.edu.ph/index.php/acta/article/view/325)
- Study (review): Perera, S. D., Jayawardena, U. A., & Jayasinghe, C. D. (2018). Potential Use of Euphorbia hirta for Dengue: A Systematic Review of Scientific Evidence. *Journal of Tropical Medicine, 2018*, 2048530. <https://doi.org/10.1155/2018/2048530> Limit: The authors say there are too few studies and ask for well-controlled human trials.
- Study (before): Mir, M., Khurshid, R., & Aftab, R. (2012). Management of thrombocytopenia and flu-like symptoms in dengue patients with herbal water of Euphorbia hirta. *Journal of Ayub Medical College, Abbottabad, 24*(3-4), 6–9. <https://pubmed.ncbi.nlm.nih.gov/24669596/> Limit: Everyone took it, so we cannot tell it apart from normal recovery and hospital care.
- Study (overview): de Guzman, G. Q., Dacanay, A. T., Andaya, B. A., & Alejandro, G. J. (2016). Ethnopharmacological studies on the uses of Euphorbia hirta in the treatment of dengue in selected indigenous communities in Pangasinan (Philippines). *Journal of Intercultural Ethnopharmacology, 5*(3), 239–243. <https://doi.org/10.5455/jice.20160330124637> Limit: This records tradition. It does not show that it works.
- Safety: <https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue>
- Appearance: [StuartXchange](https://www.stuartxchange.org/GatasGatas.html)

### Coleus (*Coleus scutellarioides*)

- Steps, bruises and sprains: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Mayana.html)
- Steps, headache: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Mayana.html)
- Appearance: [StuartXchange](https://www.stuartxchange.org/Mayana.html)

### Hibiscus (*Hibiscus rosa-sinensis*)

- Steps, boils (pigsa): [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Gumamela.html)
- Study (before): Maralit Bruan, M. J., & Tianco, E. A. (2019). Efficacy and Safety of 4% Hibiscus rosa-sinensis Leaf Extract Ointment as an Adjunct Treatment to Compression Stockings on the Closure of Venous Leg Ulcers: A Pilot Study. *Wounds, 31*(9), 236–241. <https://pubmed.ncbi.nlm.nih.gov/31298659/> Limit: There was no comparison group, and the stockings alone help. It did not test boils or raw leaves.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Gumamela.html)

### Mother of cacao (*Gliricidia sepium*)

- Steps, scabies (galis): [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, rashes and wounds: [Field survey, Ayta communities, Bataan, 2022](https://nopr.niscpr.res.in/bitstream/123456789/60193/1/IJTK%20Vol.21(3)%20595-604.pdf)
- Study (review): Pasion, G. C. S., Montilla, L. P., & Genuino, R. F. (2025). Efficacy and Safety of Gliricidia sepium, Senna alata, and Tinospora rumphii in the Treatment of Filipino Patients with Scabies: A Systematic Review and Meta-analysis. *Acta Medica Philippina, 59*(18), 16–37. <https://doi.org/10.47895/amp.vi0.11461> Limit: The trials used prepared ointments and similar products. It has not been compared with permethrin, the usual first choice.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Kakawati.html)

### Tinospora (*Tinospora crispa*)

- Steps, scabies (galis): [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Makabuhay.html)
- Steps, oil for sore joints: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Makabuhay.html)
- Study (review): Pasion, G. C. S., Montilla, L. P., & Genuino, R. F. (2025). Efficacy and Safety of Gliricidia sepium, Senna alata, and Tinospora rumphii in the Treatment of Filipino Patients with Scabies: A Systematic Review and Meta-analysis. *Acta Medica Philippina, 59*(18), 16–37. <https://doi.org/10.47895/amp.vi0.11461> Limit: The certainty was very low.
- Study (report): Huang, W. T., Tu, C. Y., Wang, F. Y., & Huang, S. T. (2019). Literature review of liver injury induced by Tinospora crispa associated with two cases of acute fulminant hepatitis. *Complementary Therapies in Medicine, 42*, 286–291. <https://doi.org/10.1016/j.ctim.2018.11.028> Limit: Case reports cannot show how often this happens.
- Safety: Huang, W. T., Tu, C. Y., Wang, F. Y., & Huang, S. T. (2019). Literature review of liver injury induced by Tinospora crispa associated with two cases of acute fulminant hepatitis. *Complementary Therapies in Medicine, 42*, 286–291. <https://doi.org/10.1016/j.ctim.2018.11.028>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Makabuhay.html)

### Cat’s whiskers (*Orthosiphon aristatus*)

- Steps, difficult urination, gout: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (lab): Wang, Q., Wang, J., Li, N., Liu, J., Zhou, J., Zhuang, P., & Chen, H. (2022). A Systematic Review of Orthosiphon stamineus Benth. in the Treatment of Diabetes and Its Complications. *Molecules, 27*(2). <https://doi.org/10.3390/molecules27020444> Limit: The authors said more study is needed. It does not show that the tea helps people with kidney stones or gout.
- Appearance: [StuartXchange](https://www.stuartxchange.org/KablingGubat.html)

### Gotu kola (*Centella asiatica*)

- Steps, boils and mumps: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, high fever: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, difficult urination: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Arribas-López, E., Zand, N., Ojo, O., Snowden, M. J., & Kochhar, T. (2022). A Systematic Review of the Effect of Centella asiatica on Wound Healing. *International Journal of Environmental Research and Public Health, 19*(6). <https://doi.org/10.3390/ijerph19063266> Limit: There were too few trials to combine. Raw leaves were not what was tested.
- Appearance: [StuartXchange](https://www.stuartxchange.org/TakipKohol.html)

### Papaya (*Carica papaya*)

- Steps, constipation: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Papaya.html)
- Steps, dengue, as many people do it: Common household practice, no written source found
- Study (review): Rajapakse, S., de Silva, N. L., Weeratunga, P., Rodrigo, C., Sigera, C., & Fernando, S. D. (2019). Carica papaya extract in dengue: a systematic review and meta-analysis. *BMC Complementary and Alternative Medicine, 19*(1), 265. <https://doi.org/10.1186/s12906-019-2678-2> Limit: The evidence was low quality. The authors said it is not enough to judge, and nothing showed that it prevents bleeding, shock or death.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Papaya.html)

### Bilimbi (*Averrhoa bilimbi*)

- Steps, itchy skin, mumps and pimples: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Kamias.html)
- Steps, cough: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Kamias.html)
- Study (report): Nair, S., George, J., Kumar, S., & Gracious, N. (2014). Acute Oxalate Nephropathy following Ingestion of Averrhoa bilimbi Juice. *Case Reports in Nephrology, 2014*, 240936. <https://doi.org/10.1155/2014/240936> Limit: Only two cases, but other reports describe the same harm.
- Safety: Nair, S., George, J., Kumar, S., & Gracious, N. (2014). Acute Oxalate Nephropathy following Ingestion of Averrhoa bilimbi Juice. *Case Reports in Nephrology, 2014*, 240936. <https://doi.org/10.1155/2014/240936>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Kamias.html)

### Bird’s eye chili (*Capsicum frutescens*)

- Steps, arthritis and rheumatism: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, colds, in soup: Common household practice, no written source found
- Study (review): Tshering, G., Posadzki, P., & Kongkaew, C. (2024). Efficacy and safety of topical capsaicin in the treatment of osteoarthritis pain: A systematic review and meta-analysis. *Phytotherapy Research, 38*(7), 3695–3705. <https://doi.org/10.1002/ptr.8223> Limit: The certainty was low to very low. These were measured creams, not crushed chili.
- Appearance: [StuartXchange](https://www.stuartxchange.org/SilingLabuyo.html)

### Mugwort (*Artemisia vulgaris*)

- Steps, cough: [Field survey, Ayta communities, Bataan, 2022](https://nopr.niscpr.res.in/bitstream/123456789/60193/1/IJTK%20Vol.21(3)%20595-604.pdf)
- Steps, headache: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)

### Avocado (*Persea americana*)

- Steps, loose bowels, difficult urination: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, sunburn: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Abukado.html)
- Appearance: [StuartXchange](https://www.stuartxchange.org/Abukado.html)

### Java plum (*Syzygium cumini*)

- Steps, sore gums and mouth sores: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Duhat.html)
- Steps, sore throat and loose bowels: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (trial): Teixeira, C. C., Fuchs, F. D., Weinert, L. S., & Esteves, J. (2006). The efficacy of folk medicines in the management of type 2 diabetes mellitus: results of a randomized controlled trial of Syzygium cumini (L.) Skeels. *Journal of Clinical Pharmacy and Therapeutics, 31*(1), 1–5. <https://doi.org/10.1111/j.1365-2710.2006.00700.x> Limit: A small trial of the leaves, not the fruit or seeds.
- Safety: Teixeira, C. C., Fuchs, F. D., Weinert, L. S., & Esteves, J. (2006). The efficacy of folk medicines in the management of type 2 diabetes mellitus: results of a randomized controlled trial of Syzygium cumini (L.) Skeels. *Journal of Clinical Pharmacy and Therapeutics, 31*(1), 1–5. <https://doi.org/10.1111/j.1365-2710.2006.00700.x>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Duhat.html)

### Corn silk (*Zea mays*)

- Steps, difficult urination: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Shi, S., Li, S., Li, W., & Xu, H. (2019). Corn Silk Tea for Hypertension: A Systematic Review and Meta-Analysis of Randomized Controlled Trials. *Evidence-Based Complementary and Alternative Medicine, 2019*, 2915498. <https://doi.org/10.1155/2019/2915498> Limit: Most trials were poorly done. None replaced medicine with tea, and none tested urine infection or kidney stones.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Mais.html)

### Onion (*Allium cepa*)

- Steps, colds and sore throat: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Sibuyas.html)
- Appearance: [StuartXchange](https://www.stuartxchange.org/Sibuyas.html)

## Home remedies

### Salt water gargle

- Steps, sore throat: [NHS, sore throat](https://www.nhs.uk/symptoms/sore-throat/)
- Study (trial): Satomura, K., Kitamura, T., Kawamura, T., Shimbo, T., Watanabe, M., Kamei, M., Takano, Y., Tamakoshi, A., & Great Cold Investigators-I (2005). Prevention of upper respiratory tract infections by gargling: a randomized trial. *American Journal of Preventive Medicine, 29*(4), 302–307. <https://doi.org/10.1016/j.amepre.2005.06.013> Limit: It tested water without salt, to prevent colds. It did not test sore throat relief.

### Salt water mouth rinse

- Steps, toothache or mouth sore: [NHS, toothache](https://www.nhs.uk/symptoms/toothache/)
- Study (review): Adekunle, A. A., Egbunah, U. P., Erinoso, O. A., & Adeyemo, W. L. (2021). Effectiveness of warm saline mouth bath in preventing alveolar osteitis: A systematic review and meta-analysis. *Journal of Cranio-Maxillo-Facial Surgery, 49*(10), 980–988. <https://doi.org/10.1016/j.jcms.2021.09.001> Limit: Most of the studies had a high risk of bias. It did not test toothache.

### Salt water nose rinse

- Steps, blocked nose: [NHS, sinusitis](https://www.nhs.uk/conditions/sinusitis-sinus-infection/)
- Study (review): King, D., Mitchell, B., Williams, C. P., & Spurling, G. K. (2015). Saline nasal irrigation for acute upper respiratory tract infections. *The Cochrane Database of Systematic Reviews, 2015*(4), CD006821. <https://doi.org/10.1002/14651858.CD006821.pub3> Limit: The trials were small and at high risk of bias.
- Safety: <https://www.fda.gov/consumers/consumer-updates/rinsing-your-sinuses-neti-pots-safe>

### Washing a small wound

- Steps, small cuts and scrapes: [NHS, cuts and grazes](https://www.nhs.uk/conditions/cuts-and-grazes/)
- Study (review): Fernandez, R., Green, H. L., Griffiths, R., Atkinson, R. A., & Ellwood, L. J. (2022). Water for wound cleansing. *The Cochrane Database of Systematic Reviews, 9*(9), CD003861. <https://doi.org/10.1002/14651858.CD003861.pub4> Limit: All the evidence was low or very low certainty.
- Safety: <https://www.who.int/news-room/fact-sheets/detail/rabies>

### Oresol and home rehydration drink

- Steps, best choice: an oresol sachet: [WHO, diarrhoeal disease](https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease)
- Steps, backup: if you have no sachet: [Rehydration Project, ORS made at home](https://www.wiredhealthresources.net/presentations/500/story_content/external_files/Oral_Rehydration_Solutions_ORS_Made_at_Home--Rehydration_Project.pdf)
- Study (trial): Pizarro, D., Posada, G., Sandi, L., & Moran, J. R. (1991). Rice-based oral electrolyte solutions for the management of infantile diarrhea. *The New England Journal of Medicine, 324*(8), 517–521. <https://doi.org/10.1056/NEJM199102213240802> Limit: These were measured medical mixes, not home recipes.
- Safety: <https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease>

### Cool running water for burns

- Steps, burns and scalds: [NHS, burns and scalds](https://www.nhs.uk/conditions/burns-and-scalds/)
- Safety: <https://www.who.int/news-room/fact-sheets/detail/burns>

### Calamondin

- Steps, warm calamondin drink for colds: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Kalamansi.html)
- Steps, dry cough, roasted fruit: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, nausea and faintness: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Kalamansi.html)
- Study (overview): Venkatachalam, K., Charoenphun, N., Srean, P., Yuvanatemiya, V., Pipatpanukul, C., Pakeechai, K., Parametthanuwat, T., & Wongsa, J. (2023). Phytochemicals, Bioactive Properties and Commercial Potential of Calamondin (Citrofortunella microcarpa) Fruits: A Review. *Molecules, 28*(8). <https://doi.org/10.3390/molecules28083401> Limit: We found no trial of calamondin for cough or colds.
- Study (review): Hemilä, H., & Chalker, E. (2013). Vitamin C for preventing and treating the common cold. *The Cochrane Database of Systematic Reviews, 2013*(1), CD000980. <https://doi.org/10.1002/14651858.CD000980.pub4> Limit: Starting it after the cold began did not help consistently. These were vitamin C supplements, not juice.
- Safety: <https://dermnetnz.org/topics/phytophotodermatitis>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Kalamansi.html)

### Honey

- Steps, hot lemon or calamondin with honey: [NHS, cough](https://www.nhs.uk/symptoms/cough/)
- Study (review): Oduwole, O., Udoh, E. E., Oyo-Ita, A., & Meremikwu, M. M. (2018). Honey for acute cough in children. *The Cochrane Database of Systematic Reviews, 4*(4), CD007094. <https://doi.org/10.1002/14651858.CD007094.pub5> Limit: Most children were treated for only one night.
- Study (review): Abuelgasim, H., Albury, C., & Lee, J. (2021). Effectiveness of honey for symptomatic relief in upper respiratory tract infections: a systematic review and meta-analysis. *BMJ Evidence-Based Medicine, 26*(2), 57–64. <https://doi.org/10.1136/bmjebm-2020-111336> Limit: Few studies compared it with a placebo.
- Safety: <https://www.nhs.uk/conditions/botulism/>

### Rice water and porridge

- Steps, upset stomach: Common household practice, no written source found
- Study (trial): Pizarro, D., Posada, G., Sandi, L., & Moran, J. R. (1991). Rice-based oral electrolyte solutions for the management of infantile diarrhea. *The New England Journal of Medicine, 324*(8), 517–521. <https://doi.org/10.1056/NEJM199102213240802> Limit: Rice water made at home does not have measured salts, so the result does not apply to it.

### Green cooking banana

- Steps, loose bowels: Common household practice, no written source found
- Steps, fever and headache: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (review): Gallo Ruelas, M., Gomez-Herrera, G. P., Noa-Peralta, K. F., Regalado-Palacios, G., Soria-Mamani, M., & Rojas-Armas, J. P. (2024). Role of green banana consumption in the treatment of acute and persistent diarrhea in children: a systematic review and meta-analysis of randomized controlled trials. *European Journal of Pediatrics, 183*(9), 3705–3718. <https://doi.org/10.1007/s00431-024-05679-0> Limit: The children also had usual treatment. It was not tested in adults.
- Appearance: [StuartXchange](https://www.stuartxchange.org/Saging.html)

### Young coconut water

- Steps, difficult urination, thirst: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Study (trial): Saat, M., Singh, R., Sirisinghe, R. G., & Nawawi, M. (2002). Rehydration after exercise with fresh young coconut water, carbohydrate-electrolyte beverage and plain water. *Journal of Physiological Anthropology and Applied Human Science, 21*(2), 93–104. <https://doi.org/10.2114/jpa.21.93> Limit: They were healthy people after exercise. It did not test diarrhea or urine infection.

### Tamarind

- Steps, fever drink: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Sampalok.html)
- Steps, constipation: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Sampalok.html)
- Steps, cough: [Field survey, Ayta communities, Bataan, 2022](https://nopr.niscpr.res.in/bitstream/123456789/60193/1/IJTK%20Vol.21(3)%20595-604.pdf)
- Appearance: [StuartXchange](https://www.stuartxchange.org/Sampalok.html)

### Vinegar

- Steps, jellyfish sting: [MedlinePlus, jellyfish stings](https://medlineplus.gov/ency/article/002845.htm)
- Steps, fever cloth: Common household practice, no written source found
- Study (review): McGee, R. G., Webster, A. C., Lewis, S. R., & Welsford, M. (2023). Interventions for the symptoms and signs resulting from jellyfish stings. *The Cochrane Database of Systematic Reviews, 6*(6), CD009688. <https://doi.org/10.1002/14651858.CD009688.pub3> Limit: The certainty of all the evidence was very low, and jellyfish differ by place.

### Hot soup and warm drinks

- Steps, colds and body aches: Common household practice, no written source found
- Study (trial): Sanu, A., & Eccles, R. (2008). The effects of a hot drink on nasal airflow and symptoms of common cold and flu. *Rhinology, 46*(4), 271–275. <https://pubmed.ncbi.nlm.nih.gov/19145994/> Limit: It did not open the nose when measured, and part may be a placebo effect.
- Study (lab): Rennard, B. O., Ertl, R. F., Gossman, G. L., Robbins, R. A., & Rennard, S. I. (2000). Chicken soup inhibits neutrophil chemotaxis in vitro. *Chest, 118*(4), 1150–1157. <https://doi.org/10.1378/chest.118.4.1150> Limit: It was not tested in people.

### Steam breathing and steam bath

- Steps, a stuffy nose, the safer way: Common household practice, no written source found
- Steps, how steam breathing is traditionally done: Common household practice, no written source found
- Steps, herbal bath and smoke after childbirth: [Suob, StuartXchange](https://www.stuartxchange.org/Suob.html)
- Study (review): Singh, M., Singh, M., Jaiswal, N., & Chauhan, A. (2017). Heated, humidified air for the common cold. *The Cochrane Database of Systematic Reviews, 8*(8), CD001728. <https://doi.org/10.1002/14651858.CD001728.pub6> Limit: It tested a machine, not a basin of boiling water.
- Study (report): Scarborough, A., Scarborough, O., Abdi, H., & Atkins, J. (2021). Steam inhalation: More harm than good? Perspective from a UK burns centre. *Burns, 47*(3), 721–727. <https://doi.org/10.1016/j.burns.2020.08.010> Limit: It counts only people admitted to hospital.

### Lukewarm sponge bath

- Steps, comfort during a fever: Common household practice, no written source found
- Study (review): Meremikwu, M., & Oyo-Ita, A. (2003). Physical methods for treating fever in children. *The Cochrane Database of Systematic Reviews, 2003*(2), CD004264. <https://doi.org/10.1002/14651858.CD004264> Limit: Shivering was more common. Today the UK health service advises against sponging a child, because fever is a normal response.
- Safety: <https://www.nhs.uk/symptoms/fever-in-children/>

### Warm sitz bath

- Steps, piles and small tears: [NHS, anal fissure](https://www.nhs.uk/conditions/anal-fissure/)
- Study (trial): Gupta, P. (2006). Randomized, controlled study comparing sitz-bath and no-sitz-bath treatments in patients with acute anal fissures. *ANZ Journal of Surgery, 76*(8), 718–721. <https://doi.org/10.1111/j.1445-2197.2006.03838.x> Limit: Healing and pain were not clearly better, and two people got a rash.

### Warm and cold compress

- Steps, stye (kuliti): [NHS, stye](https://www.nhs.uk/conditions/stye/)
- Steps, fresh sprain: Common household practice, no written source found
- Study (review): Lindsley, K., Nichols, J. J., & Dickersin, K. (2017). Non-surgical interventions for acute internal hordeolum. *The Cochrane Database of Systematic Reviews, 1*(1), CD007742. <https://doi.org/10.1002/14651858.CD007742.pub4> Limit: The advice comes from experience, not from studies.

### Coconut oil

- Steps, dry, itchy skin: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Steps, massage for sore muscles: [Massage precautions, New York State](https://www.op.nysed.gov/professions/massage-therapy/precautions-massagebodywork-therapy)
- Study (trial): Evangelista, M. T., Abad-Casintahan, F., & Lopez-Villafuerte, L. (2014). The effect of topical virgin coconut oil on SCORAD index, transepidermal water loss, and skin capacitance in mild to moderate pediatric atopic dermatitis: a randomized, double-blind, clinical trial. *International Journal of Dermatology, 53*(1), 100–108. <https://doi.org/10.1111/ijd.12339> Limit: It was one trial, and it did not test infected skin.
- Study (trial): Agero, A. L., & Verallo-Rowell, V. M. (2004). A randomized double-blind controlled trial comparing extra virgin coconut oil with mineral oil as a moisturizer for mild to moderate xerosis. *Dermatitis, 15*(3), 109–116. <https://doi.org/10.2310/6620.2004.04006> Limit: A small study of mild dryness only.

### Betel leaf and warm oil

- Steps, cough, or a gassy belly: [Field survey, Santol, La Union, 2017](https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf)
- Safety: <https://www.who.int/news-room/fact-sheets/detail/oral-health>
- Appearance: [StuartXchange](https://www.stuartxchange.org/Ikmo.html)

### Salt water nose drops for babies

- Steps, stuffy nose in a baby: [MedlinePlus, stuffy nose in children](https://medlineplus.gov/ency/article/003051.htm)

### Warm salt water foot soak

- Steps, ingrown toenail: [NHS, ingrown toenail](https://www.nhs.uk/conditions/ingrown-toenail/)
- Steps, before bed: Common household practice, no written source found
- Study (review): Chang, S. Y., Lee, Y. C., Hung, H. Y., Chen, C. T., Fang, C. J., & Chen, Y. C. (2025). A Systematic Review and Meta-Analysis of Footbath Effects and Optimal Procedures to Improve Sleep in Older Adults. *Scandinavian Journal of Caring Sciences, 39*(3), e70118. <https://doi.org/10.1111/scs.70118> Limit: Sleep was judged by the people themselves. It did not test salt.

### Hot water bag for period pain

- Steps, period cramps: [NHS, period pain](https://www.nhs.uk/symptoms/period-pain/)
- Study (review): Jo, J., & Lee, S. H. (2018). Heat therapy for primary dysmenorrhea: A systematic review and meta-analysis of its effects on pain relief and quality of life. *Scientific Reports, 8*(1), 16252. <https://doi.org/10.1038/s41598-018-34303-z> Limit: The trials were few and small.

### Cupping

- Steps, how it is traditionally done: Common household practice, no written source found
- Study (review): Zhang, Z., Pasapula, M., Wang, Z., Edwards, K., & Norrish, A. (2024). The effectiveness of cupping therapy on low back pain: A systematic review and meta-analysis of randomized control trials. *Complementary Therapies in Medicine, 80*, 103013. <https://doi.org/10.1016/j.ctim.2024.103013> Limit: The studies differed a lot, and people know when they are being cupped, which can change what they report.
- Safety: <https://www.nccih.nih.gov/health/cupping>

### Alum

- Steps, underarm odor, sweaty feet: [Tawas, StuartXchange](https://www.stuartxchange.org/Tawas.html)

### Vine bark shampoo

- Steps, dandruff: [Philippine Medicinal Plants, StuartXchange](https://www.stuartxchange.org/Gugo.html)

### Fine comb for lice

- Steps, head lice and nits: [NHS, head lice and nits](https://www.nhs.uk/conditions/head-lice-and-nits/)

### Oil drops for earwax

- Steps, earwax: [NHS, earwax build-up](https://www.nhs.uk/conditions/earwax-build-up/)
- Study (review): Aaron, K., Cooper, T. E., Warner, L., & Burton, M. J. (2018). Ear drops for the removal of ear wax. *The Cochrane Database of Systematic Reviews, 7*(7), CD012171. <https://doi.org/10.1002/14651858.CD012171.pub2> Limit: There was no high-quality evidence.

### Stopping a nosebleed

- Steps, nosebleed: [NHS, nosebleed](https://www.nhs.uk/conditions/nosebleed/)
- Safety: <https://www.nhs.uk/conditions/nosebleed/>

### Hiccup tricks

- Steps, hiccups: [NHS, hiccups](https://www.nhs.uk/symptoms/hiccups/)
- Safety: <https://www.nhs.uk/symptoms/hiccups/>

## Safety rules shown on the pages

- Ask a doctor or pharmacist before you swallow any herb if you take medicine every day. Herbs can change how statins, antidepressants, metformin, ramipril, warfarin and birth control pills work. [NHS](https://www.nhs.uk/tests-and-treatments/herbal-medicines-and-complementary-therapies/)
- Do not use herbal medicine while pregnant or breastfeeding, or give it to a child, unless a doctor agrees. Most have not been tested for them. [NHS](https://www.nhs.uk/tests-and-treatments/herbal-medicines-and-complementary-therapies/)
- Having surgery or dental work? Tell the surgeon or dentist about every herb you use. Some raise the risk of bleeding. [NCCIH](https://www.nccih.nih.gov/health/using-dietary-supplements-wisely)
- Make only what you will use that day. Use a clay, enamel or stainless pot, not aluminum or plastic. [StuartXchange](https://www.stuartxchange.org/Preparation.html)
- Test first. Put a little on a spot the size of a coin, on the inside of your arm, twice a day for 7 to 10 days. If it itches, burns, swells or turns red, wash it off and do not use it. [American Academy of Dermatology](https://www.aad.org/public/everyday-care/skin-care-secrets/prevent-skin-problems/test-skin-care-products)
- Swallowed too much, or the wrong plant? Call the UP-PGH National Poison Management and Control Center at (02) 8524-1078. If the person cannot breathe well or cannot be woken, call 911. [UP Manila](https://www.upm.edu.ph/?p=10808)

## Facilities

The rest of the country is generated by `tools/places.py` from [PhilHealth's hospital list](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/HOSP_093026.pdf) (1,934 rows), its [Yakap list](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/YAKAP.pdf) (4,300 rows) and the [HOT export of OpenStreetMap health facilities](https://data.humdata.org/dataset/hotosm_phl_health_facilities) (1 Dec 2026, ODbL). The 43 rows below were checked by hand.

H rows: PhilHealth hospital list. Y rows: PhilHealth Yakap list. A dash means no confident map match, so the app shows no pin.

| Row | Name | City | OpenStreetMap |
|---|---|---|---|
| H1284 | Adventist Hospital – Cebu | Cebu City | [way/290897615](https://www.openstreetmap.org/way/290897615) |
| H1285 | ACE Medical Center – Cebu | Cebu City | [way/1361864477](https://www.openstreetmap.org/way/1361864477) |
| H1286 | Camp Lapu-Lapu Station Hospital | Cebu City | [node/4557994389](https://www.openstreetmap.org/node/4557994389) |
| H1287 | Cebu (Velez) General Hospital | Cebu City | [way/611916620](https://www.openstreetmap.org/way/611916620) |
| H1288 | Cebu City Medical Center | Cebu City | [way/1330059248](https://www.openstreetmap.org/way/1330059248) |
| H1289 | Cebu Doctors’ University Hospital | Cebu City | [relation/12661604](https://www.openstreetmap.org/relation/12661604) |
| H1290 | Cebu Maternity Hospital | Cebu City | [way/156273571](https://www.openstreetmap.org/way/156273571) |
| H1292 | Chong Hua Hospital | Cebu City | [relation/17697806](https://www.openstreetmap.org/relation/17697806) |
| H1294 | Perpetual Succour Hospital of Cebu | Cebu City | [relation/18219761](https://www.openstreetmap.org/relation/18219761) |
| H1296 | Saint Anthony Mother and Child Hospital | Cebu City | [way/854173536](https://www.openstreetmap.org/way/854173536) |
| H1297 | Southwestern University Medical Center | Cebu City | [way/612407069](https://www.openstreetmap.org/way/612407069) |
| H1298 | St. Vincent General Hospital, Cebu | Cebu City | [way/156274043](https://www.openstreetmap.org/way/156274043) |
| H1299 | Vicente Sotto Memorial Medical Center | Cebu City | [relation/17012112](https://www.openstreetmap.org/relation/17012112) |
| H1300 | Visayas Med – Cebu | Cebu City | [way/1418853452](https://www.openstreetmap.org/way/1418853452) |
| H1265 | Cebu South Medical Center | Talisay City | [way/401890728](https://www.openstreetmap.org/way/401890728) |
| H1276 | Mendero Medical Center | Consolacion | [way/374382271](https://www.openstreetmap.org/way/374382271) |
| H1277 | Minglanilla District Hospital | Minglanilla | [node/8082916721](https://www.openstreetmap.org/node/8082916721) |
| H1305 | Our Lady of the Rule Maternity and General Hospital | Lapu-Lapu City | [way/1420297877](https://www.openstreetmap.org/way/1420297877) |
| H1307 | Amosup Seamen’s Hospital – Cebu | Mandaue City | [way/346433103](https://www.openstreetmap.org/way/346433103) |
| H1308 | Chong Hua Hospital Mandaue | Mandaue City | [way/610106337](https://www.openstreetmap.org/way/610106337) |
| H1309 | Eversley Childs Sanitarium and General Hospital | Mandaue City | [way/898099403](https://www.openstreetmap.org/way/898099403) |
| H1310 | Mandaue City Hospital | Mandaue City | [way/210155777](https://www.openstreetmap.org/way/210155777) |
| H1311 | The Hospital at Maayo | Mandaue City | [node/13821948063](https://www.openstreetmap.org/node/13821948063) |
| H1312 | University of Cebu Medical Center | Mandaue City | [way/935225355](https://www.openstreetmap.org/way/935225355) |
| H1313 | Women’s and Children’s Community Hospital | Mandaue City | [node/10567964709](https://www.openstreetmap.org/node/10567964709) |
| H1224 | ACE Medical Center – Bohol | Tagbilaran City | [way/1044383918](https://www.openstreetmap.org/way/1044383918) |
| H1239 | Governor Celestino Gallares Memorial Medical Center | Tagbilaran City | [way/242261718](https://www.openstreetmap.org/way/242261718) |
| H1241 | Holy Name University Medical Center | Tagbilaran City | [relation/15321244](https://www.openstreetmap.org/relation/15321244) |
| H1243 | Maribojoc Community Hospital | Maribojoc | [way/1378827413](https://www.openstreetmap.org/way/1378827413) |
| H1244 | Medical Mission Group Hospital | Tagbilaran City | [way/242558918](https://www.openstreetmap.org/way/242558918) |
| H1246 | Ramiro Community Hospital | Tagbilaran City | [way/256675440](https://www.openstreetmap.org/way/256675440) |
| Y2875 | Cebu City Health Department | Cebu City | [way/402566579](https://www.openstreetmap.org/way/402566579) |
| Y2876 | Carreta Health Center | Cebu City | [node/13044386738](https://www.openstreetmap.org/node/13044386738) |
| Y2877 | Inayawan Health Center | Cebu City | [way/472435812](https://www.openstreetmap.org/way/472435812) |
| Y2879 | Pasil Health Center | Cebu City | [node/11282488816](https://www.openstreetmap.org/node/11282488816) |
| Y2885 | Glory Reborn | Cebu City | [node/7815546585](https://www.openstreetmap.org/node/7815546585) |
| Y2892 | Maxicare Primary Care Center, Cebu Business Park | Cebu City | [way/150954402](https://www.openstreetmap.org/way/150954402) |
| Y2900 | Supercare Medical Services | Cebu City | [node/9395626417](https://www.openstreetmap.org/node/9395626417) |
| Y2857 | Talisay City Health Office – Rural Health Unit I | Talisay City | - |
| Y2737 | IMAP Lying-in Clinic, Calceta Main | Tagbilaran City | [way/360986757](https://www.openstreetmap.org/way/360986757) |
| Y2763 | Tagbilaran City Primary Care Facility | Tagbilaran City | - |
| Y2751 | Panglao Primary Health Care Facility | Panglao | [way/652324700](https://www.openstreetmap.org/way/652324700) |
| Y2739 | IMAP Lying-in Clinic, Panglao Branch | Panglao | - |

Files: [HOSP_093026.pdf](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/HOSP_093026.pdf) (30 Sep 2026) and [YAKAP.pdf](https://www.philhealth.gov.ph/partners/providers/facilities/accredited/YAKAP.pdf) (30 Nov 2026). Phone numbers were transcribed, never test-called. This is a subset of Cebu and Bohol. Coordinates © OpenStreetMap contributors, ODbL. A pin may not mark the entrance.

## Other

- Emergency number and link: [Philippine emergency hotlines](https://ehotlines.e.gov.ph/).
- Pharmacist questions: [US FDA, Stop Learn Go](https://www.fda.gov/drugs/information-consumers-and-patients-drugs/stop-learn-go-tips-talking-your-pharmacist-learn-how-use-medicines-safely).
- Map: [OpenFreeMap](https://openfreemap.org/), free, no key, attribution required.
- Pictures and fonts: [LICENSES.md](../LICENSES.md). The yerba buena plate shows the related *Mentha arvensis*. The niyog-niyogan and tsaang-gubat plates use Blanco's older names.
