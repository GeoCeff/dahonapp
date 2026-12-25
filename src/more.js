"use strict";
// Fourteen more herbs and ten more home remedies, added 25 Dec 2026 in the same shape
// as data.js and remedies.js. Text is [English, Filipino, Cebuano].
if (typeof module !== "undefined") Object.assign(globalThis, require("./data.js"), require("./remedies.js"));
Object.assign(refs, {
  mayana: ["https://www.stuartxchange.org/Mayana.html", "Philippine Medicinal Plants, StuartXchange"],
  gumamela: ["https://www.stuartxchange.org/Gumamela.html", "Philippine Medicinal Plants, StuartXchange"],
  makabuhay: ["https://www.stuartxchange.org/Makabuhay.html", "Philippine Medicinal Plants, StuartXchange"],
  papaya: ["https://www.stuartxchange.org/Papaya.html", "Philippine Medicinal Plants, StuartXchange"],
  kamias: ["https://www.stuartxchange.org/Kamias.html", "Philippine Medicinal Plants, StuartXchange"],
  duhat: ["https://www.stuartxchange.org/Duhat.html", "Philippine Medicinal Plants, StuartXchange"],
  mais: ["https://www.stuartxchange.org/Mais.html", "Philippine Medicinal Plants, StuartXchange"],
  sibuyas: ["https://www.stuartxchange.org/Sibuyas.html", "Philippine Medicinal Plants, StuartXchange"],
  gugo: ["https://www.stuartxchange.org/Gugo.html", "Philippine Medicinal Plants, StuartXchange"],
  tawas: ["https://www.stuartxchange.org/Tawas.html", "Tawas, StuartXchange"],
  wax: ["https://www.nhs.uk/conditions/earwax-build-up/", "NHS, earwax build-up"],
  period: ["https://www.nhs.uk/symptoms/period-pain/", "NHS, period pain"],
  nosebleed: ["https://www.nhs.uk/conditions/nosebleed/", "NHS, nosebleed"],
  lice: ["https://www.nhs.uk/conditions/head-lice-and-nits/", "NHS, head lice and nits"],
  hiccups: ["https://www.nhs.uk/symptoms/hiccups/", "NHS, hiccups"],
  toenail: ["https://www.nhs.uk/conditions/ingrown-toenail/", "NHS, ingrown toenail"],
  cupping: ["https://www.nccih.nih.gov/health/cupping", "US NCCIH, cupping"],
  stuffy: ["https://medlineplus.gov/ency/article/003051.htm", "MedlinePlus, stuffy nose in children"],
});
topics.push(["ear", "Ears and nose", "Tainga at ilong", "Dalunggan ug ilong"]);
const POUND = ["Wash the fresh leaves and pound them until soft and juicy.", "Hugasan ang sariwang dahon at dikdikin hanggang malambot at makatas.", "Hugasi ang presko nga dahon ug dukdoka hangtod humok ug dugaon."];
const SCABIES = ["scabies: a 2025 review", "Pasion et al., Acta Medica Philippina", "10.47895/amp.vi0.11461"];
const STRAINED = ["Let it cool, then strain it.", "Palamigin, saka salain.", "Pabugnawa, dayon salaa."];
plants.push(
  {
    id: "mayana", name: ["Coleus", "Mayana", "Mayana"], latin: "Coleus scutellarioides", also: "coleus, painted nettle, lapunaya", extra: true, tier: "none", topics: ["pain", "skin"],
    about: ["A soft garden plant grown for its leaves, which come in red, purple, green and yellow with toothed edges. The flowers are small and pale violet.", "Malambot na halamang panghardin na itinatanim dahil sa dahong pula, lila, berde at dilaw na may ngipin ang gilid. Maliit at maputlang lila ang bulaklak.", "Humok nga tanom sa tanaman nga gitanom tungod sa dahon nga pula, lila, lunhaw ug dalag nga may ngipon ang daplin. Gagmay ug luspad nga lila ang bulak."],
    use: ["Pounded leaves are a common home answer to bruises, sprains and headache.", "Karaniwang ipinapatong ang dinikdik na dahon sa pasa, pilay at masakit na ulo.", "Kasagarang ibutang ang dinukdok nga dahon sa bun-og, piang ug labad sa ulo."],
    how: [
      [["Bruises and sprains", "Pasa at pilay", "Bun-og ug piang"], "skin", "mayana", [
        ["Wash 10 to 12 leaves and pound them.", "Hugasan ang 10 hanggang 12 dahon at dikdikin.", "Hugasi ang 10 ngadto sa 12 ka dahon ug dukdoka."],
        ["Lay them on the wrist, ankle or bruise and hold them in place with a bandage.", "Ipatong sa pulso, bukung-bukong o pasa at balutan ng benda.", "Ibutang sa pulso, buolbuol o bun-og ug putosi og benda."],
        ["Leave for 30 minutes, three times a day.", "Iwan nang 30 minuto, tatlong beses sa isang araw.", "Biyai og 30 minutos, katulo sa usa ka adlaw."],
        ["If you cannot put weight on it or it looks bent, go for an X-ray.", "Kung hindi maitapak o mukhang baluktot, magpa-X-ray.", "Kon dili ikatunob o morag baliko, magpa-X-ray."]]],
      [["Headache", "Sakit ng ulo", "Labad sa ulo"], "skin", "mayana", [POUND,
        ["Lay them on the temples or the back of the neck while resting.", "Ipatong sa sentido o batok habang nagpapahinga.", "Ibutang sa dungan-dungan o tangkugo samtang nagpahulay."]]]],
    studies: [],
    safety: ["Some people drop the juice in sore eyes. Do not. Anything unsterile in the eye can cause a serious infection. The leaves are also recorded as used to end a pregnancy, so do not drink coleus when pregnant.", "May nagpapatak ng katas sa masakit na mata. Huwag itong gawin. Maaaring magdulot ng malalang impeksiyon ang anumang hindi sterile sa mata. May tala ring ginamit ang dahon para ihinto ang pagbubuntis, kaya huwag uminom ng mayana kapag buntis.", "May uban nga magpatulo sa duga sa sakit nga mata. Ayaw kini buhata. Ang bisan unsang dili sterile sa mata makahatag og grabe nga impeksiyon. Natala pod nga gigamit ang dahon aron hunongon ang pagmabdos, busa ayaw pag-inom og mayana kon mabdos."],
  },
  {
    id: "gumamela", name: ["Hibiscus", "Gumamela", "Gumamela"], latin: "Hibiscus rosa-sinensis", also: "hibiscus, tapulanga, antulanga, kayanga", extra: true, tier: "trial", topics: ["skin"],
    about: ["A garden shrub with glossy toothed leaves and large, showy flowers with one long central stalk. Crushed buds and leaves turn slippery.", "Palumpong sa hardin na makintab at may ngipin ang dahon at malalaki ang bulaklak na may isang mahabang tangkay sa gitna. Dumudulas ang dinurog na buko at dahon.", "Kahoykahoy sa tanaman nga sinaw ug may ngipon ang dahon ug dagko ang bulak nga may usa ka taas nga tukon sa tunga. Modanglog ang dinugmok nga putot ug dahon."],
    use: ["Flower buds and leaves are pounded to a slippery paste and laid on boils and swellings.", "Dinidikdik ang buko ng bulaklak at dahon hanggang madulas at ipinapatong sa pigsa at pamamaga.", "Dukdokon ang putot sa bulak ug dahon hangtod modanglog ug ibutang sa hubag ug hupong."],
    how: [[["Boils (pigsa)", "Pigsa", "Hubag nga may nana"], "skin", "gumamela", [
      ["Wash fresh flower buds or leaves very well.", "Hugasang mabuti ang sariwang buko ng bulaklak o dahon.", "Hugasi pag-ayo ang presko nga putot sa bulak o dahon."],
      ["Pound them into a smooth paste.", "Dikdikin hanggang maging pinong masa.", "Dukdoka hangtod mahimong pino nga masa."],
      ["Spread it over the boil and cover it with clean gauze. Change it often.", "Ipatong sa pigsa at takpan ng malinis na gasa. Palitan nang madalas.", "Ibutang sa hubag ug taboni og limpyo nga gasa. Ilisi kanunay."],
      ["Never squeeze or cut a boil at home.", "Huwag pisain o hiwain ang pigsa sa bahay.", "Ayaw pislita o hiwaa ang hubag sa balay."]]]],
    studies: [["before", 2019, "Maralit-Bruan et al., Wounds", "pmid:31298659",
      ["12 people in the Philippines with leg ulcers from poor veins. A 4% leaf ointment plus compression stockings.", "12 tao sa Pilipinas na may sugat sa binti dahil sa ugat. Ointment na 4% dahon at compression stockings.", "12 ka tawo sa Pilipinas nga may samad sa batiis tungod sa ugat. Ointment nga 4% dahon ug compression stockings."],
      ["Ulcers closed within 12 weeks in 10 of them.", "Sa 10 sa kanila, nagsara ang sugat sa loob ng 12 linggo.", "Sa 10 kanila, misira ang samad sulod sa 12 ka semana."],
      ["There was no comparison group, and the stockings alone help. It did not test boils or raw leaves.", "Walang pinaghambingang grupo, at nakatutulong na mismo ang stockings. Hindi sinubok ang pigsa o hilaw na dahon.", "Walay grupong gikatandian, ug makatabang na ang stockings mismo. Wala sulayi ang hubag o hilaw nga dahon."]]],
    safety: ["A boil on the face, one that keeps growing, a fever, or diabetes needs a clinic. Avoid drinking hibiscus when pregnant, because it has been used to bring on bleeding.", "Kailangan ng klinika ang pigsa sa mukha, lumalaking pigsa, may lagnat, o may diyabetis. Huwag uminom ng gumamela kapag buntis dahil ginagamit ito para magpadugo.", "Kinahanglan og klinika ang hubag sa nawong, nagkadako nga hubag, may hilanat, o may diabetes. Ayaw pag-inom og gumamela kon mabdos kay gigamit kini aron magpadugo."],
  },
  {
    id: "kakawate", name: ["Mother of cacao", "Kakawate", "Kakawate"], latin: "Gliricidia sepium", also: "kakawati, madre de cacao, mother of cacao", extra: true, tier: "review", topics: ["skin", "pain"],
    about: ["A small tree often planted as a living fence. It has rows of soft oval leaflets with a strong smell, and sprays of pink flowers on bare branches in the dry season.", "Maliit na punong madalas gawing buhay na bakod. May hanay ng malambot na biluhabang dahon na matapang ang amoy, at rosas na bulaklak sa hubad na sanga tuwing tag-araw.", "Gamay nga kahoy nga kasagaran himoong buhi nga koral. May laray sa humok nga dahon nga kusog ang baho, ug rosas nga bulak sa hubo nga sanga sa ting-init."],
    use: ["Leaf juice is a well-known village remedy for scabies (galis), in people and in animals.", "Kilalang lunas sa baryo ang katas ng dahon para sa galis, sa tao at sa hayop.", "Ilado nga tambal sa baryo ang duga sa dahon para sa nuka (galis), sa tawo ug sa hayop."],
    how: [
      [["Scabies (galis)", "Galis", "Nuka (galis)"], "skin", "launion", [
        ["Wash fresh leaves, pound them and squeeze out the juice through a clean cloth.", "Hugasan ang sariwang dahon, dikdikin at pigain ang katas gamit ang malinis na tela.", "Hugasi ang presko nga dahon, dukdoka ug puga ang duga gamit ang limpyo nga panapton."],
        PATCH,
        ["Spread the juice on the itchy areas.", "Ipahid ang katas sa makating bahagi.", "Ipahid ang duga sa katol nga bahin."],
        ["Scabies spreads through the home. Everyone in the house needs treatment at the same time, so ask the health center.", "Kumakalat sa bahay ang galis. Kailangang sabay-sabay gamutin ang lahat ng kasama sa bahay, kaya magtanong sa health center.", "Mokatag ang nuka sa balay. Kinahanglan dungan tambalan ang tanan sa balay, busa pangutana sa health center."]]],
      [["Rashes and wounds", "Pantal at sugat", "Pantal ug samad"], "skin", "bataan", [
        ["The people surveyed crush the leaves and put them on the skin.", "Dinidikdik ng mga sinurbey ang dahon at ipinapatong sa balat.", "Dukdokon sa mga gisurbey ang dahon ug ibutang sa panit."],
        ["Wash wounds with clean running water instead. Raw leaves can carry germs.", "Sa sugat, malinis na umaagos na tubig ang gamitin. May mikrobyo ang hilaw na dahon.", "Sa samad, limpyo nga nagdagayday nga tubig ang gamita. May kagaw ang hilaw nga dahon."]]]],
    studies: [["review", 2025, SCABIES[1], SCABIES[2],
      ["Trials in Filipino patients with scabies. Mother of cacao was compared with 5% sulfur, a standard treatment, in 85 people.", "Mga trial sa mga Pilipinong may galis. Inihambing ang kakawate sa 5% sulfur, isang karaniwang gamot, sa 85 tao.", "Mga trial sa mga Pilipino nga may nuka. Gitandi ang kakawate sa 5% sulfur, usa ka naandang tambal, sa 85 ka tawo."],
      ["Mother of cacao was probably as good as sulfur at clearing the skin. No serious harm was reported.", "Malamang na kasinghusay ng sulfur ang kakawate sa paglinis ng balat. Walang naiulat na malalang pinsala.", "Lagmit parehas kaayo sa sulfur ang kakawate sa pagpahawa sa nuka. Walay nataho nga grabe nga kadaot."],
      ["The trials used prepared ointments and similar products. It has not been compared with permethrin, the usual first choice.", "Inihandang ointment at katulad na produkto ang ginamit. Hindi pa naihambing sa permethrin na karaniwang unang gamot.", "Giandam nga ointment ug susamang produkto ang gigamit. Wala pa matandi sa permethrin nga naandang unang tambal."]]],
    safety: ["Use it on the skin only. The seeds, bark and leaves are used as rat poison in some countries, so never drink it.", "Sa balat lang gamitin. Ginagawang lason sa daga ang buto, balat at dahon sa ilang bansa, kaya huwag itong inumin.", "Sa panit ra gamiton. Himoong hilo sa ilaga ang liso, panit ug dahon sa ubang nasod, busa ayaw gyud kini imna."],
  },
  {
    id: "makabuhay", name: ["Tinospora", "Makabuhay", "Makabuhay"], latin: "Tinospora crispa", also: "panyawan, paliaban, Tinospora rumphii", extra: true, tier: "review", topics: ["skin", "pain"],
    about: ["A climbing vine with heart-shaped leaves and a bumpy, juicy stem that is extremely bitter. A cut piece of stem can stay alive for months.", "Gumagapang na baging na hugis-puso ang dahon at bukol-bukol at makatas ang tangkay na napakapait. Buhay pa rin nang ilang buwan ang pinutol na tangkay.", "Mokatkat nga bagon nga korteng kasingkasing ang dahon ug bukoon ug dugaon ang punoan nga pait kaayo. Buhi gihapon og pipila ka bulan ang giputol nga punoan."],
    use: ["The stem is rubbed on scabies and other itchy skin, or steeped in coconut oil for sore joints.", "Ipinapahid ang tangkay sa galis at makating balat, o ibinababad sa langis ng niyog para sa masakit na kasukasuan.", "Ipahid ang punoan sa nuka ug katol nga panit, o ihumol sa lana sa lubi para sa sakit nga lutahan."],
    how: [
      [["Scabies (galis)", "Galis", "Nuka (galis)"], "skin", "makabuhay", [
        ["Wash a piece of fresh stem and crush it.", "Hugasan ang piraso ng sariwang tangkay at dikdikin.", "Hugasi ang usa ka pidaso sa presko nga punoan ug dukdoka."], PATCH,
        ["Put the juice on the itchy skin. Everyone at home needs treatment together, so ask the health center.", "Ipahid ang katas sa makating balat. Sabay-sabay dapat gamutin ang lahat sa bahay, kaya magtanong sa health center.", "Ipahid ang duga sa katol nga panit. Dungan angay tambalan ang tanan sa balay, busa pangutana sa health center."]]],
      [["Oil for sore joints", "Langis sa masakit na kasukasuan", "Lana sa sakit nga lutahan"], "skin", "makabuhay", [
        ["Cut 100 grams of the vine into small pieces.", "Hiwain nang maliit ang 100 gramo ng baging.", "Hiwaa og gagmay ang 100 gramos sa bagon."],
        ["Mix with 3 ounces (about 90 ml) of coconut oil in a clean bottle.", "Ihalo sa 3 onsa (mga 90 ml) ng langis ng niyog sa malinis na bote.", "Isagol sa 3 ka onsa (mga 90 ml) nga lana sa lubi sa limpyo nga botelya."],
        ["Leave the bottle in the sun for 5 to 7 days, then strain.", "Ibilad ang bote sa araw nang 5 hanggang 7 araw, saka salain.", "Ibulad ang botelya sa adlaw og 5 ngadto sa 7 ka adlaw, dayon salaa."],
        ["Rub a little on the sore joint. Keep it away from cuts and eyes.", "Ipahid nang kaunti sa masakit na kasukasuan. Ilayo sa sugat at mata.", "Ipahid og gamay sa sakit nga lutahan. Ipalayo sa samad ug mata."]]]],
    studies: [
      ["review", 2025, SCABIES[1], SCABIES[2],
        ["Trials in Filipino patients with scabies. Tinospora lotion was compared with crotamiton in 131 people and with a placebo in 71.", "Mga trial sa mga Pilipinong may galis. Inihambing ang losyong makabuhay sa crotamiton sa 131 tao at sa placebo sa 71.", "Mga trial sa mga Pilipino nga may nuka. Gitandi ang losyon nga makabuhay sa crotamiton sa 131 ka tawo ug sa placebo sa 71."],
        ["The results were too uncertain to say whether it works.", "Masyadong hindi tiyak ang resulta para masabing mabisa ito.", "Dili igo ka sigurado ang resulta aron maingon nga epektibo kini."],
        ["The certainty was very low.", "Napakababa ng katiyakan.", "Ubos kaayo ang kasiguroan."]],
      ["report", 2019, "Huang et al., Complementary Therapies in Medicine", "10.1016/j.ctim.2018.11.028",
        ["Two people with sudden severe liver failure after long use of Tinospora crispa.", "Dalawang taong biglang nagkaroon ng malalang pagpalya ng atay matapos ang matagal na paggamit ng Tinospora crispa.", "Duha ka tawo nga kalit nga grabe nga napakyas ang atay human sa dugay nga paggamit sa Tinospora crispa."],
        ["The authors linked the illness to swallowing this plant.", "Iniugnay ng mga may-akda ang sakit sa pag-inom ng halamang ito.", "Gilambigit sa mga tagsulat ang sakit sa pag-inom niini nga tanom."],
        ["Case reports cannot show how often this happens.", "Hindi masasabi ng ganitong ulat kung gaano ito kadalas.", "Dili masulti sa ingon niini nga report kon unsa kini kasubsob."]]],
    safety: ["Do not drink tinospora or take it as capsules. It has been linked with severe liver damage. Yellow eyes, dark urine or strong tiredness after taking it needs a hospital.", "Huwag inumin ang makabuhay o kunin bilang kapsula. Iniugnay ito sa malalang pinsala sa atay. Kailangan ng ospital kung manilaw ang mata, umitim ang ihi o sobrang manghina matapos uminom.", "Ayaw imna ang makabuhay o tumara isip kapsula. Gilambigit kini sa grabe nga kadaot sa atay. Kinahanglan og ospital kon madalag ang mata, moitom ang ihi o maluya kaayo human kini imnon."],
    safetyId: "10.1016/j.ctim.2018.11.028",
  },
  {
    id: "balbas", name: ["Cat’s whiskers", "Balbas-pusa", "Balbas-pusa"], latin: "Orthosiphon aristatus", also: "kabling-gubat, cat’s whiskers, Java tea", extra: true, tier: "none", topics: ["urine", "uric"],
    about: ["An upright herb with pointed leaves and white or pale violet flowers. Long thin threads stick out of each flower like a cat’s whiskers.", "Nakatayong halaman na matulis ang dahon at puti o maputlang lila ang bulaklak. May mahahabang hibla ang bawat bulaklak na parang balbas ng pusa.", "Nagtindog nga tanom nga talinis ang dahon ug puti o luspad nga lila ang bulak. May taas nga lanot ang matag bulak nga morag bungot sa iring."],
    use: ["The leaves are boiled as a tea to pass more urine, and for gout and kidney trouble.", "Pinakukuluan ang dahon bilang tsaa para makaihi, at para sa gout at problema sa kidney.", "Pabukalan ang dahon isip tsa aron makaihi, ug para sa gout ug problema sa kidney."],
    how: [[["Difficult urination, gout", "Hirap na pag-ihi, gout", "Lisod nga pagpangihi, gout"], "drink", "launion", [WASHLEAF,
      ["Boil them in water.", "Pakuluan sa tubig.", "Pabukali sa tubig."], STRAINED,
      ["The people surveyed drink the liquid. The survey gives no amount.", "Iniinom ito ng mga sinurbey. Walang dami na nakasulat.", "Imnon kini sa mga gisurbey. Walay gidaghanon nga nasulat."]]]],
    studies: [["lab", 2022, "Wang et al., Molecules", "10.3390/molecules27020444",
      ["A review of 31 articles about the plant and diabetes.", "Pagsusuri ng 31 artikulo tungkol sa halaman at diyabetis.", "Pagrepaso sa 31 ka artikulo bahin sa tanom ug diabetes."],
      ["Laboratory work suggests several ways it might affect blood sugar.", "Ipinahihiwatig ng gawain sa laboratoryo na maaari itong makaapekto sa asukal sa dugo.", "Gipasabot sa buhat sa laboratoryo nga mahimo kining makaapekto sa asukal sa dugo."],
      ["The authors said more study is needed. It does not show that the tea helps people with kidney stones or gout.", "Ayon sa mga may-akda, kailangan pa ng pag-aaral. Hindi nito ipinapakitang nakatutulong ang tsaa sa bato sa kidney o gout.", "Sumala sa mga tagsulat, kinahanglan pa og pagtuon. Wala kini magpakita nga makatabang ang tsa sa bato sa kidney o gout."]]],
    safety: ["Fever, back pain, blood in the urine or no urine at all needs a doctor. Ask first if you have kidney or heart disease or take medicine for blood pressure or diabetes.", "Kailangan ng doktor kung may lagnat, sakit sa likod, dugo sa ihi o hindi makaihi. Magtanong muna kung may sakit sa kidney o puso, o umiinom ng gamot sa altapresyon o diyabetis.", "Kinahanglan og doktor kon may hilanat, sakit sa likod, dugo sa ihi o dili makaihi. Pangutana una kon may sakit sa kidney o kasingkasing, o nag-inom og tambal sa alta-presyon o diabetes."],
  },
  {
    id: "takip", name: ["Gotu kola", "Takip-kohol", "Takip-kohol"], latin: "Centella asiatica", also: "gotu kola, takip-kuhol, yahong-yahong", extra: true, tier: "review", topics: ["skin", "urine"],
    about: ["A low, creeping plant with round, scalloped leaves shaped like little fans or coins. It spreads by runners on damp ground and rice field edges.", "Mababa at gumagapang na halaman na bilog at kulot ang gilid ng dahon, parang maliit na pamaypay o barya. Kumakalat sa mamasa-masang lupa at pilapil.", "Mubo ug mokamang nga tanom nga lingin ug kulot ang daplin sa dahon, morag gamayng paypay o sensilyo. Mokatag sa basa-basa nga yuta ug pilapil."],
    use: ["Crushed leaves are put on boils and swellings. The leaves are also laid on the forehead for fever and boiled as a tea.", "Ipinapatong ang dinurog na dahon sa pigsa at pamamaga. Inilalagay din ang dahon sa noo para sa lagnat at pinakukuluan bilang tsaa.", "Ibutang ang dinugmok nga dahon sa hubag ug hupong. Ibutang pod ang dahon sa agtang para sa hilanat ug pabukalan isip tsa."],
    how: [
      [["Boils and mumps", "Pigsa at beke", "Hubag ug bayook"], "skin", "launion", [POUND,
        ["Squeeze out the juice and put it on the swelling.", "Pigain ang katas at ipahid sa pamamaga.", "Puga ang duga ug ipahid sa hubag."],
        ["Do not use it on open wounds. The products studied were clean, prepared creams.", "Huwag sa bukas na sugat. Malinis at inihandang cream ang pinag-aralan.", "Ayaw sa abli nga samad. Limpyo ug giandam nga cream ang gitun-an."]]],
      [["High fever", "Mataas na lagnat", "Taas nga hilanat"], "skin", "launion", [
        ["Wash fresh leaves and lay them on the forehead. They feel cool.", "Hugasan ang sariwang dahon at ipatong sa noo. Malamig ito sa pakiramdam.", "Hugasi ang presko nga dahon ug ibutang sa agtang. Bugnaw kini sa pamati."],
        ["This is for comfort only. Look for the cause of the fever.", "Pampaginhawa lang ito. Alamin ang sanhi ng lagnat.", "Pangpahupay ra kini. Pangitaa ang hinungdan sa hilanat."]]],
      [["Difficult urination", "Hirap na pag-ihi", "Lisod nga pagpangihi"], "drink", "launion", [WASHLEAF,
        ["Boil them in water, strain and drink. The survey gives no amount.", "Pakuluan sa tubig, salain at inumin. Walang dami na nakasulat sa survey.", "Pabukali sa tubig, salaa ug imna. Walay gidaghanon nga nasulat sa survey."]]]],
    studies: [["review", 2022, "Arribas-López et al., Int J Environmental Research and Public Health", "10.3390/ijerph19063266",
      ["Four clinical trials of prepared Centella products on wounds.", "Apat na clinical trial ng inihandang produktong Centella sa sugat.", "Upat ka clinical trial sa giandam nga produkto nga Centella sa samad."],
      ["They might help wounds heal.", "Maaaring makatulong ito sa paghilom ng sugat.", "Mahimong makatabang kini sa pag-ayo sa samad."],
      ["There were too few trials to combine. Raw leaves were not what was tested.", "Kulang ang mga trial para pagsamahin. Hindi hilaw na dahon ang sinubok.", "Kulang ang mga trial aron hiusahon. Dili hilaw nga dahon ang gisulayan."]]],
    safety: ["Wild plants near rice fields can carry parasites and farm chemicals, so do not eat them raw. Ask first if you have liver disease. Fever for more than 2 days needs a check for dengue.", "Maaaring may parasito at kemikal ang ligaw na halaman sa palayan, kaya huwag kainin nang hilaw. Magtanong muna kung may sakit sa atay. Ipasuri sa dengue ang lagnat na lampas 2 araw.", "Ang ihalas nga tanom duol sa basakan mahimong may parasito ug kemikal, busa ayaw kan-a nga hilaw. Pangutana una kon may sakit sa atay. Ipasusi sa dengue ang hilanat nga lapas sa 2 ka adlaw."],
  },
  {
    id: "papaya", name: ["Papaya", "Papaya", "Papaya"], latin: "Carica papaya", also: "kapayas, tapayas, pawpaw", extra: true, tier: "review", topics: ["stomach", "fever"],
    about: ["A soft-trunked tree with a crown of large, deeply cut leaves on long hollow stalks. The fruit hangs close to the trunk, green at first and orange inside when ripe.", "Punong malambot ang katawan na may malalaking dahong malalim ang hiwa sa mahahabang hungkag na tangkay. Nakadikit sa puno ang bunga, berde muna at kahel ang loob kapag hinog.", "Kahoy nga humok ang punoan nga may dagkong dahon nga lawom og hiwa sa taas nga hungaw nga sagay. Duol sa punoan ang bunga, lunhaw una ug orange ang sulod kon hinog."],
    use: ["Ripe papaya is eaten for constipation. The leaves are widely boiled or juiced for dengue, and the green fruit goes into chicken ginger soup.", "Kinakain ang hinog na papaya para sa tibi. Pinakukuluan o kinakatas ng marami ang dahon para sa dengue, at inilalagay sa tinola ang hilaw na bunga.", "Kan-on ang hinog nga kapayas para sa kalisod sa pagkalibang. Pabukalan o pug-on sa daghan ang dahon para sa dengue, ug ibutang sa tinola ang hilaw nga bunga."],
    how: [
      [["Constipation", "Tibi", "Kalisod sa pagkalibang"], "eat", "papaya", [
        ["Wash a ripe papaya, peel it and take out the seeds.", "Hugasan ang hinog na papaya, balatan at alisin ang buto.", "Hugasi ang hinog nga kapayas, paniti ug kuhaa ang liso."],
        ["Eat a generous serving, and drink plenty of water through the day.", "Kumain ng marami-rami, at uminom ng maraming tubig buong araw.", "Pagkaon og daghan-daghan, ug pag-inom og daghang tubig tibuok adlaw."],
        ["Eating a lot often can turn the palms and soles yellow. This is harmless, but yellow eyes are not.", "Maaaring manilaw ang palad at talampakan sa madalas na pagkain ng marami. Hindi ito delikado, pero delikado kung manilaw ang mata.", "Mahimong madalag ang palad ug lapalapa sa kanunay nga daghan nga pagkaon. Dili kini delikado, apan delikado kon madalag ang mata."]]],
      [["Dengue, as many people do it", "Dengue, gaya ng ginagawa ng marami", "Dengue, sama sa gibuhat sa daghan"], "drink", "home", [
        ["Go to a clinic or hospital first. Dengue can turn dangerous just as the fever goes down.", "Pumunta muna sa klinika o ospital. Maaaring lumala ang dengue kapag bumababa na ang lagnat.", "Adto una sa klinika o ospital. Mahimong mograbe ang dengue sa dihang mous-os na ang hilanat."],
        ["People wash and pound the leaves, squeeze out the juice and drink it in small amounts. We found no agreed amount.", "Hinuhugasan at dinidikdik ng mga tao ang dahon, pinipiga ang katas at iniinom nang kaunti. Wala kaming nakitang napagkasunduang dami.", "Hugasan ug dukdokon sa mga tawo ang dahon, pug-on ang duga ug imnon og gamay. Wala mi nakakitag gikasabutang gidaghanon."],
        ["Tell the doctor if you have taken it. It never replaces fluids and blood tests.", "Sabihin sa doktor kung uminom ka nito. Hindi ito kapalit ng likido at blood test.", "Isulti sa doktor kon miinom ka niini. Dili kini kapuli sa pluwido ug blood test."]]]],
    studies: [["review", 2019, "Rajapakse et al., BMC Complementary and Alternative Medicine", "10.1186/s12906-019-2678-2",
      ["Nine studies in Asia of papaya leaf extract given with usual dengue care.", "Siyam na pag-aaral sa Asya ng katas ng dahon ng papaya kasabay ng karaniwang gamutan sa dengue.", "Siyam ka pagtuon sa Asya sa duga sa dahon sa kapayas uban sa naandang pagtambal sa dengue."],
      ["Platelet counts rose faster in most studies, and hospital stays may have been shorter.", "Mas mabilis tumaas ang platelet sa karamihan, at maaaring mas maikli ang pananatili sa ospital.", "Mas paspas misaka ang platelet sa kasagaran, ug tingali mas mubo ang pagpabilin sa ospital."],
      ["The evidence was low quality. The authors said it is not enough to judge, and nothing showed that it prevents bleeding, shock or death.", "Mababa ang kalidad ng ebidensiya. Ayon sa mga may-akda, kulang pa ito para humusga, at walang ipinakitang nakaiiwas ito sa pagdurugo, shock o kamatayan.", "Ubos ang kalidad sa ebidensiya. Sumala sa mga tagsulat, kulang pa kini aron mohukom, ug walay gipakita nga makalikay kini sa pagdugo, shock o kamatayon."]]],
    safety: ["Bad stomach pain, vomiting, bleeding gums, or cold and restless in dengue means go to a hospital at once. Pregnant women should avoid green papaya sap and leaf drinks. People with a latex allergy can react to papaya.", "Kapag may dengue at matindi ang sakit ng tiyan, nagsusuka, dumudugo ang gilagid, o nanlalamig at balisa, pumunta agad sa ospital. Iwasan ng buntis ang dagta ng hilaw na papaya at inuming dahon. Maaaring mag-react sa papaya ang may allergy sa latex.", "Kon may dengue ug grabe ang sakit sa tiyan, nagsuka, nagdugo ang lagos, o bugnaw ug dili mahimutang, adto dayon sa ospital. Likayan sa mabdos ang tagok sa hilaw nga kapayas ug ilimnon nga dahon. Mahimong mo-react sa kapayas ang may allergy sa latex."],
  },
  {
    id: "kamias", name: ["Bilimbi", "Kamias", "Kamias"], latin: "Averrhoa bilimbi", also: "iba, bilimbi, pias, cucumber tree", extra: true, tier: "none", topics: ["skin", "cough", "fever"],
    about: ["A small tree with small, sour, cucumber-shaped green fruit that grows straight from the trunk and branches, with dark red flowers beside it.", "Maliit na puno na may maliit, maasim at hugis-pipinong berdeng bunga na tumutubo mismo sa katawan at sanga, katabi ang maitim na pulang bulaklak.", "Gamay nga kahoy nga gagmay, aslom ug korteng pipino ang lunhaw nga bunga nga motubo mismo sa punoan ug sanga, tapad sa itom-pula nga bulak."],
    use: ["The leaves are mashed to a paste for itchy skin, and the sour fruit is made into a syrup drink for fever.", "Dinidikdik ang dahon para sa makating balat, at ginagawang inuming may arnibal ang maasim na bunga para sa lagnat.", "Dukdokon ang dahon para sa katol nga panit, ug himoong tam-is nga ilimnon ang aslom nga bunga para sa hilanat."],
    how: [
      [["Itchy skin, mumps and pimples", "Makating balat, beke at tagihawat", "Katol nga panit, bayook ug bugas"], "skin", "kamias", [POUND,
        ["Warm the paste slightly. It should be comfortable, not hot.", "Painitin nang bahagya. Dapat kaya ng balat, hindi mainit.", "Inita og gamay. Angay maagwanta, dili init kaayo."],
        ["Spread it on the itchy skin, leave it a few minutes and rinse.", "Ipahid sa makating balat, iwan nang ilang minuto at banlawan.", "Ipahid sa katol nga panit, biyai og pipila ka minutos ug hugasi."], PATCH]],
      [["Cough", "Ubo", "Ubo"], "drink", "kamias", [
        ["The page records 40 grams of the flowers steeped in a pint (about 2 cups) of boiling water.", "Nakatala sa pahina ang 40 gramo ng bulaklak na ibinabad sa isang pint (mga 2 tasa) ng kumukulong tubig.", "Natala sa panid ang 40 gramos nga bulak nga gihumol sa usa ka pint (mga 2 ka tasa) nga nagbukal nga tubig."], STRAINED,
        ["It is drunk as a tea. People with kidney trouble should not try it.", "Iniinom ito bilang tsaa. Huwag subukan ng may problema sa kidney.", "Imnon kini isip tsa. Ayaw sulayi sa may problema sa kidney."]]]],
    studies: [["report", 2014, "Nair et al., Case Reports in Nephrology", "10.1155/2014/240936",
      ["Two people who drank bilimbi juice.", "Dalawang taong uminom ng katas ng kamias.", "Duha ka tawo nga miinom og duga sa kamias."],
      ["Their kidneys suddenly failed because of oxalate, an acid in the fruit. Both recovered, and one needed dialysis.", "Biglang pumalya ang kanilang kidney dahil sa oxalate, isang asido sa bunga. Gumaling ang dalawa, at isa ang na-dialysis.", "Kalit nga napakyas ang ilang kidney tungod sa oxalate, usa ka asido sa bunga. Naayo ang duha, ug ang usa gi-dialysis."],
      ["Only two cases, but other reports describe the same harm.", "Dalawang kaso lang, pero may iba pang ulat ng ganitong pinsala.", "Duha ra ka kaso, apan may uban pang report sa susamang kadaot."]]],
    safety: ["Do not drink the pure juice. A few pieces in sinigang is not the same as a glass of juice, which can shut down the kidneys. Avoid it altogether with kidney disease or kidney stones.", "Huwag inumin ang purong katas. Iba ang ilang pirasong kamias sa sinigang sa isang basong katas na maaaring magpatigil sa kidney. Iwasan nang tuluyan kung may sakit o bato sa kidney.", "Ayaw imna ang purong duga. Lahi ang pipila ka buok sa sinigang sa usa ka baso nga duga nga makapahunong sa kidney. Likayi gyud kon may sakit o bato sa kidney."],
    safetyId: "10.1155/2014/240936",
  },
  {
    id: "sili", name: ["Bird’s eye chili", "Siling labuyo", "Siling labuyo"], latin: "Capsicum frutescens", also: "chili, bird’s eye chili, sili kulikot, katumbal", extra: true, tier: "review", topics: ["pain", "cough"],
    about: ["A small bush with soft pointed leaves and tiny, very hot fruit that points up and turns red when ripe.", "Maliit na halaman na malambot at matulis ang dahon at maliliit at napakaanghang ang bungang nakaturo pataas, pula kapag hinog.", "Gamay nga tanom nga humok ug talinis ang dahon ug gagmay ug halang kaayo ang bunga nga nagtudlo pataas, pula kon hinog."],
    use: ["The fruit is mixed with oil and rubbed on aching joints, where it feels hot. The leaves go into chicken ginger soup when someone is sick.", "Hinahalo ang bunga sa langis at ipinapahid sa masakit na kasukasuan, kung saan mainit ito sa pakiramdam. Inilalagay ang dahon sa tinola kapag may maysakit.", "Isagol ang bunga sa lana ug ipahid sa sakit nga lutahan, diin init kini sa pamati. Ibutang ang dahon sa tinola kon naay masakiton."],
    how: [
      [["Arthritis and rheumatism", "Rayuma at arthritis", "Rayuma ug arthritis"], "skin", "launion", [
        ["The people surveyed crush the leaves and rub them on with coconut oil until the skin feels warm.", "Dinidikdik ng mga sinurbey ang dahon at ipinapahid kasama ng langis ng niyog hanggang uminit ang balat.", "Dukdokon sa mga gisurbey ang dahon ug ipahid uban sa lana sa lubi hangtod moinit ang panit."], PATCH,
        ["Wash your hands with soap right after. Do not touch your eyes, nose or private parts.", "Maghugas agad ng kamay gamit ang sabon. Huwag humawak sa mata, ilong o maselang bahagi.", "Paghugas dayon sa kamot gamit ang sabon. Ayaw hikapa ang mata, ilong o pribadong bahin."],
        ["Do not cover it with a heating pad or tight bandage. That can burn.", "Huwag takpan ng heating pad o mahigpit na benda. Maaaring makapaso.", "Ayaw taboni og heating pad o hugot nga benda. Makapaso kini."]]],
      [["Colds, in soup", "Sipon, sa sabaw", "Sip-on, sa sabaw"], "eat", "home", [
        ["Pick the leaves off the stems and wash them.", "Himayin ang dahon mula sa tangkay at hugasan.", "Himaya ang dahon gikan sa punoan ug hugasi."],
        ["Stir them into hot soup or rice porridge in the last minute.", "Ihalo sa mainit na tinola o lugaw sa huling minuto.", "Isagol sa init nga tinola o lugaw sa kataposang minuto."],
        ["Eat it warm.", "Kainin nang mainit-init.", "Kan-a samtang init-init."]]]],
    studies: [["review", 2024, "Tshering et al., Phytotherapy Research", "10.1002/ptr.8223",
      ["Eight trials, 498 people with osteoarthritis. Creams with capsaicin, the hot part of chili, or a placebo.", "Walong trial, 498 taong may osteoarthritis. Cream na may capsaicin, ang maanghang sa sili, o placebo.", "Walo ka trial, 498 ka tawo nga may osteoarthritis. Cream nga may capsaicin, ang halang sa sili, o placebo."],
      ["Capsaicin may reduce pain for up to 3 months. Burning skin was much more common.", "Maaaring mabawasan ng capsaicin ang sakit nang hanggang 3 buwan. Mas madalas ang hapdi sa balat.", "Mahimong mokunhod ang sakit sa capsaicin hangtod 3 ka bulan. Mas kanunay ang hapdos sa panit."],
      ["The certainty was low to very low. These were measured creams, not crushed chili.", "Mababa hanggang napakababa ang katiyakan. Sukat na cream ito, hindi dinikdik na sili.", "Ubos ngadto sa ubos kaayo ang kasiguroan. Sinukod nga cream kini, dili dinukdok nga sili."]]],
    safety: ["Never use it on broken skin, on the face or on children. If it burns too much, wipe it off with oil, then wash with soap and water.", "Huwag gamitin sa may sugat, sa mukha o sa bata. Kung sobrang mahapdi, punasan ng langis, saka hugasan ng sabon at tubig.", "Ayaw gamita sa samad, sa nawong o sa bata. Kon hapdos kaayo, trapohi og lana, dayon hugasi og sabon ug tubig."],
  },
  {
    id: "damong", name: ["Mugwort", "Damong-maria", "Damong-maria"], latin: "Artemisia vulgaris", also: "mugwort, hilbas, artamisa, erbaka", extra: true, tier: "none", topics: ["cough"],
    about: ["A tall herb with deeply cut leaves that are green on top and silvery-white below. It has a strong smell when crushed.", "Mataas na halaman na malalim ang hiwa ng dahon, berde sa ibabaw at maputi sa ilalim. Matapang ang amoy kapag dinurog.", "Taas nga tanom nga lawom og hiwa ang dahon, lunhaw sa ibabaw ug puti-puti sa ilawom. Kusog ang baho kon dugmokon."],
    use: ["The leaves are boiled for cough. Women have also used it to bring on a period.", "Pinakukuluan ang dahon para sa ubo. Ginamit din ito ng kababaihan para magkaregla.", "Pabukalan ang dahon para sa ubo. Gigamit pod kini sa kababayen-an aron magregla."],
    how: [
      [["Cough", "Ubo", "Ubo"], "drink", "bataan", [WASHLEAF,
        ["Boil them in water.", "Pakuluan sa tubig.", "Pabukali sa tubig."], STRAINED,
        ["The people surveyed drink the liquid. The survey gives no amount.", "Iniinom ito ng mga sinurbey. Walang dami na nakasulat.", "Imnon kini sa mga gisurbey. Walay gidaghanon nga nasulat."]]],
      [["Headache", "Sakit ng ulo", "Labad sa ulo"], "skin", "launion", [POUND,
        ["Squeeze out the juice and put a little on the forehead, away from the eyes.", "Pigain ang katas at ipahid nang kaunti sa noo, malayo sa mata.", "Puga ang duga ug ipahid og gamay sa agtang, layo sa mata."], PATCH]]],
    studies: [],
    safety: ["Do not take it when pregnant or trying to be. A late period is a reason for a pregnancy test and a clinic visit. Its pollen is a known cause of allergy, so stop at any itching, swelling or wheezing.", "Huwag uminom nito kapag buntis o nagbabalak. Kapag nahuli ang regla, mag-pregnancy test at magpunta sa klinika. Kilalang sanhi ng allergy ang pollen nito, kaya itigil kung nangati, namaga o humuni ang paghinga.", "Ayaw pag-inom niini kon mabdos o nagplano. Kon malangan ang regla, pag-pregnancy test ug adto sa klinika. Ilado nga hinungdan sa allergy ang pollen niini, busa hunonga kon mokatol, mohubag o moagulhot ang ginhawa."],
  },
  {
    id: "abukado", name: ["Avocado", "Abukado", "Abukado"], latin: "Persea americana", also: "avocado, alligator pear", extra: true, tier: "none", topics: ["stomach", "urine", "skin"],
    about: ["A leafy tree with long, smooth, dark green leaves and large green or purple fruit with creamy flesh around one big seed.", "Madahong puno na mahaba, makinis at maitim na berde ang dahon at malaki ang berde o lilang bungang malinamnam ang laman at may isang malaking buto.", "Dahonon nga kahoy nga taas, hamis ug itom-lunhaw ang dahon ug dako ang lunhaw o lila nga bunga nga krema ang unod ug usa ka dakong liso."],
    use: ["The leaves are boiled as a tea for loose bowels and to pass more urine. The ripe flesh is spread on sunburned skin.", "Pinakukuluan ang dahon bilang tsaa para sa pagtatae at para makaihi. Ipinapahid ang hinog na laman sa balat na nasunog sa araw.", "Pabukalan ang dahon isip tsa para sa kalibanga ug aron makaihi. Ipahid ang hinog nga unod sa panit nga nasunog sa adlaw."],
    how: [
      [["Loose bowels, difficult urination", "Pagtatae, hirap na pag-ihi", "Kalibanga, lisod nga pagpangihi"], "drink", "launion", [WASHLEAF,
        ["Boil them in water.", "Pakuluan sa tubig.", "Pabukali sa tubig."], STRAINED,
        ["Those surveyed drink it three times a day. The survey gives no amount. Keep taking oresol too.", "Iniinom ito ng mga sinurbey tatlong beses sa isang araw. Walang dami na nakasulat. Ituloy rin ang oresol.", "Imnon kini sa mga gisurbey katulo sa usa ka adlaw. Walay gidaghanon nga nasulat. Ipadayon pod ang oresol."]]],
      [["Sunburn", "Nasunog sa araw", "Nasunog sa adlaw"], "skin", "abukado", [
        ["Cool the skin with cool water first.", "Palamigin muna ang balat sa malamig na tubig.", "Pabugnawa una ang panit sa bugnaw nga tubig."],
        ["Mash ripe flesh and smooth it on unbroken skin.", "Durugin ang hinog na laman at ipahid sa balat na walang sugat.", "Dugmoka ang hinog nga unod ug ipahid sa panit nga walay samad."],
        ["Rinse it off after a few minutes.", "Banlawan pagkaraan ng ilang minuto.", "Hugasi human sa pipila ka minutos."]]]],
    studies: [],
    safety: ["Loose bowels with blood, fever, or signs of dehydration needs a doctor. The leaves are said to bring on a period, so avoid the tea when pregnant.", "Kailangan ng doktor ang pagtatae na may dugo, lagnat o senyales ng pagkatuyo. Sinasabing nagpaparegla ang dahon, kaya iwasan ang tsaa kapag buntis.", "Kinahanglan og doktor ang kalibanga nga may dugo, hilanat o timailhan sa kahubsan sa tubig. Giingong makapa-regla ang dahon, busa likayi ang tsa kon mabdos."],
  },
  {
    id: "duhat", name: ["Java plum", "Duhat", "Duhat"], latin: "Syzygium cumini", also: "lomboy, longboy, Java plum, jambolan", extra: true, tier: "trial", topics: ["cough", "stomach", "mouth", "sugar"],
    about: ["A large tree with smooth leathery leaves and clusters of oval fruit that turn nearly black. The fruit stains the tongue purple.", "Malaking puno na makinis at makunat ang dahon at kumpol-kumpol ang biluhabang bunga na halos itim kapag hinog. Nakakalila ito ng dila.", "Dako nga kahoy nga hamis ug kunot-kunot ang dahon ug pungpong ang taas-taas nga bunga nga halos itom kon hinog. Makalila kini sa dila."],
    use: ["The bark is boiled for sore throat, sore gums and loose bowels. The fruit and seeds are popular for blood sugar.", "Pinakukuluan ang balat ng puno para sa masakit na lalamunan, gilagid at pagtatae. Kilala ang bunga at buto para sa asukal sa dugo.", "Pabukalan ang panit sa kahoy para sa sakit nga tutunlan, lagos ug kalibanga. Ilado ang bunga ug liso para sa asukal sa dugo."],
    how: [
      [["Sore gums and mouth sores", "Masakit na gilagid at singaw", "Sakit nga lagos ug luas"], "gargle", "duhat", [
        ["Scrub a piece of bark clean and chop it.", "Kuskusing malinis ang piraso ng balat ng puno at tadtarin.", "Limpyohi ang usa ka pidaso sa panit sa kahoy ug tadtara."],
        ["Boil it in water, let it cool and strain it.", "Pakuluan sa tubig, palamigin at salain.", "Pabukali sa tubig, pabugnawa ug salaa."],
        ["Swish it around the mouth, then spit it out.", "Imumog, saka idura.", "Ilimugmog, dayon ibuga."]]],
      [["Sore throat and loose bowels", "Masakit na lalamunan at pagtatae", "Sakit nga tutunlan ug kalibanga"], "drink", "launion", [
        ["Clean and chop the bark and boil it in water.", "Linisin at tadtarin ang balat ng puno at pakuluan sa tubig.", "Limpyohi ug tadtara ang panit sa kahoy ug pabukali sa tubig."], STRAINED,
        ["The people surveyed drink the liquid. The survey gives no amount.", "Iniinom ito ng mga sinurbey. Walang dami na nakasulat.", "Imnon kini sa mga gisurbey. Walay gidaghanon nga nasulat."]]]],
    studies: [["trial", 2006, "Teixeira et al., Journal of Clinical Pharmacy and Therapeutics", "10.1111/j.1365-2710.2006.00700.x",
      ["27 people with type 2 diabetes. Java plum leaf tea, a diabetes tablet or a placebo for 28 days.", "27 taong may type 2 diabetes. Tsaa ng dahon ng duhat, tableta sa diyabetis o placebo nang 28 araw.", "27 ka tawo nga may type 2 diabetes. Tsa sa dahon sa duhat, tableta sa diabetes o placebo sulod sa 28 ka adlaw."],
      ["Blood sugar did not change with the tea. It fell with the tablet.", "Hindi nagbago ang asukal sa dugo sa tsaa. Bumaba ito sa tableta.", "Wala mausab ang asukal sa dugo sa tsa. Mius-os kini sa tableta."],
      ["A small trial of the leaves, not the fruit or seeds.", "Maliit na trial ng dahon, hindi ng bunga o buto.", "Gamay nga trial sa dahon, dili sa bunga o liso."]]],
    safety: ["Do not swap diabetes medicine for Java plum. The leaf tea did not lower sugar when it was tested.", "Huwag ipalit ang duhat sa gamot sa diyabetis. Hindi nagpababa ng asukal ang tsaa ng dahon nang subukin.", "Ayaw ipuli ang duhat sa tambal sa diabetes. Wala makapaubos sa asukal ang tsa sa dahon sa dihang gisulayan."],
    safetyId: "10.1111/j.1365-2710.2006.00700.x",
  },
  {
    id: "mais", name: ["Corn silk", "Buhok ng mais", "Buhok ng mais"], latin: "Zea mays", also: "corn silk, corn hair, mais", extra: true, tier: "review", topics: ["urine", "heart"],
    about: ["The soft, pale threads at the tip of an ear of corn, under the husk. Fresh silk is light green to yellow, and it browns as it dries.", "Ang malambot at maputlang hibla sa dulo ng mais, sa ilalim ng balat. Maputlang berde hanggang dilaw kapag sariwa, at nagiging kayumanggi kapag natuyo.", "Ang humok ug luspad nga lanot sa tumoy sa mais, ilawom sa panit. Luspad nga lunhaw ngadto sa dalag kon presko, ug moitom-itom kon mauga."],
    use: ["Instead of throwing the silk away, families boil it into a mild tea to pass more urine. Some drink the water left from boiling corn.", "Sa halip na itapon, pinakukuluan ng mga pamilya ang buhok ng mais bilang banayad na tsaa para makaihi. May umiinom din ng pinaglagaan ng mais.", "Imbes ilabay, pabukalan sa mga pamilya ang buhok sa mais isip hinay nga tsa aron makaihi. May moinom pod sa tubig nga gilutoan sa mais."],
    how: [[["Difficult urination", "Hirap na pag-ihi", "Lisod nga pagpangihi"], "drink", "launion", [
      ["Pull the silk from fresh young corn. Choose corn that was not heavily sprayed, and rinse it well.", "Kunin ang buhok ng sariwang murang mais. Pumili ng hindi gaanong nabombahan ng kemikal, at hugasang mabuti.", "Kuhaa ang buhok sa presko nga linghod nga mais. Pagpili og wala kaayo mabombahi og kemikal, ug hugasi pag-ayo."],
      ["Boil a handful in water for a few minutes, or steep it in hot water.", "Pakuluan ang isang dakot sa tubig nang ilang minuto, o ibabad sa mainit na tubig.", "Pabukali ang usa ka kumkom sa tubig og pipila ka minutos, o ihumol sa init nga tubig."], STRAINED,
      ["Those surveyed drink it three times a day. The survey gives no amount.", "Iniinom ito ng mga sinurbey tatlong beses sa isang araw. Walang dami na nakasulat.", "Imnon kini sa mga gisurbey katulo sa usa ka adlaw. Walay gidaghanon nga nasulat."]]]],
    studies: [["review", 2019, "Shi et al., Evidence-Based Complementary and Alternative Medicine", "10.1155/2019/2915498",
      ["Five trials, 567 people with high blood pressure. Corn silk tea added to their usual medicine.", "Limang trial, 567 taong may altapresyon. Tsaa ng buhok ng mais na idinagdag sa karaniwang gamot.", "Lima ka trial, 567 ka tawo nga may alta-presyon. Tsa sa buhok sa mais nga gidugang sa naandang tambal."],
      ["Adding the tea might lower blood pressure more than medicine alone.", "Maaaring mas bumaba ang presyon kapag idinagdag ang tsaa kaysa gamot lang.", "Mahimong mas moubos ang presyon kon idugang ang tsa kaysa tambal ra."],
      ["Most trials were poorly done. None replaced medicine with tea, and none tested urine infection or kidney stones.", "Mahina ang karamihan ng trial. Walang nagpalit ng gamot sa tsaa, at walang sumubok sa impeksiyon sa ihi o bato sa kidney.", "Huyang ang kasagaran sa trial. Walay nagpuli sa tambal og tsa, ug walay misulay sa impeksiyon sa ihi o bato sa kidney."]]],
    safety: ["Burning, fever, back pain or blood in the urine may be an infection that needs antibiotics. Ask first if you take medicine for blood pressure or diabetes, or water pills.", "Maaaring impeksiyong kailangan ng antibiotic ang mahapding pag-ihi, lagnat, sakit sa likod o dugo sa ihi. Magtanong muna kung umiinom ng gamot sa altapresyon o diyabetis, o pampaihi.", "Ang hapdos nga pagpangihi, hilanat, sakit sa likod o dugo sa ihi mahimong impeksiyon nga kinahanglan og antibiotic. Pangutana una kon nag-inom og tambal sa alta-presyon o diabetes, o pampaihi."],
  },
  {
    id: "sibuyas", name: ["Onion", "Sibuyas", "Sibuyas"], latin: "Allium cepa", also: "onion, red onion, bombay", extra: true, tier: "none", topics: ["cough"],
    about: ["A layered bulb with papery red, white or yellow skin and hollow green leaves. Cutting it makes the eyes water.", "Patong-patong na ulo na may manipis na pula, puti o dilaw na balat at hungkag na berdeng dahon. Nakakaluha kapag hiniwa.", "Sapaw-sapaw nga ulo nga may nipis nga pula, puti o dalag nga panit ug hungaw nga lunhaw nga dahon. Makapahilak kon hiwaon."],
    use: ["Onion is mostly food here. Some families eat it with salt or vinegar for a cold or sore throat.", "Pagkain ang pangunahing gamit nito rito. May mga pamilyang kumakain nito na may asin o suka para sa sipon o masakit na lalamunan.", "Pagkaon ang kasagarang gamit niini dinhi. May mga pamilya nga mokaon niini nga may asin o suka para sa sip-on o sakit nga tutunlan."],
    how: [[["Colds and sore throat", "Sipon at masakit na lalamunan", "Sip-on ug sakit nga tutunlan"], "eat", "sibuyas", [
      ["Peel and wash the onion and slice it thinly.", "Balatan at hugasan ang sibuyas at hiwain nang manipis.", "Paniti ug hugasi ang sibuyas ug hiwaa og nipis."],
      ["Mix the slices with a pinch of salt, or with a little vinegar.", "Haluan ng kaunting asin, o ng kaunting suka.", "Sagoli og gamayng asin, o og gamayng suka."],
      ["Eat a little with a meal. Raw onion can upset the stomach.", "Kumain nang kaunti kasabay ng pagkain. Maaaring sumakit ang tiyan sa hilaw na sibuyas.", "Pagkaon og gamay uban sa pagkaon. Mahimong mosakit ang tiyan sa hilaw nga sibuyas."]]]],
    studies: [],
    safety: ["Do not drip onion juice into the ear or eye, or put raw onion on a burn. An onion in the sock or beside the bed does not pull out a fever.", "Huwag patakan ng katas ng sibuyas ang tainga o mata, o lagyan ng hilaw na sibuyas ang paso. Hindi hinihigop ng sibuyas sa medyas o sa tabi ng kama ang lagnat.", "Ayaw tuloi og duga sa sibuyas ang dalunggan o mata, o butangi og hilaw nga sibuyas ang paso. Dili masuyop sa sibuyas sa medyas o tapad sa katre ang hilanat."],
  },
);
refs.abukado = ["https://www.stuartxchange.org/Abukado.html", "Philippine Medicinal Plants, StuartXchange"];
groups.push(["care", "Small everyday problems", "Maliliit na problema araw-araw", "Gagmayng problema sa adlaw-adlaw"]);
remedies.push(
  {
    id: "babynose", group: "water", topics: ["cough", "ear"], tier: "none",
    name: ["Salt water nose drops for babies", "Patak na tubig-asin sa ilong ng sanggol", "Tulo nga tubig-asin sa ilong sa masuso"], also: ["For a stuffy nose before feeding or sleep", "Para sa baradong ilong bago dumede o matulog", "Para sa barado nga ilong sa dili pa mototoy o matulog"],
    use: ["Small babies breathe mostly through the nose, so a blocked nose makes feeding hard. A few drops of salt water loosen the mucus so it can be wiped or sucked out.", "Sa ilong pangunahing humihinga ang maliliit na sanggol, kaya mahirap dumede kapag barado. Pinapaluwag ng ilang patak ng tubig-asin ang sipon para mapunasan o masipsip.", "Sa ilong kasagaran moginhawa ang gagmayng masuso, busa lisod mototoy kon barado. Ang pipila ka tulo sa tubig-asin mopaluag sa sip-on aron matrapohan o masuyop."],
    how: [[["Stuffy nose in a baby", "Baradong ilong ng sanggol", "Barado nga ilong sa masuso"], "nose", "stuffy", [
      ["Buy sterile saline drops from a drugstore. This is the safest choice for a baby.", "Bumili ng sterile na saline drops sa botika. Ito ang pinakaligtas para sa sanggol.", "Pagpalit og sterile nga saline drops sa botika. Mao kini ang labing luwas para sa masuso."],
      ["Wash your hands. Lay the baby down and put a drop or two in one nostril.", "Maghugas ng kamay. Ihiga ang sanggol at patakan ng isa o dalawa ang isang butas ng ilong.", "Paghugas sa kamot. Pahigdaa ang masuso ug tuloi og usa o duha ang usa ka buho sa ilong."],
      ["Wait a moment, then gently suck the mucus out with a clean rubber bulb, or wipe it.", "Maghintay sandali, saka marahang sipsipin ang sipon gamit ang malinis na rubber bulb, o punasan.", "Paghulat kadiyot, dayon hinay nga suyopa ang sip-on gamit ang limpyo nga rubber bulb, o trapohi."],
      ["Do the other side. Wash the bulb with soap and let it dry.", "Gawin sa kabila. Hugasan ng sabon ang bulb at patuyuin.", "Buhata sa pikas. Hugasi og sabon ang bulb ug paugaa."]]]],
    studies: [],
    safety: ["Never use tap water, oil or menthol rub in a baby’s nose. Go to a hospital for fast breathing, ribs pulling in, blue lips, poor feeding, or any fever in a baby under 3 months.", "Huwag gumamit ng tubig-gripo, langis o menthol sa ilong ng sanggol. Pumunta sa ospital kung mabilis huminga, lumulubog ang tadyang, nangingitim ang labi, ayaw dumede, o may lagnat ang sanggol na wala pang 3 buwan.", "Ayaw gamit og tubig sa gripo, lana o menthol sa ilong sa masuso. Adto sa ospital kon paspas moginhawa, molubog ang gusok, mangitom ang ngabil, dili mototoy, o may hilanat ang masuso nga ubos sa 3 ka bulan."],
  },
  {
    id: "footsoak", group: "water", topics: ["pain", "skin"], tier: "review",
    name: ["Warm salt water foot soak", "Babad ng paa sa maligamgam na tubig-asin", "Humol sa tiil sa dagaang nga tubig-asin"], also: ["For tired feet, sleep and an ingrown toenail", "Para sa pagod na paa, tulog at ingrown", "Para sa kapoy nga tiil, tulog ug ingrown"],
    use: ["Feet are soaked in a basin at the end of the day. Warm salty water softens the skin around a sore toenail, and many older people find it helps them sleep.", "Ibinababad ang paa sa palanggana sa pagtatapos ng araw. Pinalalambot ng maligamgam na tubig-asin ang balat sa paligid ng masakit na kuko, at maraming nakatatanda ang nagsasabing nakatutulong itong matulog.", "Ihumol ang tiil sa palanggana sa pagkahuman sa adlaw. Ang dagaang nga tubig-asin mopahumok sa panit palibot sa sakit nga kuko, ug daghang tigulang ang moingon nga makatabang kini sa pagtulog."],
    how: [
      [["Ingrown toenail", "Ingrown na kuko sa paa", "Ingrown nga kuko sa tiil"], "wash", "toenail", [
        ["Fill a clean basin with warm water and stir in some salt. Test the heat with your elbow.", "Lagyan ng maligamgam na tubig ang malinis na palanggana at haluan ng asin. Subukan ang init sa siko.", "Butangi og dagaang nga tubig ang limpyo nga palanggana ug sagoli og asin. Sulayi ang init sa siko."],
        ["Soak the foot to soften the skin around the toe.", "Ibabad ang paa para lumambot ang balat sa paligid ng daliri.", "Ihumol ang tiil aron mohumok ang panit palibot sa tudlo."],
        ["Dry it well and keep it dry. Wear wide shoes or sandals.", "Patuyuing mabuti at panatilihing tuyo. Magsuot ng maluwang na sapatos o tsinelas.", "Paugaa pag-ayo ug huptig uga. Pagsul-ob og luag nga sapatos o tsinelas."],
        ["Do not cut or dig out the nail.", "Huwag gupitin o sungkitin ang kuko.", "Ayaw putla o sungkita ang kuko."]]],
      [["Before bed", "Bago matulog", "Sa dili pa matulog"], "wash", "home", [
        ["Use warm water, no hotter than 40 °C. It should feel like a warm bath.", "Gumamit ng maligamgam na tubig, hindi hihigit sa 40 °C. Parang maligamgam na paligo.", "Gamit og dagaang nga tubig, dili molapas sa 40 °C. Morag dagaang nga kaligo."],
        ["Soak both feet for at least 10 minutes, then dry between the toes.", "Ibabad ang dalawang paa nang hindi bababa sa 10 minuto, saka patuyuin ang pagitan ng mga daliri.", "Ihumol ang duha ka tiil sulod sa dili moubos sa 10 minutos, dayon paugaa ang tunga-tunga sa mga tudlo."]]]],
    studies: [["review", 2025, "Chang et al., Scandinavian Journal of Caring Sciences", "10.1111/scs.70118",
      ["18 studies, 950 people aged 60 or older. Warm foot baths or none.", "18 pag-aaral, 950 taong 60 pataas. May maligamgam na babad ng paa o wala.", "18 ka pagtuon, 950 ka tawo nga 60 pataas. May dagaang nga humol sa tiil o wala."],
      ["People who soaked their feet said they slept better.", "Mas mahimbing daw ang tulog ng mga nagbabad ng paa.", "Mas maayo kuno ang tulog sa mga naghumol sa tiil."],
      ["Sleep was judged by the people themselves. It did not test salt.", "Ang mga tao mismo ang humusga sa tulog nila. Hindi sinubok ang asin.", "Ang mga tawo mismo ang mihukom sa ilang tulog. Wala sulayi ang asin."]]],
    safety: ["With diabetes or numb feet, do not soak without asking your doctor. You may not feel a burn, and small wounds can turn serious. Pus, spreading redness or fever needs a clinic.", "Kung may diyabetis o manhid ang paa, huwag magbabad nang hindi nagtatanong sa doktor. Maaaring hindi mo maramdaman ang paso, at puwedeng lumala ang maliit na sugat. Kailangan ng klinika kung may nana, kumakalat na pamumula o lagnat.", "Kon may diabetes o binhod ang tiil, ayaw paghumol nga dili mangutana sa doktor. Tingali dili nimo mabati ang paso, ug mahimong mograbe ang gamay nga samad. Kinahanglan og klinika kon may nana, mokatag nga kapula o hilanat."],
  },
  {
    id: "hotbag", group: "body", topics: ["pain"], tier: "review",
    name: ["Hot water bag for period pain", "Hot water bag sa sakit ng puson", "Hot water bag sa sakit sa pus-on"], also: ["Warmth on the lower belly", "Init sa puson", "Init sa pus-on"],
    use: ["A warm bag or bottle on the lower belly eases cramps. Many Filipino mothers pass this on to their daughters.", "Pinagagaan ng mainit na bag o bote sa puson ang pulikat ng regla. Itinuturo ito ng maraming inang Pilipino sa kanilang anak.", "Ang init nga bag o botelya sa pus-on makapahupay sa bikog sa regla. Gitudlo kini sa daghang inahan nga Pilipino sa ilang anak."],
    how: [[["Period cramps", "Pulikat ng regla", "Bikog sa regla"], "skin", "period", [
      ["Fill a hot water bag about two-thirds with hot, not boiling, water. Press out the air and close it tightly.", "Lagyan ng mainit pero hindi kumukulong tubig ang hot water bag hanggang dalawang-katlo. Ilabas ang hangin at isarang mabuti.", "Butangi og init apan dili nagbukal nga tubig ang hot water bag hangtod duha sa tulo ka bahin. Ipagawas ang hangin ug sirad-i pag-ayo."],
      ["Check for leaks and wrap it in a towel.", "Tingnan kung may tagas at balutin ng tuwalya.", "Tan-awa kon may tulo ug putosa og tualya."],
      ["Rest it on the lower belly. Take it off if the skin gets hot or red, and do not fall asleep on it.", "Ipatong sa puson. Alisin kapag uminit o namula ang balat, at huwag makatulog na nakapatong ito.", "Ibutang sa pus-on. Kuhaa kon moinit o mopula ang panit, ug ayaw katulog nga nakapatong kini."],
      ["A warm bath, gentle massage and light exercise can also help.", "Nakatutulong din ang maligamgam na paligo, marahang masahe at magaan na ehersisyo.", "Makatabang pod ang dagaang nga kaligo, hinay nga masahe ug gaan nga ehersisyo."]]]],
    studies: [["review", 2018, "Jo and Lee, Scientific Reports", "10.1038/s41598-018-34303-z",
      ["Six trials of heat for period pain.", "Anim na trial ng init para sa sakit ng regla.", "Unom ka trial sa init para sa sakit sa regla."],
      ["Heat eased pain more than unheated pads or no treatment, and in two studies more than pain tablets.", "Mas napagaan ng init ang sakit kaysa hindi mainit na pad o walang gamot, at sa dalawang pag-aaral, mas higit pa sa tabletang pampawala ng sakit.", "Mas nahupay sa init ang sakit kaysa dili init nga pad o walay tambal, ug sa duha ka pagtuon, mas labaw pa sa tableta sa sakit."],
      ["The trials were few and small.", "Kaunti at maliit ang mga trial.", "Gamay ra ug gagmay ang mga trial."]]],
    safety: ["Do not use heat for belly pain when you do not know the cause, or if you might be pregnant. Very heavy bleeding, fever, or pain that stops you from school or work deserves a check-up.", "Huwag gumamit ng init sa sakit ng tiyan na hindi alam ang sanhi, o kung maaaring buntis. Magpatingin kung napakalakas ng regla, may lagnat, o hindi makapasok sa eskuwela o trabaho sa sakit.", "Ayaw gamit og init sa sakit sa tiyan nga wala mahibaloi ang hinungdan, o kon posibleng mabdos. Pakonsulta kon kusog kaayo ang regla, may hilanat, o dili makasulod sa eskuyla o trabaho sa kasakit."],
  },
  {
    id: "ventosa", group: "body", topics: ["pain"], tier: "review",
    name: ["Cupping", "Ventosa", "Ventosa"], also: ["Ventosa, for back pain, sprains and body aches", "Para sa sakit sa likod, pilay at pananakit ng katawan", "Para sa sakit sa likod, piang ug kasakit sa lawas"],
    use: ["Glass cups are placed on the back so that suction lifts the skin. Traditional massage healers use it for aches and muscle knots.", "Inilalagay ang mga basong salamin sa likod para higupin ang balat. Ginagamit ito ng mga manghihilot sa pananakit at sa tinatawag na lamig.", "Ibutang ang mga baso nga bildo sa likod aron suyopon ang panit. Gigamit kini sa mga manghihilot sa kasakit ug sa gitawag nga lamig."],
    how: [[["How it is traditionally done", "Paano ito nakaugaliang gawin", "Giunsa kini naandang himoon"], "skin", "home", [
      ["A trained person oils the back. This is not something to do on yourself.", "Nilalangisan ng sanay na tao ang likod. Hindi ito dapat gawin sa sarili.", "Lanahan sa hanas nga tawo ang likod. Dili kini angay buhaton sa kaugalingon."],
      ["A small flame uses up the air inside a cup, or a hand pump does the same without fire.", "Inuubos ng maliit na apoy ang hangin sa loob ng baso, o bomba ang ginagamit nang walang apoy.", "Huroton sa gamay nga kalayo ang hangin sa sulod sa baso, o bomba ang gamiton nga walay kalayo."],
      ["The cup is set on the skin, pulls it up, and is left for a few minutes.", "Ipinapatong ang baso sa balat, humihigop ito, at iniiwan nang ilang minuto.", "Ibutang ang baso sa panit, mosuyop kini, ug biyaan og pipila ka minutos."],
      ["Round red or purple marks stay for days. Ask for pump cups that were cleaned for you, and refuse any cutting of the skin.", "May bilog na pula o lilang marka na tumatagal nang ilang araw. Humiling ng basong de-bomba na nilinis para sa iyo, at tumanggi sa paghiwa ng balat.", "May lingin nga pula o lila nga marka nga molungtad og pipila ka adlaw. Pangayo og baso nga de-bomba nga gilimpyohan para nimo, ug balibari ang paghiwa sa panit."]]]],
    studies: [["review", 2024, "Zhang et al., Complementary Therapies in Medicine", "10.1016/j.ctim.2024.103013",
      ["Trials of cupping for low back pain.", "Mga trial ng ventosa sa sakit ng ibabang likod.", "Mga trial sa ventosa sa sakit sa ubos nga likod."],
      ["Pain and movement improved more than with usual care in several trials.", "Mas gumaan ang sakit at galaw kaysa karaniwang alaga sa ilang trial.", "Mas nahupay ang sakit ug lihok kaysa naandang pag-atiman sa pipila ka trial."],
      ["The studies differed a lot, and people know when they are being cupped, which can change what they report.", "Magkakaiba ang mga pag-aaral, at alam ng tao kapag ginagawa ito sa kanila, na maaaring makaapekto sa sagot nila.", "Lain-lain ang mga pagtuon, ug nahibalo ang tawo kon gibuhat kini kanila, nga makaapekto sa ilang tubag."]]],
    safety: ["Cupping can cause burns, scars and infection. Shared cups that touched blood can spread hepatitis B and C. Avoid it with blood thinners, a bleeding problem, fragile or broken skin, or during pregnancy.", "Maaaring magdulot ang ventosa ng paso, peklat at impeksiyon. Puwedeng makahawa ng hepatitis B at C ang basong nadikitan ng dugo. Iwasan kung may blood thinner, sakit sa pagdurugo, marupok o sugatang balat, o buntis.", "Ang ventosa mahimong makapaso, makaulat ug makaimpeksiyon. Ang baso nga nadapatan og dugo makatakod og hepatitis B ug C. Likayi kon nag-inom og blood thinner, may sakit sa pagdugo, huyang o samaron nga panit, o mabdos."],
    safetyId: "https://www.nccih.nih.gov/health/cupping",
  },
  {
    id: "tawas", group: "care", topics: ["skin"], tier: "none",
    name: ["Alum", "Tawas", "Tawas"], also: ["Tawas, for underarm odor and sweaty feet", "Para sa amoy ng kilikili at pawising paa", "Para sa baho sa ilok ug singoton nga tiil"],
    use: ["This clear mineral tightens skin and slows the germs that cause odor. It is sold as a crystal or powder. In the provinces it is also used in healing rituals.", "Pinasisikip ng malinaw na mineral na ito ang balat at pinababagal ang mikrobyong nagpapabaho. Ibinebenta ito bilang kristal o pulbos. Sa probinsiya, ginagamit din ito sa ritwal ng panggagamot.", "Kini nga tin-aw nga mineral mopahugot sa panit ug mopahinay sa kagaw nga hinungdan sa baho. Gibaligya kini isip kristal o pulbos. Sa probinsiya, gigamit pod kini sa ritwal sa pagpanambal."],
    how: [[["Underarm odor, sweaty feet", "Amoy ng kilikili, pawising paa", "Baho sa ilok, singoton nga tiil"], "skin", "tawas", [
      ["Wash with soap and dry the skin.", "Maghugas ng sabon at patuyuin ang balat.", "Paghugas og sabon ug paugaa ang panit."],
      ["Wet the crystal and glide it over the skin, or pat on a little powder.", "Basain ang kristal at ipahid sa balat, o magdampi ng kaunting pulbos.", "Basaa ang kristal ug ipahid sa panit, o pagdampi og gamayng pulbos."],
      ["Let it dry before dressing. Rinse and dry the crystal.", "Patuyuin bago magbihis. Banlawan at patuyuin ang kristal.", "Paugaa sa dili pa magbisti. Hugasi ug paugaa ang kristal."]]]],
    studies: [],
    safety: ["Do not use it right after shaving or on broken skin, because it stings. Do not swallow it. A healing ritual is a matter of faith and should not delay seeing a doctor, above all for a sick child.", "Huwag gamitin pagkatapos mag-ahit o sa may sugat dahil mahapdi. Huwag lunukin. Usapin ng pananampalataya ang ritwal at hindi dapat makaantala sa pagpapadoktor, lalo na ng batang may sakit.", "Ayaw gamita human magbarbas o sa samad kay hapdos. Ayaw tunla. Butang sa pagtuo ang ritwal ug dili angay makalangan sa pagpadoktor, labi na sa bata nga masakiton."],
  },
  {
    id: "gugo", group: "care", topics: ["skin"], tier: "none",
    name: ["Vine bark shampoo", "Gugo na pang-shampoo", "Gugo nga pang-shampoo"], also: ["Gugo, for dandruff and an itchy scalp", "Para sa balakubak at makating anit", "Para sa kaspa ug katol nga anit"],
    use: ["The bark of the gugo vine foams in water like soap. It was the Filipino shampoo long before bottles, and it is still sold in markets.", "Bumubula sa tubig na parang sabon ang balat ng baging na gugo. Ito ang shampoo ng mga Pilipino bago pa ang de-bote, at ibinebenta pa rin sa palengke.", "Mobula sa tubig nga morag sabon ang panit sa bagon nga gugo. Mao kini ang shampoo sa mga Pilipino sa wala pa ang de-botelya, ug gibaligya gihapon sa merkado."],
    how: [[["Dandruff", "Balakubak", "Kaspa"], "wash", "gugo", [
      ["Soak a strip of pounded bark in a basin of cool water.", "Ibabad ang piraso ng dinikdik na balat sa palangganang may malamig na tubig.", "Ihumol ang usa ka gilis sa dinukdok nga panit sa palanggana nga may bugnaw nga tubig."],
      ["Rub and squeeze it until the water foams. Take out the fibers.", "Kuskusin at pigain hanggang bumula. Alisin ang mga hibla.", "Kuskosa ug puga hangtod mobula. Kuhaa ang mga lanot."],
      ["Massage the foam into the scalp with your eyes closed, then rinse very well.", "Imasahe ang bula sa anit nang nakapikit, saka banlawang mabuti.", "Imasahe ang bula sa anit nga nagpiyong, dayon hugasi pag-ayo."], PATCH]]],
    studies: [],
    safety: ["Keep it out of the eyes, even though some older sources mention eye use. Do not swallow the bark or the seeds, which cause vomiting. A patchy, scaly or bald spot may be a fungus that needs medicine.", "Huwag ipasok sa mata, kahit may lumang sangguniang nagsasabing ginagamit sa mata. Huwag lunukin ang balat o buto na nakakasuka. Maaaring fungus na kailangan ng gamot ang nakakalbo o nagbabalat na bahagi.", "Ayaw ipasulod sa mata, bisan may karaang tinubdan nga nag-ingon nga gamiton sa mata. Ayaw tunla ang panit o liso nga makapasuka. Ang upaw o himugso nga bahin mahimong fungus nga kinahanglan og tambal."],
  },
  {
    id: "suyod", group: "care", topics: ["skin"], tier: "none",
    name: ["Fine comb for lice", "Suyod sa kuto", "Sudlay nga pino (suyod) sa kuto"], also: ["Suyod. Wet combing, no chemicals", "Basang pagsusuyod, walang kemikal", "Basa nga pagsudlay, walay kemikal"],
    use: ["Generations of Filipino children have sat still for the fine comb. Combing wet hair with conditioner catches lice and eggs without any poison.", "Maraming henerasyon ng batang Pilipino ang naupo para masuyod. Nahuhuli ng pagsusuyod sa basang buhok na may conditioner ang kuto at lisa nang walang lason.", "Daghang henerasyon sa mga bata nga Pilipino ang milingkod aron masudlay. Ang pagsudlay sa basa nga buhok nga may conditioner makakuha sa kuto ug lusa nga walay hilo."],
    how: [[["Head lice and nits", "Kuto at lisa", "Kuto ug lusa"], "wash", "lice", [
      ["Wash the hair with ordinary shampoo and put on lots of conditioner.", "Hugasan ang buhok ng karaniwang shampoo at lagyan ng maraming conditioner.", "Hugasi ang buhok og naandang shampoo ug butangi og daghang conditioner."],
      ["Comb the whole head with the fine comb from the roots to the tips. Wipe the comb after each stroke.", "Suyurin ang buong ulo mula ugat hanggang dulo. Punasan ang suyod sa bawat hagod.", "Sudlaya ang tibuok ulo gikan sa gamot hangtod sa tumoy. Trapohi ang suyod kada haplos."],
      ["Do the whole head a second time. Short hair takes about 10 minutes, long or curly hair 20 to 30.", "Ulitin sa buong ulo. Mga 10 minuto sa maikling buhok, 20 hanggang 30 sa mahaba o kulot.", "Balika sa tibuok ulo. Mga 10 minutos sa mubo nga buhok, 20 ngadto sa 30 sa taas o kulot."],
      ["Repeat on days 5, 9 and 13, and check again on day 17. Check everyone at home on the same day.", "Ulitin sa ika-5, ika-9 at ika-13 araw, at tingnan muli sa ika-17. Suriin ang lahat sa bahay sa parehong araw.", "Balika sa ika-5, ika-9 ug ika-13 nga adlaw, ug tan-awa pag-usab sa ika-17. Susiha ang tanan sa balay sa samang adlaw."]]]],
    studies: [],
    safety: ["Never put kerosene, gasoline or insect spray on hair. They burn, catch fire and can poison a child. Ask a pharmacist for a lice lotion if combing is not enough.", "Huwag kailanman lagyan ng gaas, gasolina o insect spray ang buhok. Nakakapaso, nagliliyab at nakakalason ito sa bata. Magtanong sa parmasyutiko ng losyon sa kuto kung kulang ang pagsusuyod.", "Ayaw gyud butangi og gas, gasolina o insect spray ang buhok. Makapaso, mosiga ug makahilo kini sa bata. Pangutana sa parmasyutiko og losyon sa kuto kon kulang ang pagsudlay."],
  },
  {
    id: "earoil", group: "care", topics: ["ear"], tier: "review",
    name: ["Oil drops for earwax", "Patak na langis sa tutuli", "Tulo nga lana sa atuli"], also: ["For a blocked ear, no cotton buds", "Para sa baradong tainga, walang cotton buds", "Para sa barado nga dalunggan, walay cotton buds"],
    use: ["Ears usually clean themselves. When wax blocks one, a few drops of oil soften it so it can slide out.", "Karaniwang kusang naglilinis ang tainga. Kapag nabarahan ng tutuli, pinapalambot ito ng ilang patak ng langis para kusang lumabas.", "Kasagaran molimpyo ra ang dalunggan sa kaugalingon. Kon mabarahan sa atuli, ang pipila ka tulo sa lana mopahumok niini aron mogawas."],
    how: [[["Earwax", "Tutuli", "Atuli"], "ear", "wax", [
      ["Lie on your side with the blocked ear facing up.", "Humiga nang patagilid, nakaharap pataas ang baradong tainga.", "Higda patakilid, nag-atubang pataas ang barado nga dalunggan."],
      ["Put in 2 to 3 drops of clean olive oil at room temperature. Never heat it.", "Patakan ng 2 hanggang 3 malinis na olive oil na hindi mainit o malamig. Huwag itong initin.", "Tuloi og 2 ngadto sa 3 ka limpyo nga olive oil nga dili init o bugnaw. Ayaw kini inita."],
      ["Stay on your side for 5 to 10 minutes.", "Manatiling nakatagilid nang 5 hanggang 10 minuto.", "Pabilin nga nakatakilid sulod sa 5 ngadto sa 10 minutos."],
      ["Do this 3 to 4 times a day for 3 to 5 days. The wax falls out by itself over about 2 weeks.", "Gawin 3 hanggang 4 na beses sa isang araw nang 3 hanggang 5 araw. Kusang lalabas ang tutuli sa loob ng mga 2 linggo.", "Buhata 3 ngadto sa 4 ka beses sa usa ka adlaw sulod sa 3 ngadto sa 5 ka adlaw. Mogawas ra ang atuli sulod sa mga 2 ka semana."]]]],
    studies: [["review", 2018, "Aaron et al., Cochrane Database of Systematic Reviews", "10.1002/14651858.CD012171.pub2",
      ["Ten studies of drops for clearing earwax.", "Sampung pag-aaral ng patak na pantanggal ng tutuli.", "Napulo ka pagtuon sa tulo nga pangkuha sa atuli."],
      ["One study suggested that five days of drops clears wax better than doing nothing. No type of drop was clearly better.", "Ayon sa isang pag-aaral, mas nakakatanggal ng tutuli ang limang araw na patak kaysa wala. Walang uri ng patak na malinaw na mas mabuti.", "Sumala sa usa ka pagtuon, mas makakuha sa atuli ang lima ka adlaw nga tulo kaysa wala. Walay klase sa tulo nga klaro nga mas maayo."],
      ["There was no high-quality evidence.", "Walang mataas na kalidad na ebidensiya.", "Walay taas og kalidad nga ebidensiya."]]],
    safety: ["Do not put anything in the ear if it hurts, leaks, or may have a hole in the eardrum. Never use cotton buds, hairpins, ear candles, warm onion or garlic juice.", "Huwag maglagay ng kahit ano sa tainga kung masakit, may tumutulo, o maaaring butas ang eardrum. Huwag gumamit ng cotton buds, hairpin, ear candle, o mainit na katas ng sibuyas o bawang.", "Ayaw pagbutang og bisan unsa sa dalunggan kon sakit, may motulo, o posibleng buslot ang eardrum. Ayaw gamit og cotton buds, hairpin, ear candle, o init nga duga sa sibuyas o ahos."],
  },
  {
    id: "nosebleed", group: "care", topics: ["ear"], tier: "none",
    name: ["Stopping a nosebleed", "Pagpapatigil ng balinguyngoy", "Pagpahunong sa sunggo"], also: ["Lean forward, not back", "Yumuko, huwag tumingala", "Duko, ayaw hangad"],
    use: ["Many of us were told to look up or to put a leaf in the nose. Looking up sends blood down the throat. Leaning forward and pinching works better.", "Marami sa atin ang tinuruang tumingala o maglagay ng dahon sa ilong. Bumababa ang dugo sa lalamunan kapag tumingala. Mas mabuti ang yumuko at pisilin ang ilong.", "Daghan nato ang gitudloan nga mohangad o magbutang og dahon sa ilong. Mokanaog ang dugo sa tutunlan kon mohangad. Mas maayo ang moduko ug pisliton ang ilong."],
    how: [[["Nosebleed", "Balinguyngoy", "Sunggo"], "nose", "nosebleed", [
      ["Sit down and lean forward, with your mouth open.", "Umupo at yumuko paharap, nakabukas ang bibig.", "Lingkod ug duko paatubang, nga abli ang baba."],
      ["Pinch the soft part of the nose, just above the nostrils, for 10 to 15 minutes. Do not let go to check.", "Pisilin ang malambot na bahagi ng ilong, sa itaas lang ng butas, nang 10 hanggang 15 minuto. Huwag bitawan para silipin.", "Pislita ang humok nga bahin sa ilong, sa ibabaw ra sa buho, sulod sa 10 ngadto sa 15 minutos. Ayaw buhii aron tan-awon."],
      ["Breathe through your mouth and spit out any blood.", "Huminga sa bibig at idura ang dugo.", "Ginhawa sa baba ug ibuga ang dugo."],
      ["You may hold a wrapped ice pack on top of the nose, though it is not proven to help. Do not blow or pick the nose afterward.", "Puwedeng dampian ng balot na yelo ang ibabaw ng ilong, kahit hindi pa napatunayang nakatutulong. Huwag suminga o mangulangot pagkatapos.", "Pwede dampian og giputos nga yelo ang ibabaw sa ilong, bisan wala pa mapamatud-i nga makatabang. Ayaw singa o pangulangot human niini."]]]],
    studies: [],
    safety: ["Go to a hospital if it lasts longer than 15 minutes of steady pinching, is very heavy, follows a hard hit to the head, or you take blood thinners. A nosebleed with fever may be dengue.", "Pumunta sa ospital kung lampas 15 minuto na kahit tuloy-tuloy ang pagpisil, napakalakas, galing sa malakas na tama sa ulo, o umiinom ka ng blood thinner. Maaaring dengue ang balinguyngoy na may lagnat.", "Adto sa ospital kon lapas na sa 15 minutos bisan sige og pislit, kusog kaayo, gikan sa kusog nga bunal sa ulo, o nag-inom ka og blood thinner. Ang sunggo nga may hilanat mahimong dengue."],
    safetyId: "https://www.nhs.uk/conditions/nosebleed/",
  },
  {
    id: "sinok", group: "care", topics: ["stomach"], tier: "none",
    name: ["Hiccup tricks", "Pampawala ng sinok", "Pangpawala sa sid-ok"], also: ["Cold water, sugar, holding your breath", "Malamig na tubig, asukal, pagpigil ng hininga", "Bugnaw nga tubig, asukal, pagpugong sa ginhawa"],
    use: ["Every family has its own trick, from a sudden scare to paper on a baby’s forehead. These are the gentler ones that health services also mention.", "May kani-kaniyang paraan ang bawat pamilya, mula panggugulat hanggang papel sa noo ng sanggol. Ito ang mas banayad na binabanggit din ng mga serbisyong pangkalusugan.", "May kaugalingong paagi ang matag pamilya, gikan sa pagpakugang hangtod sa papel sa agtang sa masuso. Mao kini ang mas hinay nga gihisgotan pod sa mga serbisyo sa panglawas."],
    how: [[["Hiccups", "Sinok", "Sid-ok"], "drink", "hiccups", [
      ["Sip ice-cold water slowly.", "Humigop nang dahan-dahan ng napakalamig na tubig.", "Higop og hinay sa bugnaw kaayo nga tubig."],
      ["Or hold your breath for a short time.", "O pigilin ang hininga nang sandali.", "O pugngi ang ginhawa kadiyot."],
      ["Or swallow a little sugar, bite a slice of lemon or calamondin, or taste some vinegar.", "O lumunok ng kaunting asukal, kumagat ng hiwa ng lemon o kalamansi, o tumikim ng suka.", "O tunol og gamayng asukal, mopaak og hiwa sa lemon o kalamansi, o motilaw og suka."],
      ["Or pull your knees up to your chest and lean forward.", "O iangat ang tuhod sa dibdib at yumuko.", "O ialsa ang tuhod sa dughan ug duko."]]]],
    studies: [],
    safety: ["Hiccups in a baby are normal and need none of this. Hiccups that last more than 48 hours, or come with chest pain, weakness or trouble speaking, need a doctor.", "Normal ang sinok ng sanggol at hindi kailangan ng alinman dito. Kailangan ng doktor ang sinok na lampas 48 oras, o may kasamang sakit ng dibdib, panghihina o hirap magsalita.", "Normal ang sid-ok sa masuso ug wala kinahanglana ang bisan asa niini. Kinahanglan og doktor ang sid-ok nga lapas sa 48 ka oras, o may kauban nga sakit sa dughan, kaluya o lisod nga pagsulti."],
    safetyId: "https://www.nhs.uk/symptoms/hiccups/",
  },
);
routes.ear = ["In the ear", "Sa tainga", "Sa dalunggan"];
