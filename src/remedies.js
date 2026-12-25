"use strict";
if (typeof module !== "undefined") globalThis.plants = require("./data.js").plants;
// How each plant is traditionally prepared, and home remedies that are not single herbs.
// Text is [English, Filipino, Cebuano]. Every method names the page or paper it was
// taken from (checked again 25 Dec 2026). These are records of practice, not advice.
const refs = {
  pitahc: ["https://pitahc.gov.ph/herbs-directory/", "PITAHC Directory of Herbs"],
  launion: ["https://ejbio.imedpub.com/articles/ethnomedicinal-knowledge-of-plants-among-the-indigenouspeoples-of-santol-la-union-philippines.pdf", "Field survey, Santol, La Union, 2017"],
  bataan: ["https://nopr.niscpr.res.in/bitstream/123456789/60193/1/IJTK%20Vol.21(3)%20595-604.pdf", "Field survey, Ayta communities, Bataan, 2022"],
  bicol: ["https://journal.bicol-u.edu.ph/assets/journal_pdf/4%20Cajuday%20Banares_21-38.pdf", "Field survey, Albay, 2019"],
  tawa: ["https://actamedicaphilippina.upm.edu.ph/index.php/acta/article/view/325", "Tawa-tawa survey, Acta Medica Philippina, 2018"],
  malunggay: ["https://www.stuartxchange.org/Malunggay.html", "Philippine Medicinal Plants, StuartXchange"],
  luya: ["https://www.stuartxchange.org/Luya.html", "Philippine Medicinal Plants, StuartXchange"],
  dilaw: ["https://www.stuartxchange.org/Dilaw.html", "Philippine Medicinal Plants, StuartXchange"],
  oregano: ["https://www.stuartxchange.org/Oregano.html", "Philippine Medicinal Plants, StuartXchange"],
  banaba: ["https://www.stuartxchange.org/Banaba.html", "Philippine Medicinal Plants, StuartXchange"],
  tanglad: ["https://www.stuartxchange.org/Tanglad.html", "Philippine Medicinal Plants, StuartXchange"],
  guyabano: ["https://www.stuartxchange.org/Guyabano.html", "Philippine Medicinal Plants, StuartXchange"],
  sabila: ["https://www.stuartxchange.org/Sabila.html", "Philippine Medicinal Plants, StuartXchange"],
  sinta: ["https://www.stuartxchange.org/Sinta.html", "Philippine Medicinal Plants, StuartXchange"],
  kalamansi: ["https://www.stuartxchange.org/Kalamansi.html", "Philippine Medicinal Plants, StuartXchange"],
  sampalok: ["https://www.stuartxchange.org/Sampalok.html", "Philippine Medicinal Plants, StuartXchange"],
  ikmo: ["https://www.stuartxchange.org/Ikmo.html", "Philippine Medicinal Plants, StuartXchange"],
  suob: ["https://www.stuartxchange.org/Suob.html", "Suob, StuartXchange"],
  throat: ["https://www.nhs.uk/symptoms/sore-throat/", "NHS, sore throat"],
  tooth: ["https://www.nhs.uk/symptoms/toothache/", "NHS, toothache"],
  sinus: ["https://www.nhs.uk/conditions/sinusitis-sinus-infection/", "NHS, sinusitis"],
  fda: ["https://www.fda.gov/consumers/consumer-updates/rinsing-your-sinuses-neti-pots-safe", "US FDA, safe sinus rinsing"],
  cuts: ["https://www.nhs.uk/conditions/cuts-and-grazes/", "NHS, cuts and grazes"],
  burns: ["https://www.nhs.uk/conditions/burns-and-scalds/", "NHS, burns and scalds"],
  stye: ["https://www.nhs.uk/conditions/stye/", "NHS, stye"],
  fissure: ["https://www.nhs.uk/conditions/anal-fissure/", "NHS, anal fissure"],
  cough: ["https://www.nhs.uk/symptoms/cough/", "NHS, cough"],
  childfever: ["https://www.nhs.uk/symptoms/fever-in-children/", "NHS, fever in children"],
  hilot: ["https://www.op.nysed.gov/professions/massage-therapy/precautions-massagebodywork-therapy", "Massage precautions, New York State"],
  jelly: ["https://medlineplus.gov/ency/article/002845.htm", "MedlinePlus, jellyfish stings"],
  ors: ["https://www.wiredhealthresources.net/presentations/500/story_content/external_files/Oral_Rehydration_Solutions_ORS_Made_at_Home--Rehydration_Project.pdf", "Rehydration Project, ORS made at home"],
  who: ["https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease", "WHO, diarrhoeal disease"],
  home: ["", ["Common household practice, no written source found", "Karaniwang gawi sa bahay, walang nakitang nakasulat na sanggunian", "Komon nga buhat sa balay, walay nakit-ang sinulat nga tinubdan"]],
};
const routes = {
  drink: ["To drink", "Iniinom", "Imnon"], eat: ["To eat", "Kinakain", "Kan-on"], skin: ["On the skin", "Sa balat", "Sa panit"],
  gargle: ["Rinsed in the mouth", "Pangmumog", "Ipanglimugmog"], wash: ["Wash or bath", "Panghugas o pampaligo", "Panghugas o pangligo"], breathe: ["Breathed in", "Nilalanghap", "Langhapon"], nose: ["In the nose", "Sa ilong", "Sa ilong"],
};
const COOL = ["Let it cool, then strain out the leaves.", "Palamigin, saka salain ang dahon.", "Pabugnawa, dayon salaa ang dahon."];
const WASHLEAF = ["Wash fresh leaves well and chop them.", "Hugasang mabuti ang sariwang dahon at tadtarin.", "Hugasi pag-ayo ang presko nga dahon ug tadtara."];
const HALF = ["Boil in 2 glasses of water until about half is left. Keep the lid off once it boils.", "Pakuluan sa 2 basong tubig hanggang kalahati na lang. Alisin ang takip kapag kumulo na.", "Pabukali sa 2 ka baso nga tubig hangtod katunga na lang. Kuhaa ang tabon kon mobukal na."];
const PATCH = ["Try a little on a small patch of skin first. Stop if it itches, burns or turns red.", "Subukan muna nang kaunti sa maliit na bahagi ng balat. Itigil kung nangati, humapdi o namula.", "Sulayi una og gamay sa gamayng bahin sa panit. Hunonga kon mokatol, mohapdos o mopula."];
// about: how to know the plant. how: [what for, route, source, steps]
const prep = {
  akapulko: {
    about: ["A shrub with big paired leaflets and upright yellow flower spikes that look like candles. It grows in open, damp places across the country.", "Palumpong na may malalaking magkapares na dahon at nakatayong dilaw na bulaklak na parang kandila. Tumutubo sa bukas at mamasa-masang lugar sa buong bansa.", "Kahoykahoy nga may dagkong pares nga dahon ug nagtindog nga dalag nga bulak nga morag kandila. Motubo sa hawan ug basa-basa nga dapit sa tibuok nasod."],
    how: [
      [["Ringworm (buni), an-an, athlete’s foot", "Buni, an-an, alipunga", "Bun-i, an-an, alipunga"], "skin", "pitahc", [
        ["Pick enough fresh leaves to cover the patch. Wash them.", "Pumitas ng sapat na sariwang dahon para sa apektadong balat. Hugasan.", "Pagkuha og igo nga presko nga dahon para sa apektadong panit. Hugasi."],
        ["Pound or grind them until the juice comes out.", "Dikdikin o gilingin hanggang lumabas ang katas.", "Dukdoka o galinga hangtod mogawas ang duga."],
        ["Rub the juice on the affected skin twice a day.", "Ipahid ang katas sa apektadong balat dalawang beses sa isang araw.", "Ipahid ang duga sa apektadong panit kaduha sa usa ka adlaw."],
        ["PITAHC describes doing this every day for 3 weeks.", "Ayon sa PITAHC, ginagawa ito araw-araw sa loob ng 3 linggo.", "Sumala sa PITAHC, buhaton kini kada adlaw sulod sa 3 ka semana."]]],
      [["Same skin problems, if the raw juice irritates", "Parehong problema sa balat, kung nakakairita ang hilaw na katas", "Parehas nga problema sa panit, kon makairita ang hilaw nga duga"], "wash", "pitahc", [
        ["Boil 1 glass of ground fresh leaves in 2 glasses of water until about 1 glass is left.", "Pakuluan ang 1 basong giniling na sariwang dahon sa 2 basong tubig hanggang mga 1 baso na lang.", "Pabukali ang 1 ka baso nga ginaling nga presko nga dahon sa 2 ka baso nga tubig hangtod mga 1 ka baso na lang."],
        COOL, ["Wash the affected skin with it twice a day, for up to 3 weeks.", "Ipanghugas sa apektadong balat dalawang beses sa isang araw, hanggang 3 linggo.", "Ipanghugas sa apektadong panit kaduha sa usa ka adlaw, hangtod 3 ka semana."]]]],
  },
  ampalaya: {
    about: ["A climbing vine with deeply cut leaves, small yellow flowers and a warty green fruit that turns orange when ripe. All parts taste bitter.", "Gumagapang na baging na may malalim na hiwa ang dahon, maliliit na dilaw na bulaklak at kulubot na berdeng bunga na nagiging kahel kapag hinog. Mapait ang lahat ng bahagi.", "Mokatkat nga bagon nga lawom og hiwa ang dahon, gagmay ang dalag nga bulak ug kunot ang lunhaw nga bunga nga ma-orange kon hinog. Pait ang tanang bahin."],
    how: [
      [["Blood sugar, as food", "Asukal sa dugo, bilang pagkain", "Asukal sa dugo, isip pagkaon"], "eat", "pitahc", [
        ["See a health center first. PITAHC describes this only alongside a diagnosis.", "Magpunta muna sa health center. Inilalarawan ito ng PITAHC kasabay lang ng pagsusuri ng doktor.", "Adto una sa health center. Gihulagway kini sa PITAHC uban lang sa pagsusi sa doktor."],
        ["Wash the young leaves and tops of the Makiling variety.", "Hugasan ang murang dahon at talbos ng Makiling na uri.", "Hugasi ang linghod nga dahon ug udlot sa Makiling nga klase."],
        ["Eat 1 cup as a salad or cooked in a dish, twice a day.", "Kainin ang 1 tasa bilang ensalada o ulam, dalawang beses sa isang araw.", "Kan-a ang 1 ka tasa isip salad o sud-an, kaduha sa usa ka adlaw."]]],
      [["Blood sugar, as a boiled drink", "Asukal sa dugo, bilang pinakuluan", "Asukal sa dugo, isip linaga"], "drink", "pitahc", [
        ["Boil 2 cups of young tops in 2 glasses of water for about 15 minutes, until half is left.", "Pakuluan ang 2 tasang talbos sa 2 basong tubig nang mga 15 minuto, hanggang kalahati na lang.", "Pabukali ang 2 ka tasa nga udlot sa 2 ka baso nga tubig og mga 15 minutos, hangtod katunga na lang."],
        COOL, ["PITAHC divides it into three parts, one taken 30 minutes before each meal.", "Hinahati ito ng PITAHC sa tatlo, isa bawat 30 minuto bago kumain.", "Gibahin kini sa PITAHC sa tulo, usa kada 30 minutos sa dili pa mokaon."]]]],
  },
  bawang: {
    about: ["A bulb of cloves in papery white or purple skin. In the Philippines it is grown in Ilocos, Batanes, Nueva Ecija, Batangas and Mindoro.", "Ulo na may mga butil na nababalot ng manipis na puti o lilang balat. Itinatanim sa Ilocos, Batanes, Nueva Ecija, Batangas at Mindoro.", "Ulo nga may mga liso nga giputos og nipis nga puti o lila nga panit. Gitanom sa Ilocos, Batanes, Nueva Ecija, Batangas ug Mindoro."],
    how: [
      [["Cholesterol, as food", "Kolesterol, bilang pagkain", "Kolesterol, isip pagkaon"], "eat", "pitahc", [
        ["Have your cholesterol checked first.", "Magpasuri muna ng kolesterol.", "Magpasusi una sa kolesterol."],
        ["Peel the cloves. PITAHC says to soak them in vinegar, blanch, grill or fry them in a little oil.", "Balatan ang mga butil. Ayon sa PITAHC, ibabad sa suka, banlian, ihawin o iprito sa kaunting mantika.", "Paniti ang mga liso. Sumala sa PITAHC, ihumol sa suka, banlawi og init, isugba o iprito sa gamayng mantika."],
        ["Eat them with meals. Ask your doctor how much. The PITAHC page says 2 to 3 bulbs three times a day, which is far more than people usually eat and may mean cloves.", "Kainin kasabay ng pagkain. Itanong sa doktor kung gaano karami. Nakasulat sa PITAHC ang 2 hanggang 3 ulo tatlong beses sa isang araw, na higit sa karaniwang kinakain at maaaring butil ang ibig sabihin.", "Kan-a uban sa pagkaon. Ipangutana sa doktor kon pila. Nasulat sa PITAHC ang 2 ngadto sa 3 ka ulo katulo sa usa ka adlaw, nga labaw kaayo sa naandang kan-on ug tingali liso ang pasabot."]]],
      [["Cough and colds, in soup", "Ubo at sipon, sa sabaw", "Ubo ug sip-on, sa sabaw"], "eat", "home", [
        ["Crush a few cloves and fry gently with ginger and onion.", "Dikdikin ang ilang butil at igisa sa luya at sibuyas.", "Dukdoka ang pipila ka liso ug igisa sa luya ug sibuyas."],
        ["Add water or broth, with chicken or rice, and simmer.", "Lagyan ng tubig o sabaw, may manok o bigas, at pakuluan nang mahina.", "Butangi og tubig o sabaw, uban sa manok o bugas, ug pabukali og hinay."],
        ["Eat it warm.", "Kainin nang mainit-init.", "Kan-a samtang init-init."]]]],
  },
  bayabas: {
    about: ["A small tree with smooth peeling bark, oval leaves with clear veins, white flowers and round green to yellow fruit full of hard seeds.", "Maliit na puno na makinis at natutuklap ang balat, biluhaba ang dahon na kita ang ugat, puti ang bulaklak at bilog ang bunga na maraming matigas na buto.", "Gamay nga kahoy nga hamis ug mapanit ang panit, taas-taas ang dahon nga klaro ang ugat, puti ang bulak ug lingin ang bunga nga daghan og gahi nga liso."],
    how: [
      [["Washing scabies (galis) and wounds with pus", "Panghugas sa galis at sugat na may nana", "Panghugas sa nuka ug samad nga may nana"], "wash", "pitahc", [
        ["Wash 1 or 2 handfuls of leafy tops.", "Hugasan ang 1 o 2 dakot na talbos.", "Hugasi ang 1 o 2 ka kumkom nga udlot."],
        ["Boil them in a small pot of water.", "Pakuluan sa maliit na kaserolang may tubig.", "Pabukali sa gamay nga kaldero nga may tubig."],
        ["Let it cool to lukewarm and strain it.", "Palamigin hanggang maligamgam at salain.", "Pabugnawa hangtod dagaang ug salaa."],
        ["Wash the area with it twice a day. See a health center if it reddens, spreads or you get a fever.", "Ipanghugas dalawang beses sa isang araw. Magpunta sa health center kung namula, kumalat o nilagnat ka.", "Ipanghugas kaduha sa usa ka adlaw. Adto sa health center kon mopula, mokatag o hilantan ka."]]],
      [["Swollen gums", "Namamagang gilagid", "Hubag nga lagos"], "gargle", "pitahc", [
        ["Boil 1 handful of leafy tops in a small pot of water.", "Pakuluan ang 1 dakot na talbos sa maliit na kaserolang may tubig.", "Pabukali ang 1 ka kumkom nga udlot sa gamay nga kaldero nga may tubig."],
        COOL, ["Swish or gargle while lukewarm, then spit it out. Do this twice a day.", "Imumog habang maligamgam, saka idura. Dalawang beses sa isang araw.", "Ilimugmog samtang dagaang, dayon ibuga. Kaduha sa usa ka adlaw."]]],
      [["Itchy skin, or a bath after giving birth", "Makating balat, o paligo pagkapanganak", "Katol nga panit, o kaligo human manganak"], "wash", "pitahc", [
        ["Boil enough leafy tops in a large pot of water.", "Magpakulo ng sapat na talbos sa malaking kaserola ng tubig.", "Pagpabukal og igo nga udlot sa dako nga kaldero nga tubig."],
        ["Cool until lukewarm. Test it with your elbow, then bathe with it.", "Palamigin hanggang maligamgam. Subukan sa siko, saka ipaligo.", "Pabugnawa hangtod dagaang. Sulayi sa siko, dayon ipaligo."],
        ["After birth, use it on the outside only and ask your midwife first.", "Pagkapanganak, sa labas lang gamitin at itanong muna sa komadrona.", "Human manganak, sa gawas ra gamiton ug ipangutana una sa komadrona."]]],
      [["Dizziness", "Pagkahilo", "Kalipong"], "breathe", "pitahc", [
        ["Crumple fresh leafy tops in your hand.", "Lamukusin sa kamay ang sariwang talbos.", "Kumota sa kamot ang presko nga udlot."],
        ["Hold them near the nose and breathe in the scent. Sit or lie down first so you do not fall.", "Ilapit sa ilong at langhapin. Umupo o humiga muna para hindi matumba.", "Ipaduol sa ilong ug simhota. Lingkod o higda una aron dili matumba."]]]],
  },
  lagundi: {
    about: ["A shrub with leaves split into five narrow fingers, grey-green underneath, and small violet flowers. It is common along roads and riverbanks.", "Palumpong na hati sa limang makitid na daliri ang dahon, abuhing-berde sa ilalim, at maliliit na lilang bulaklak. Karaniwan sa tabing-daan at tabing-ilog.", "Kahoykahoy nga nabahin sa lima ka hiktin nga tudlo ang dahon, abuhon ang ilawom, ug gagmay ang lila nga bulak. Komon sa daplin sa dalan ug suba."],
    how: [
      [["Cough", "Ubo", "Ubo"], "drink", "pitahc", [
        ["Wash fresh leaves and crush them. PITAHC lists 6 tablespoons for age 13 and up.", "Hugasan at dikdikin ang sariwang dahon. Nakatala sa PITAHC ang 6 na kutsara para sa edad 13 pataas.", "Hugasi ug dukdoka ang presko nga dahon. Gilista sa PITAHC ang 6 ka kutsara para sa edad 13 pataas."],
        ["Boil in 2 cups of water until half is left. Keep the lid off once it boils.", "Pakuluan sa 2 tasang tubig hanggang kalahati na lang. Alisin ang takip kapag kumulo na.", "Pabukali sa 2 ka tasa nga tubig hangtod katunga na lang. Kuhaa ang tabon kon mobukal na."],
        COOL, ["Drink it. PITAHC does not say how many times a day, so ask a health worker. Lagundi tablets and syrup have a fixed amount on the label.", "Inumin. Hindi sinabi ng PITAHC kung ilang beses sa isang araw, kaya magtanong sa health worker. Nakasulat sa label ang dami ng lagundi na tableta at syrup.", "Imna. Wala isulti sa PITAHC kon kapila sa usa ka adlaw, busa pangutana sa health worker. Nasulat sa label ang gidaghanon sa lagundi nga tableta ug syrup."]]],
      [["Fever, headache and flu", "Lagnat, sakit ng ulo at trangkaso", "Hilanat, labad sa ulo ug trangkaso"], "wash", "launion", [
        ["Chop the leaves and boil them in a large pot of water.", "Tadtarin ang dahon at pakuluan sa malaking kaserola ng tubig.", "Tadtara ang dahon ug pabukali sa dako nga kaldero nga tubig."],
        ["Let it cool to lukewarm and strain it.", "Palamigin hanggang maligamgam at salain.", "Pabugnawa hangtod dagaang ug salaa."],
        ["Soak a clean cloth, wring it out and sponge the body.", "Ibabad ang malinis na tela, pigain at ipunas sa katawan.", "Ihumol ang limpyo nga panapton, puga ug itrapo sa lawas."]]]],
  },
  niyog: {
    about: ["A woody vine whose flowers open white, then turn pink and red. The dry, five-ridged pod holds one seed. It is not the coconut (niyog).", "Makahoy na baging na puti ang bulaklak sa pagbuka, saka nagiging rosas at pula. May isang buto ang tuyong bunga na may limang kanto. Hindi ito ang niyog na may buko.", "Kahoy-kahoy nga bagon nga puti ang bulak sa pagbuka, dayon ma-rosas ug mapula. Usa ra ang liso sa uga nga bunga nga may lima ka kanto. Dili kini ang lubi."],
    how: [[["Intestinal worms", "Bulate sa bituka", "Bitok sa tinai"], "eat", "pitahc", [
      ["Ask a health center first. Deworming tablets are the usual treatment.", "Magtanong muna sa health center. Tabletang pampurga ang karaniwang gamot.", "Pangutana una sa health center. Tableta nga purga ang naandang tambal."],
      ["Take seeds only from ripe, dry pods. Fresh seeds cause more hiccups and stomach upset.", "Kumuha lang ng buto sa hinog at tuyong bunga. Mas nakakasinok at nakakasakit ng tiyan ang sariwang buto.", "Pagkuha lang og liso sa hinog ug uga nga bunga. Mas makasid-ok ug makasakit sa tiyan ang presko nga liso."],
      ["Chew well and follow with half to 1 glass of water. PITAHC lists 8 to 10 seeds for age 13 and up.", "Nguyaing mabuti at sundan ng kalahati hanggang 1 basong tubig. Nakatala sa PITAHC ang 8 hanggang 10 buto para sa edad 13 pataas.", "Usapa pag-ayo ug sundi og katunga ngadto sa 1 ka baso nga tubig. Gilista sa PITAHC ang 8 ngadto sa 10 ka liso para sa edad 13 pataas."],
      ["Never eat more than that. PITAHC says it may be repeated only after 1 week.", "Huwag lalampas doon. Ayon sa PITAHC, puwede lang ulitin pagkaraan ng 1 linggo.", "Ayaw palabi niana. Sumala sa PITAHC, pwede ra balikon human sa 1 ka semana."]]]],
  },
  sambong: {
    about: ["A tall, woolly plant with long toothed leaves that smell of camphor when crushed. It grows wild in grassland and open fields.", "Mataas at mabalahibong halaman na mahaba at may ngipin ang dahon, amoy alkampor kapag dinurog. Ligaw itong tumutubo sa damuhan at parang.", "Taas ug balhiboon nga tanom nga taas ug may ngipon ang dahon, baho og alkampor kon dugmokon. Motubo kini sa sagbotan ug hawan."],
    how: [
      [["Kidney stones, to increase urine", "Bato sa kidney, pampaihi", "Bato sa kidney, pampaihi"], "drink", "pitahc", [
        ["Have the stones checked first. Fever, severe pain or no urine needs a hospital.", "Ipasuri muna ang bato. Kapag may lagnat, matinding sakit o hindi makaihi, pumunta sa ospital.", "Ipasusi una ang bato. Kon may hilanat, grabe nga sakit o dili makaihi, adto sa ospital."],
        ["Wash and mince fresh leaves. PITAHC lists 6 tablespoons for age 13 and up.", "Hugasan at tadtarin nang pino ang sariwang dahon. Nakatala sa PITAHC ang 6 na kutsara para sa edad 13 pataas.", "Hugasi ug tadtara og pino ang presko nga dahon. Gilista sa PITAHC ang 6 ka kutsara para sa edad 13 pataas."],
        HALF, COOL, ["Divide into 3 parts and drink one part 3 times that day, with plenty of water.", "Hatiin sa 3 at inumin ang isang bahagi 3 beses sa araw na iyon, kasama ng maraming tubig.", "Bahina sa 3 ug imna ang usa ka bahin 3 ka beses nianang adlawa, uban sa daghang tubig."]]],
      [["Fever and headache", "Lagnat at sakit ng ulo", "Hilanat ug labad sa ulo"], "wash", "launion", [
        ["Chop the leaves and boil them in a large pot of water.", "Tadtarin ang dahon at pakuluan sa malaking kaserola ng tubig.", "Tadtara ang dahon ug pabukali sa dako nga kaldero nga tubig."],
        ["Cool until lukewarm, then use it to bathe or sponge the body.", "Palamigin hanggang maligamgam, saka ipaligo o ipunas sa katawan.", "Pabugnawa hangtod dagaang, dayon ipaligo o itrapo sa lawas."]]]],
  },
  tsaang: {
    about: ["A shrub with small, shiny, dark green leaves with a few teeth at the tip, tiny white flowers and orange-red berries. It is often grown as a hedge.", "Palumpong na may maliit, makintab at maitim-berdeng dahon na may ilang ngipin sa dulo, maliit na puting bulaklak at kahel-pulang bunga. Madalas gawing bakod.", "Kahoykahoy nga gagmay, sinaw ug itom-lunhaw ang dahon nga may pipila ka ngipon sa tumoy, gagmay nga puti nga bulak ug orange-pula nga bunga. Kasagaran himoong koral."],
    how: [
      [["Stomach pain", "Sakit ng tiyan", "Sakit sa tiyan"], "drink", "pitahc", [
        ["Wash and chop fresh leaves. PITAHC lists 3 tablespoons for age 13 and up, and none for children under 7.", "Hugasan at tadtarin ang sariwang dahon. Nakatala sa PITAHC ang 3 kutsara para sa edad 13 pataas, at hindi para sa batang wala pang 7.", "Hugasi ug tadtara ang presko nga dahon. Gilista sa PITAHC ang 3 ka kutsara para sa edad 13 pataas, ug dili para sa bata nga ubos sa 7."],
        ["Boil in 1 glass of water until half is left. Keep the lid off once it boils.", "Pakuluan sa 1 basong tubig hanggang kalahati na lang. Alisin ang takip kapag kumulo na.", "Pabukali sa 1 ka baso nga tubig hangtod katunga na lang. Kuhaa ang tabon kon mobukal na."],
        COOL, ["Drink it. If the pain stays, is severe or comes with vomiting, see a doctor.", "Inumin. Kung hindi nawala, matindi o may pagsusuka, magpatingin sa doktor.", "Imna. Kon dili mawala, grabe o may pagsuka, pakonsulta sa doktor."]]]],
  },
  ulasimang: {
    about: ["A soft, juicy little herb with heart-shaped leaves and thin upright spikes. It appears in damp, shady corners, pots and walls.", "Malambot at makatas na maliit na halaman na hugis-puso ang dahon at may manipis na nakatayong tangkay ng bulaklak. Sumusulpot sa mamasa-masang lilim, paso at pader.", "Humok ug dugaon nga gamay nga tanom nga korteng kasingkasing ang dahon ug nipis ang nagtindog nga bulak. Motubo sa basa-basa nga landong, paso ug bungbong."],
    how: [
      [["Uric acid, as a salad", "Uric acid, bilang ensalada", "Uric acid, isip salad"], "eat", "pitahc", [
        ["Have your uric acid checked first.", "Magpasuri muna ng uric acid.", "Magpasusi una sa uric acid."],
        ["Pick young tops from a clean place and wash them very well. They are eaten raw.", "Pumitas ng talbos sa malinis na lugar at hugasang mabuti. Kinakain itong hilaw.", "Pagkuha og udlot sa limpyo nga dapit ug hugasi pag-ayo. Kan-on kini nga hilaw."],
        ["Eat 1 loose cup as a salad, 3 times a day.", "Kumain ng 1 tasang hindi siksik bilang ensalada, 3 beses sa isang araw.", "Pagkaon og 1 ka tasa nga dili dasok isip salad, 3 ka beses sa usa ka adlaw."]]],
      [["Uric acid, as a boiled drink", "Uric acid, bilang pinakuluan", "Uric acid, isip linaga"], "drink", "pitahc", [
        ["Boil 1½ glasses of loose tops in 2 glasses of water for about 15 minutes, until half is left.", "Pakuluan ang 1½ basong hindi siksik na talbos sa 2 basong tubig nang mga 15 minuto, hanggang kalahati na lang.", "Pabukali ang 1½ ka baso nga dili dasok nga udlot sa 2 ka baso nga tubig og mga 15 minutos, hangtod katunga na lang."],
        COOL, ["Drink a third of a glass after each meal, 3 times a day.", "Uminom ng ikatlong bahagi ng baso pagkatapos kumain, 3 beses sa isang araw.", "Pag-inom og ikatulong bahin sa baso human mokaon, 3 ka beses sa usa ka adlaw."]]]],
  },
  yerba: {
    about: ["A low, creeping mint with rounded, wrinkled leaves and a strong minty smell. It grows easily in pots and in cool places.", "Mababa at gumagapang na mint na bilugan at kulubot ang dahon at matapang ang amoy. Madaling patubuin sa paso at malamig na lugar.", "Mubo ug mokamang nga mint nga lingin ug kunot ang dahon ug kusog ang baho. Dali patuboon sa paso ug bugnaw nga dapit."],
    how: [
      [["Toothache", "Sakit ng ngipin", "Sakit sa ngipon"], "drink", "pitahc", [
        ["Wash and mince fresh leaves. PITAHC lists 6 tablespoons for age 13 and up.", "Hugasan at tadtarin nang pino ang sariwang dahon. Nakatala sa PITAHC ang 6 na kutsara para sa edad 13 pataas.", "Hugasi ug tadtara og pino ang presko nga dahon. Gilista sa PITAHC ang 6 ka kutsara para sa edad 13 pataas."],
        HALF, COOL, ["Divide in 2. Drink one part, and the other after 3 to 4 hours if it still hurts. Then see a dentist.", "Hatiin sa 2. Inumin ang isa, at ang isa pa pagkaraan ng 3 hanggang 4 na oras kung masakit pa. Saka magpatingin sa dentista.", "Bahina sa 2. Imna ang usa, ug ang lain human sa 3 ngadto sa 4 ka oras kon sakit pa. Dayon pakonsulta sa dentista."]]],
      [["Headache", "Sakit ng ulo", "Labad sa ulo"], "skin", "pitahc", [
        ["Crush freshly picked leaves to bring out the juice.", "Dikdikin ang bagong pitas na dahon para lumabas ang katas.", "Dukdoka ang bag-ong kuha nga dahon aron mogawas ang duga."],
        ["Massage the juice on the forehead and top of the head. Keep it away from the eyes.", "Imasahe ang katas sa noo at tuktok ng ulo. Ilayo sa mata.", "Imasahe ang duga sa agtang ug tumoy sa ulo. Ipalayo sa mata."]]],
      [["Body pain", "Pananakit ng katawan", "Kasakit sa lawas"], "skin", "launion", [
        ["Crush the leaves.", "Dikdikin ang dahon.", "Dukdoka ang dahon."],
        ["Rub on the temples, nape, back, arms and legs, then rest under a light blanket.", "Ipahid sa sentido, batok, likod, braso at binti, saka magpahinga sa ilalim ng manipis na kumot.", "Ipahid sa dungan-dungan, tangkugo, likod, bukton ug batiis, dayon pahulay ilawom sa nipis nga habol."]]]],
  },
  banaba: {
    about: ["A tree with large smooth leaves that redden before falling, showy purple flowers and woody round fruits. It is often planted along streets.", "Punong malaki at makinis ang dahon na namumula bago malaglag, may matingkad na lilang bulaklak at makahoy na bilog na bunga. Madalas itanim sa gilid ng kalsada.", "Kahoy nga dagko ug hamis ang dahon nga mopula sa dili pa mataktak, lila nga hayag ang bulak ug kahoy-kahoy nga lingin ang bunga. Kasagaran itanom sa daplin sa dalan."],
    how: [
      [["Tea for blood sugar, or for trouble urinating", "Tsaa para sa asukal sa dugo, o hirap sa pag-ihi", "Tsa para sa asukal sa dugo, o lisod nga pagpangihi"], "drink", "banaba", [
        ["Older leaves are preferred. Wash them and dry them for one to two weeks.", "Mas gusto ang magulang na dahon. Hugasan at patuyuin nang isa hanggang dalawang linggo.", "Mas gusto ang gulang nga dahon. Hugasi ug paugaa og usa ngadto sa duha ka semana."],
        ["Boil or steep the dried leaves in water, then strain. The page records 50 grams to a pint (about 2 cups) of boiling water.", "Pakuluan o ibabad sa mainit na tubig ang tuyong dahon, saka salain. Nakatala sa pahina ang 50 gramo sa isang pint (mga 2 tasa) ng kumukulong tubig.", "Pabukali o ihumol sa init nga tubig ang uga nga dahon, dayon salaa. Natala sa panid ang 50 gramos sa usa ka pint (mga 2 ka tasa) nga nagbukal nga tubig."],
        ["It is drunk as a tea, 4 to 6 cups a day in that record. Do not add it to diabetes medicine without asking, because sugar can drop too low.", "Iniinom itong parang tsaa, 4 hanggang 6 na tasa sa isang araw ayon sa tala. Huwag isabay sa gamot sa diyabetis nang hindi nagtatanong, dahil maaaring bumaba nang husto ang asukal.", "Imnon kini nga morag tsa, 4 ngadto sa 6 ka tasa sa usa ka adlaw sumala sa tala. Ayaw isabay sa tambal sa diabetes nga dili mangutana, kay mahimong moubos pag-ayo ang asukal."]]],
      [["Flu, as a sponge bath", "Trangkaso, bilang pamunas", "Trangkaso, isip pangtrapo"], "wash", "launion", [
        ["Chop leaves and small branches and boil them in water.", "Tadtarin ang dahon at maliliit na sanga at pakuluan.", "Tadtara ang dahon ug gagmayng sanga ug pabukali."],
        ["Cool until comfortable, then sponge the body with a clean cloth.", "Palamigin hanggang kaya ng balat, saka ipunas gamit ang malinis na tela.", "Pabugnawa hangtod maagwanta, dayon itrapo gamit ang limpyo nga panapton."]]]],
  },
  guyabano: {
    about: ["A small tree with glossy oval leaves that smell strong when crushed, and a large green fruit with soft spines and white, sour-sweet flesh. The seeds are poisonous.", "Maliit na puno na makintab ang dahon at matapang ang amoy kapag dinurog, may malaking berdeng bunga na may malambot na tinik at puting maasim-tamis na laman. May lason ang buto.", "Gamay nga kahoy nga sinaw ang dahon ug kusog ang baho kon dugmokon, dako ang lunhaw nga bunga nga may humok nga tunok ug puti nga aslom-tam-is nga unod. May hilo ang liso."],
    how: [
      [["High blood pressure, fever and cramps", "Altapresyon, lagnat at pulikat", "Alta-presyon, hilanat ug bikog"], "drink", "bataan", [
        ["Wash the leaves.", "Hugasan ang dahon.", "Hugasi ang dahon."],
        ["Boil them in water, then strain.", "Pakuluan sa tubig, saka salain.", "Pabukali sa tubig, dayon salaa."],
        ["The people surveyed drink the liquid. The survey gives no amount, and frequent long-term use is linked with nerve problems. Another survey records the leaves being used to end a pregnancy, so never drink this when pregnant.", "Iniinom ito ng mga sinurbey. Walang dami na nakasulat, at iniuugnay sa problema sa ugat (nerve) ang madalas at matagalang paggamit. Sa isa pang survey, ginamit ang dahon para ihinto ang pagbubuntis, kaya huwag itong inumin kapag buntis.", "Imnon kini sa mga gisurbey. Walay gidaghanon nga nasulat, ug gilambigit sa problema sa nerbiyos ang subsob ug dugay nga paggamit. Sa laing survey, gigamit ang dahon aron hunongon ang pagmabdos, busa ayaw gyud kini imna kon mabdos."]]],
      [["Swollen muscles", "Namamagang kalamnan", "Hubag nga kaunoran"], "skin", "launion", [
        ["Boil the leaves and let them cool until warm.", "Pakuluan ang dahon at palamigin hanggang maligamgam.", "Pabukali ang dahon ug pabugnawa hangtod dagaang."],
        ["Add a few drops of oil and lay them on the sore muscle.", "Patakan ng kaunting langis at ipatong sa masakit na kalamnan.", "Tuloi og gamayng lana ug ibutang sa sakit nga kaunoran."]]],
      [["Swollen feet", "Namamagang paa", "Hubag nga tiil"], "skin", "guyabano", [
        ["Boil the leaves, strain, and let the water cool to warm.", "Pakuluan ang dahon, salain, at palamigin hanggang maligamgam.", "Pabukali ang dahon, salaa, ug pabugnawa hangtod dagaang."],
        ["Soak a clean cloth in it and lay it on the feet.", "Ibabad ang malinis na tela at ipatong sa paa.", "Ihumol ang limpyo nga panapton ug ibutang sa tiil."],
        ["Swollen feet can come from the heart, kidneys or pregnancy. Have it checked.", "Maaaring galing sa puso, kidney o pagbubuntis ang pamamaga ng paa. Ipasuri ito.", "Ang hubag nga tiil mahimong gikan sa kasingkasing, kidney o pagmabdos. Ipasusi kini."]]]],
  },
  dilaw: {
    about: ["A ginger relative with broad leaves and a bright orange root that stains hands and cloth yellow. It is sold fresh or as powder.", "Kamag-anak ng luya na malapad ang dahon at matingkad na kahel ang ugat na nakakadilaw ng kamay at tela. Ibinebenta nang sariwa o pulbos.", "Paryente sa luya nga lapad ang dahon ug hayag nga orange ang gamot nga makadalag sa kamot ug panapton. Gibaligya nga presko o pulbos."],
    how: [
      [["Tea for fever, gas and stomach ache", "Tsaa para sa lagnat, kabag at sakit ng tiyan", "Tsa para sa hilanat, kabuhi ug sakit sa tiyan"], "drink", "dilaw", [
        ["Wash a thumb-sized piece of fresh root and slice it.", "Hugasan ang sinlaki ng hinlalaking sariwang ugat at hiwain.", "Hugasi ang ingon og kumagko nga presko nga gamot ug hiwaa."],
        ["Boil it in 1 glass of water until half is left, then strain.", "Pakuluan sa 1 basong tubig hanggang kalahati na lang, saka salain.", "Pabukali sa 1 ka baso nga tubig hangtod katunga na lang, dayon salaa."],
        ["Drink it warm. Some people add ginger or honey.", "Inumin nang mainit-init. May naglalagay ng luya o pulot.", "Imna samtang init-init. Ang uban magbutang og luya o dugos."]]],
      [["Aching joints", "Masakit na kasukasuan", "Sakit nga lutahan"], "skin", "launion", [
        ["Pound the root or leaves.", "Dikdikin ang ugat o dahon.", "Dukdoka ang gamot o dahon."],
        ["Warm it with a little coconut oil. It should be warm, never hot.", "Initin kasama ng kaunting langis ng niyog. Maligamgam lang, hindi mainit.", "Inita uban sa gamayng lana sa lubi. Dagaang lang, dili init kaayo."],
        ["Lay it on the joint and hold it in place with a cloth.", "Ipatong sa kasukasuan at balutan ng tela.", "Ibutang sa lutahan ug putosi og panapton."], PATCH]]],
  },
  luya: {
    about: ["A thick, knobbly, spicy root with pale yellow flesh. The plant has narrow leaves on upright stems.", "Makapal, buko-buko at maanghang na ugat na maputlang dilaw ang laman. Makitid ang dahon sa nakatayong tangkay.", "Baga, bukoon ug halang nga gamot nga luspad nga dalag ang unod. Hiktin ang dahon sa nagtindog nga punoan."],
    how: [
      [["Sore throat, cough and hoarseness (salabat)", "Masakit na lalamunan, ubo at pamamaos (salabat)", "Sakit nga tutunlan, ubo ug paos (salabat)"], "drink", "luya", [
        ["Wash a thumb of ginger and slice or pound it.", "Hugasan ang sinlaki ng hinlalaking luya at hiwain o dikdikin.", "Hugasi ang ingon og kumagko nga luya ug hiwaa o dukdoka."],
        ["Boil it in about 2 cups of water for 10 to 15 minutes.", "Pakuluan sa mga 2 tasang tubig nang 10 hanggang 15 minuto.", "Pabukali sa mga 2 ka tasa nga tubig og 10 ngadto sa 15 minutos."],
        ["Strain it. Add a little sugar, honey or kalamansi if you like.", "Salain. Lagyan ng kaunting asukal, pulot o kalamansi kung gusto.", "Salaa. Butangi og gamayng asukal, dugos o kalamansi kon gusto."],
        ["Sip it warm.", "Higupin nang mainit-init.", "Higopa samtang init-init."]]],
      [["Sore throat, held in the mouth", "Masakit na lalamunan, ibinababad sa bibig", "Sakit nga tutunlan, ibutang sa baba"], "eat", "launion", [
        ["Peel and cut fresh ginger into small pieces.", "Balatan at hiwain nang maliit ang sariwang luya.", "Paniti ug hiwaa og gagmay ang presko nga luya."],
        ["Suck a piece slowly like candy. Not for small children, who can choke.", "Sipsipin nang dahan-dahan na parang kendi. Hindi para sa maliliit na bata dahil baka mabulunan.", "Supsopa og hinay nga morag kendi. Dili para sa gagmayng bata kay basin matuk-an."]]],
      [["Aching joints and body", "Masakit na kasukasuan at katawan", "Sakit nga lutahan ug lawas"], "skin", "launion", [
        ["Pound the ginger and warm it with coconut oil.", "Dikdikin ang luya at initin kasama ng langis ng niyog.", "Dukdoka ang luya ug inita uban sa lana sa lubi."],
        ["Put it on the sore part and cover with a cloth. Not on broken skin.", "Ilagay sa masakit na bahagi at takpan ng tela. Huwag sa may sugat.", "Ibutang sa sakit nga bahin ug taboni og panapton. Dili sa samad."], PATCH]]],
  },
  malunggay: {
    about: ["A light, open tree with feathery sprays of small round leaves, creamy flowers and long, three-sided pods. It is grown in backyards everywhere.", "Magaang puno na parang balahibo ang mga sangang may maliliit na bilog na dahon, krema ang bulaklak at mahaba ang tatlong-kantong bunga. Itinatanim sa mga bakuran.", "Gaan nga kahoy nga morag balahibo ang mga sanga nga may gagmayng lingin nga dahon, krema ang bulak ug taas ang tulo-kanto nga bunga. Gitanom sa mga tugkaran."],
    how: [
      [["To increase breast milk", "Pampadami ng gatas ng ina", "Pampadaghan sa gatas sa inahan"], "eat", "launion", [
        ["Strip the leaves from the stems and wash them.", "Himayin ang dahon mula sa tangkay at hugasan.", "Himaya ang dahon gikan sa punoan ug hugasi."],
        ["Add them to soup, such as tinola or shellfish broth, in the last few minutes.", "Ihalo sa sabaw, gaya ng tinola o sabaw ng tulya, sa huling ilang minuto.", "Isagol sa sabaw, sama sa tinola o sabaw sa kinhason, sa kataposang pipila ka minutos."],
        ["Eat the leaves and drink the broth. Frequent breastfeeding matters most.", "Kainin ang dahon at higupin ang sabaw. Pinakamahalaga ang madalas na pagpapasuso.", "Kan-a ang dahon ug higopa ang sabaw. Labing importante ang kanunay nga pagpasuso."]]],
      [["Small cuts and skin eruptions", "Maliit na hiwa at singaw sa balat", "Gamay nga samad ug nuka-nuka"], "skin", "launion", [
        ["Rinse the cut with clean running water first.", "Banlawan muna ang hiwa sa malinis na umaagos na tubig.", "Hugasi una ang samad sa limpyo nga nagdagayday nga tubig."],
        ["Tradition: pound washed leaves until soft and juicy and lay them on the skin.", "Nakaugalian: dikdikin ang hinugasang dahon hanggang malambot at makatas at ipatong sa balat.", "Naandan: dukdoka ang hinugasan nga dahon hangtod humok ug dugaon ug ibutang sa panit."],
        ["Raw leaves can carry germs. Do not put them in deep, dirty or infected wounds.", "May mikrobyo ang hilaw na dahon. Huwag ilagay sa malalim, marumi o may impeksiyong sugat.", "May kagaw ang hilaw nga dahon. Ayaw ibutang sa lawom, hugaw o impeksiyon nga samad."]]],
      [["Sore muscles", "Masakit na kalamnan", "Sakit nga kaunoran"], "skin", "launion", [
        ["Pound the leaves and warm them with coconut oil.", "Dikdikin ang dahon at initin kasama ng langis ng niyog.", "Dukdoka ang dahon ug inita uban sa lana sa lubi."],
        ["Lay on the muscle and wrap with a banana leaf.", "Ipatong sa kalamnan at balutan ng dahon ng saging.", "Ibutang sa kaunoran ug putosi og dahon sa saging."]]]],
  },
  oregano: {
    about: ["A creeping herb with thick, soft, hairy leaves with scalloped edges and a strong smell. It is not the oregano used on pizza.", "Gumagapang na halaman na makapal, malambot at mabalahibo ang dahon, kulot ang gilid at matapang ang amoy. Hindi ito ang oregano sa pizza.", "Mokamang nga tanom nga baga, humok ug balhiboon ang dahon, kulot ang daplin ug kusog ang baho. Dili kini ang oregano sa pizza."],
    how: [
      [["Cough, as leaf juice", "Ubo, bilang katas", "Ubo, isip duga"], "drink", "launion", [
        ["Wash the leaves and heat them briefly over a flame or in a dry pan until they wilt.", "Hugasan ang dahon at idarang sandali sa apoy o tuyong kawali hanggang malanta.", "Hugasi ang dahon ug ilanay kadiyot sa kalayo o uga nga kaha hangtod malaya."],
        ["Squeeze out the juice through a clean cloth.", "Pigain ang katas gamit ang malinis na tela.", "Puga ang duga gamit ang limpyo nga panapton."],
        ["The survey records drinking the juice three times a day but no exact amount. Ask before giving it to a child.", "Ayon sa survey, iniinom ang katas tatlong beses sa isang araw pero walang eksaktong dami. Magtanong bago ibigay sa bata.", "Sumala sa survey, imnon ang duga katulo sa usa ka adlaw apan walay eksaktong gidaghanon. Pangutana una sa dili pa ihatag sa bata."]]],
      [["Cough and colds, as a boiled drink", "Ubo at sipon, bilang pinakuluan", "Ubo ug sip-on, isip linaga"], "drink", "bicol", [WASHLEAF,
        ["Boil them in water for a few minutes, then strain.", "Pakuluan sa tubig nang ilang minuto, saka salain.", "Pabukali sa tubig og pipila ka minutos, dayon salaa."],
        ["Drink it warm. The survey says “oregano” but gives the name of the pizza herb, so it may mean a different plant.", "Inumin nang mainit-init. “Oregano” ang nasa survey pero pangalan ng halamang pang-pizza ang nakasulat, kaya maaaring ibang halaman ang tinutukoy.", "Imna samtang init-init. “Oregano” ang naa sa survey apan ngalan sa tanom nga pang-pizza ang nasulat, busa tingali laing tanom ang gipasabot."]]],
      [["Sprains and swelling", "Pilay at pamamaga", "Piang ug hubag"], "skin", "launion", [
        ["Pound the leaves and warm them with coconut oil.", "Dikdikin ang dahon at initin kasama ng langis ng niyog.", "Dukdoka ang dahon ug inita uban sa lana sa lubi."],
        ["Lay on the swelling and hold in place with a cloth. If you cannot move or stand on it, see a doctor.", "Ipatong sa pamamaga at balutan ng tela. Kung hindi maigalaw o maitapak, magpatingin sa doktor.", "Ibutang sa hubag ug putosi og panapton. Kon dili malihok o ikatunob, pakonsulta sa doktor."]]]],
  },
  sabila: {
    about: ["A clump of thick, pointed, spiny-edged leaves. Inside is a clear gel. Just under the skin is a bitter yellow sap, which is a strong laxative.", "Kumpol ng makakapal at matulis na dahon na may tinik sa gilid. Malinaw na gel ang nasa loob. Sa ilalim ng balat ay may mapait na dilaw na dagta na matapang na pampadumi.", "Pungpong sa baga ug talinis nga dahon nga may tunok sa daplin. Tin-aw nga gel ang naa sa sulod. Sa ilawom sa panit naay pait nga dalag nga tagok nga kusog nga pampalibang."],
    how: [
      [["Minor burns, sunburn and scrapes", "Bahagyang paso, sunburn at gasgas", "Gamay nga paso, sunburn ug garas"], "skin", "sabila", [
        ["For a burn, first cool it under cool running water for 20 minutes.", "Kung paso, palamigin muna sa umaagos na malamig na tubig nang 20 minuto.", "Kon paso, pabugnawa una sa nagdagayday nga bugnaw nga tubig og 20 minutos."],
        ["Cut a thick leaf at the base. Stand it upright until the yellow sap drains, then rinse.", "Putulin ang makapal na dahon sa puno. Itayo hanggang tumulo ang dilaw na dagta, saka banlawan.", "Putla ang baga nga dahon sa punoan. Patindoga hangtod motulo ang dalag nga tagok, dayon hugasi."],
        ["Trim the spines, open the leaf and scoop out the clear gel.", "Tanggalin ang tinik, buksan ang dahon at sandukin ang malinaw na gel.", "Kuhaa ang tunok, ablihi ang dahon ug sandoka ang tin-aw nga gel."],
        ["Spread a thin layer on unbroken skin. Do not use it on large, deep or blistered burns.", "Magpahid nang manipis sa balat na walang sugat. Huwag sa malaki, malalim o may paltos na paso.", "Pagpahid og nipis sa panit nga walay samad. Ayaw sa dako, lawom o may lapok nga paso."]]],
      [["Hair and scalp", "Buhok at anit", "Buhok ug anit"], "wash", "launion", [
        ["Rub the gel directly on the scalp.", "Ipahid ang gel nang direkta sa anit.", "Ipahid ang gel direkta sa anit."],
        ["Leave it for 5 minutes, then rinse. Traditionally it is mixed with gugo bark as a shampoo.", "Iwan nang 5 minuto, saka banlawan. Nakaugaliang ihalo sa balat ng gugo bilang shampoo.", "Biyai og 5 minutos, dayon hugasi. Naandang isagol sa panit sa gugo isip shampoo."], PATCH]]],
  },
  serpentina: {
    about: ["A small upright herb with square stems, narrow dark leaves and tiny white flowers with purple marks. It is extremely bitter. Another plant, Rauvolfia, is also called serpentina and is much more dangerous.", "Maliit at nakatayong halaman na parisukat ang tangkay, makitid at maitim ang dahon at maliliit na puting bulaklak na may lilang marka. Napakapait nito. May ibang halaman, ang Rauvolfia, na tinatawag ding serpentina at mas mapanganib.", "Gamay ug nagtindog nga tanom nga kuwadrado ang punoan, hiktin ug itom-itom ang dahon ug gagmay ang puti nga bulak nga may lila nga marka. Pait kaayo kini. May laing tanom, ang Rauvolfia, nga gitawag pod og serpentina ug mas peligroso."],
    how: [[["Fever, sore throat and colds", "Lagnat, masakit na lalamunan at sipon", "Hilanat, sakit nga tutunlan ug sip-on"], "drink", "sinta", [
      ["Make sure of the plant first. Buying a labelled product avoids mix-ups with Rauvolfia.", "Tiyakin muna ang halaman. Mas ligtas sa pagkakamali sa Rauvolfia ang produktong may label.", "Siguroha una ang tanom. Mas luwas sa pagkasayop sa Rauvolfia ang produkto nga may label."],
      ["The above-ground parts are dried, then boiled or steeped in hot water.", "Pinatutuyo ang bahaging nasa ibabaw ng lupa, saka pinakukuluan o ibinababad sa mainit na tubig.", "Pauga-on ang bahin nga naa sa ibabaw sa yuta, dayon pabukalan o ihumol sa init nga tubig."],
      ["It is strained and drunk in small amounts because it is so bitter. We found no Philippine source with a measured amount.", "Sinasala at iniinom nang kaunti dahil napakapait. Wala kaming nakitang sangguniang Pilipino na may sukat.", "Salaon ug imnon og gamay kay pait kaayo. Wala mi nakakitag tinubdang Pilipino nga may sukod."]]]],
  },
  tanglad: {
    about: ["A tall clump of long, thin, sharp-edged grass blades with a pale base that smells of lemon.", "Mataas na kumpol ng mahaba, manipis at matalas na dahon ng damo na maputla ang puno at amoy lemon.", "Taas nga pungpong sa taas, nipis ug hait nga dahon sa sagbot nga luspad ang punoan ug baho og lemon."],
    how: [
      [["Loose bowels and stomach discomfort", "Pagtatae at pananakit ng tiyan", "Kalibanga ug dili komportable nga tiyan"], "drink", "tanglad", [
        ["Wash a few leaves or stalks and cut them. Crush a small piece of ginger.", "Hugasan ang ilang dahon o tangkay at hiwain. Dikdikin ang maliit na luya.", "Hugasi ang pipila ka dahon o punoan ug hiwaa. Dukdoka ang gamay nga luya."],
        ["Boil together in water, then strain and add a little sugar.", "Sabay na pakuluan, saka salain at lagyan ng kaunting asukal.", "Dungana og pabukal, dayon salaa ug butangi og gamayng asukal."],
        ["Adults drink 1 cup, 3 times a day, after a loose stool. It does not replace oresol, which has the salts the body needs.", "Umiinom ang matatanda ng 1 tasa, 3 beses sa isang araw, pagkatapos magtae. Hindi nito kapalit ang oresol na may asin na kailangan ng katawan.", "Ang hamtong moinom og 1 ka tasa, 3 ka beses sa usa ka adlaw, human makalibang. Dili kini kapuli sa oresol nga may asin nga kinahanglan sa lawas."]]],
      [["Aching back and sprains", "Masakit na likod at pilay", "Sakit nga likod ug piang"], "skin", "tanglad", [
        ["Tradition mixes lemongrass oil with the same amount of coconut oil.", "Sa nakaugalian, hinahalo ang langis ng tanglad sa kasindaming langis ng niyog.", "Sa naandan, isagol ang lana sa tanglad sa parehas nga gidaghanon sa lana sa lubi."],
        ["Rub it in gently. This is strong, so many people add more coconut oil.", "Ipahid nang marahan. Matapang ito, kaya marami ang nagdadagdag ng langis ng niyog.", "Ipahid og hinay. Kusog kini, busa daghan ang magdugang og lana sa lubi."], PATCH]]],
  },
  tawatawa: {
    about: ["A low, hairy roadside weed with reddish stems, paired leaves and tiny green flower balls. It bleeds white sap when broken.", "Mababa at mabalahibong damo sa tabing-daan na mapula ang tangkay, magkapares ang dahon at may maliliit na berdeng bola ng bulaklak. Naglalabas ng puting dagta kapag binali.", "Mubo ug balhiboon nga sagbot sa daplin sa dalan nga pula-pula ang punoan, pares ang dahon ug gagmay nga lunhaw nga bola sa bulak. Mogawas ang puti nga tagok kon balion."],
    how: [
      [["Fever, and by many people for dengue", "Lagnat, at ginagamit ng marami sa dengue", "Hilanat, ug gamiton sa daghan sa dengue"], "drink", "tawa", [
        ["If it may be dengue, go to a clinic or hospital first. This drink does not replace fluids, blood tests or watching for warning signs.", "Kung maaaring dengue, pumunta muna sa klinika o ospital. Hindi nito kapalit ang likido, blood test at pagbabantay sa mga babala.", "Kon posibleng dengue, adto una sa klinika o ospital. Dili kini kapuli sa pluwido, blood test ug pagbantay sa mga timailhan."],
        ["Remove the roots and wash the whole plant well.", "Alisin ang ugat at hugasang mabuti ang buong halaman.", "Kuhaa ang gamot ug hugasi pag-ayo ang tibuok tanom."],
        ["Boil it in 3 to 5 cups of water for 5 minutes, then let it cool.", "Pakuluan sa 3 hanggang 5 tasang tubig nang 5 minuto, saka palamigin.", "Pabukali sa 3 ngadto sa 5 ka tasa nga tubig og 5 minutos, dayon pabugnawa."],
        ["Those surveyed drank it over 2 to 3 days and stopped at any side effect. They noticed more urination and sweating.", "Iniinom ito ng mga sinurbey sa loob ng 2 hanggang 3 araw at itinigil kapag may side effect. Napansin nila ang mas madalas na pag-ihi at pagpapawis.", "Imnon kini sa mga gisurbey sulod sa 2 ngadto sa 3 ka adlaw ug hunongon kon may side effect. Namatikdan nila ang mas kanunay nga pagpangihi ug singot."],
        ["Some people drip the sap in the eyes. Do not. Spurge sap can hurt the eye.", "May nagpapatak ng dagta sa mata. Huwag itong gawin. Nakakasakit sa mata ang ganitong dagta.", "May uban nga magpatulo sa tagok sa mata. Ayaw kini buhata. Makadaot sa mata kining klase sa tagok."]]]],
  },
};
for (const p of plants) Object.assign(p, prep[p.id]);
// groups: water, kitchen, body.  study format is the same as for plants
const groups = [["water", "Salt and clean water", "Asin at malinis na tubig", "Asin ug limpyo nga tubig"], ["kitchen", "From the kitchen", "Mula sa kusina", "Gikan sa kusina"], ["body", "Heat, oil and baths", "Init, langis at paligo", "Init, lana ug kaligo"]];
const remedies = [
  {
    id: "gargle", group: "water", topics: ["cough"], tier: "trial",
    name: ["Salt water gargle", "Mumog na tubig na may asin", "Limugmog nga tubig nga may asin"], also: ["For a sore, scratchy throat", "Para sa masakit at makating lalamunan", "Para sa sakit ug katol nga tutunlan"],
    use: ["Warm salty water loosens mucus and soothes a sore throat for a while. It is one of the first things many families try.", "Pinaluluwag ng maligamgam na tubig na may asin ang plema at pansamantalang pinagiginhawa ang lalamunan. Isa ito sa unang sinusubukan ng maraming pamilya.", "Ang dagaang nga tubig nga may asin mopaluag sa plema ug mopahupay kadiyot sa tutunlan. Usa kini sa unang sulayan sa daghang pamilya."],
    how: [[["Sore throat", "Masakit na lalamunan", "Sakit nga tutunlan"], "gargle", "throat", [
      ["Stir half a teaspoon of salt into a glass of warm water until it dissolves.", "Haluin ang kalahating kutsarita ng asin sa isang basong maligamgam na tubig hanggang matunaw.", "Kutawa ang tunga sa kutsarita nga asin sa usa ka baso nga dagaang nga tubig hangtod matunaw."],
      ["Take a mouthful, tilt your head back and gargle.", "Sumubo, tumingala at magmumog sa lalamunan.", "Paghungit, hangad ug limugmog sa tutunlan."],
      ["Spit it out. Do not swallow it.", "Idura. Huwag lunukin.", "Ibuga. Ayaw tunla."],
      ["Not for young children, who may swallow it.", "Hindi para sa maliliit na bata dahil baka malunok.", "Dili para sa gagmayng bata kay basin matunlan."]]]],
    studies: [["trial", 2005, "Satomura et al., American Journal of Preventive Medicine", "10.1016/j.amepre.2005.06.013", ["Healthy adults in Japan who gargled plain water, iodine, or did nothing special.", "Malulusog na nasa hustong gulang sa Japan na nagmumog ng tubig, iodine, o walang ginawa.", "Himsog nga hamtong sa Japan nga naglimugmog og tubig, iodine, o walay gibuhat."], ["Fewer colds in the plain water group than in the group that did nothing.", "Mas kaunti ang nagkasipon sa nagmumog ng tubig kaysa walang ginawa.", "Mas gamay ang gisip-on sa naglimugmog og tubig kaysa walay gibuhat."], ["It tested water without salt, to prevent colds. It did not test sore throat relief.", "Tubig na walang asin ang sinubok, pang-iwas sa sipon. Hindi sinubok ang ginhawa sa lalamunan.", "Tubig nga walay asin ang gisulayan, panglikay sa sip-on. Wala sulayi ang kahupayan sa tutunlan."]]],
    safety: ["It eases the throat but does not cure an infection. See a doctor for trouble breathing or swallowing, high fever, or a sore throat lasting over a week.", "Nakagiginhawa ito pero hindi gamot sa impeksiyon. Magpatingin kung hirap huminga o lumunok, mataas ang lagnat, o lampas isang linggo na ang sakit ng lalamunan.", "Makahupay kini apan dili tambal sa impeksiyon. Pakonsulta kon lisod moginhawa o motulon, taas ang hilanat, o lapas na sa usa ka semana ang sakit sa tutunlan."],
  },
  {
    id: "mouthrinse", group: "water", topics: ["mouth"], tier: "review",
    name: ["Salt water mouth rinse", "Panghugas ng bibig na may asin", "Panghugas sa baba nga may asin"], also: ["For toothache, mouth sores and after a tooth is pulled", "Para sa sakit ng ngipin, singaw at pagkabunot ng ngipin", "Para sa sakit sa ngipon, luas ug human maibot ang ngipon"],
    use: ["Held in the cheek rather than the throat, warm salt water cleans around a sore tooth, a mouth sore or healing gums.", "Ibinababad sa pisngi, hindi sa lalamunan. Nililinis nito ang paligid ng masakit na ngipin, singaw o naghihilom na gilagid.", "Ihumol sa aping, dili sa tutunlan. Molimpyo kini sa palibot sa sakit nga ngipon, luas o nag-ayo nga lagos."],
    how: [[["Toothache or mouth sore", "Sakit ng ngipin o singaw", "Sakit sa ngipon o luas"], "gargle", "tooth", [
      ["Stir half a teaspoon of salt into a glass of warm water.", "Haluin ang kalahating kutsarita ng asin sa isang basong maligamgam na tubig.", "Kutawa ang tunga sa kutsarita nga asin sa usa ka baso nga dagaang nga tubig."],
      ["Swish it gently around the sore side, then spit it out.", "Imumog nang marahan sa masakit na bahagi, saka idura.", "Ilimugmog og hinay sa sakit nga bahin, dayon ibuga."],
      ["Repeat as often as you like. Not for young children.", "Ulitin kung kailan gusto. Hindi para sa maliliit na bata.", "Balika kon kanus-a gusto. Dili para sa gagmayng bata."],
      ["After a tooth is pulled, follow your dentist on when to start. Rinsing too early can dislodge the clot.", "Pagkabunot ng ngipin, sundin ang dentista kung kailan magsisimula. Maaaring matanggal ang namuong dugo kung maaga.", "Human maibot ang ngipon, sunda ang dentista kon kanus-a mosugod. Mahimong matangtang ang namugnaw nga dugo kon sayo ra."]]]],
    studies: [["review", 2021, "Adekunle et al., Journal of Cranio-Maxillofacial Surgery", "10.1016/j.jcms.2021.09.001", ["Trials of warm salt water after tooth extraction.", "Mga trial ng maligamgam na tubig na may asin pagkabunot ng ngipin.", "Mga trial sa dagaang nga tubig nga may asin human maibot ang ngipon."], ["Dry socket was about as common with salt water as with antiseptic rinses.", "Halos pareho ang dami ng dry socket sa tubig-asin at sa antiseptic.", "Halos parehas ang kadaghan sa dry socket sa tubig-asin ug sa antiseptic."], ["Most of the studies had a high risk of bias. It did not test toothache.", "Mataas ang panganib ng bias sa karamihan. Hindi sinubok ang sakit ng ngipin.", "Taas ang risgo sa bias sa kasagaran. Wala sulayi ang sakit sa ngipon."]]],
    safety: ["It cannot fix a cavity or an abscess. Facial swelling, fever, or trouble opening the mouth needs a dentist or hospital the same day.", "Hindi nito maaayos ang butas na ngipin o nana. Kung maga ang mukha, may lagnat o hirap ibuka ang bibig, pumunta agad sa dentista o ospital.", "Dili kini makaayo sa buslot nga ngipon o nana. Kon hubag ang nawong, may hilanat o lisod ibuka ang baba, adto dayon sa dentista o ospital."],
  },
  {
    id: "noserinse", group: "water", topics: ["cough"], tier: "review",
    name: ["Salt water nose rinse", "Panghugas ng ilong na may asin", "Panghugas sa ilong nga may asin"], also: ["For a blocked or runny nose", "Para sa baradong ilong o sipon", "Para sa barado nga ilong o sip-on"],
    use: ["Salt water is sniffed or poured through the nose to wash out mucus and dust.", "Sinisinghot o ibinubuhos sa ilong ang tubig na may asin para maalis ang sipon at alikabok.", "Singhoton o ibubo sa ilong ang tubig nga may asin aron mawala ang sip-on ug abog."],
    how: [[["Blocked nose", "Baradong ilong", "Barado nga ilong"], "nose", "sinus", [
      ["Boil the water for 3 to 5 minutes and let it cool. Never use water straight from the tap. In the nose, germs in it can cause a rare but deadly brain infection.", "Pakuluan ang tubig nang 3 hanggang 5 minuto at palamigin. Huwag gumamit ng tubig na diretso sa gripo. Kapag pumasok sa ilong, maaaring magdulot ang mikrobyo nito ng bihira pero nakamamatay na impeksiyon sa utak.", "Pabukali ang tubig og 3 ngadto sa 5 minutos ug pabugnawa. Ayaw gamit og tubig nga diretso sa gripo. Kon mosulod sa ilong, ang kagaw niini mahimong hinungdan sa talagsaon apan makamatay nga impeksiyon sa utok."],
      ["Mix 1 teaspoon of salt and 1 teaspoon of baking soda into about 570 ml (just over 2 cups).", "Ihalo ang 1 kutsaritang asin at 1 kutsaritang baking soda sa mga 570 ml (lampas 2 tasa).", "Isagol ang 1 ka kutsarita nga asin ug 1 ka kutsarita nga baking soda sa mga 570 ml (sobra sa 2 ka tasa)."],
      ["Wash your hands. Over a sink, pour a little into your palm and sniff it into one nostril at a time.", "Maghugas ng kamay. Sa lababo, maglagay ng kaunti sa palad at singhutin sa isang butas ng ilong sa bawat pagkakataon.", "Paghugas sa kamot. Sa lababo, pagbutang og gamay sa palad ug singhota sa usa ka buho sa ilong matag higayon."],
      ["Breathe through your mouth and let it run back out. Make a fresh mix each time.", "Huminga sa bibig at hayaang tumulo palabas. Gumawa ng bago sa bawat gamit.", "Ginhawa sa baba ug pasagdi nga motulo pagawas. Paghimo og bag-o kada gamit."]]]],
    studies: [["review", 2015, "King et al., Cochrane Database of Systematic Reviews", "10.1002/14651858.CD006821.pub3", ["Trials of nasal salt water for colds and sinus infections.", "Mga trial ng tubig-asin sa ilong para sa sipon at sinusitis.", "Mga trial sa tubig-asin sa ilong para sa sip-on ug sinusitis."], ["Most results showed no difference. One larger trial in children found a slightly clearer nose.", "Karamihan ay walang nakitang pagkakaiba. Sa isang mas malaking trial sa bata, bahagyang lumuwag ang ilong.", "Kasagaran walay nakit-ang kalainan. Sa usa ka mas dako nga trial sa bata, miluag og gamay ang ilong."], ["The trials were small and at high risk of bias.", "Maliit ang mga trial at mataas ang panganib ng bias.", "Gagmay ang mga trial ug taas ang risgo sa bias."]]],
    safety: ["The water is the danger, not the salt. Use only boiled and cooled, distilled or sterile water, and wash and dry anything you use.", "Ang tubig ang delikado, hindi ang asin. Pinakuluan at pinalamig, distilled o sterile lang ang gamitin, at hugasan at patuyuin ang gamit.", "Ang tubig ang delikado, dili ang asin. Pinabukalan ug pinabugnawan, distilled o sterile ra ang gamiton, ug hugasi ug paugaa ang gamit."],
    safetyId: "https://www.fda.gov/consumers/consumer-updates/rinsing-your-sinuses-neti-pots-safe",
  },
  {
    id: "woundwash", group: "water", topics: ["skin"], tier: "review",
    name: ["Washing a small wound", "Paghugas ng maliit na sugat", "Paghugas sa gamay nga samad"], also: ["Clean water, salt water or guava water", "Malinis na tubig, tubig na may asin o tubig ng bayabas", "Limpyo nga tubig, tubig nga may asin o tubig sa bayabas"],
    use: ["Many families wash cuts with salt water or cooled guava leaf water. What matters most is plenty of clean running water, soon.", "Maraming pamilya ang naghuhugas ng sugat gamit ang tubig na may asin o pinalamig na tubig ng dahon ng bayabas. Pinakamahalaga ang maraming malinis na umaagos na tubig, agad.", "Daghang pamilya ang manghugas sa samad gamit ang tubig nga may asin o pinabugnawan nga tubig sa dahon sa bayabas. Labing importante ang daghang limpyo nga nagdagayday nga tubig, dayon."],
    how: [[["Small cuts and scrapes", "Maliit na hiwa at gasgas", "Gamay nga samad ug garas"], "wash", "cuts", [
      ["Press with a clean cloth until the bleeding stops. Wash your hands.", "Diinan ng malinis na tela hanggang tumigil ang dugo. Maghugas ng kamay.", "Dut-i og limpyo nga panapton hangtod mohunong ang dugo. Paghugas sa kamot."],
      ["Rinse the wound under clean running water. Use soap on the skin around it.", "Banlawan ang sugat sa malinis na umaagos na tubig. Sabunin ang balat sa paligid.", "Hugasi ang samad sa limpyo nga nagdagayday nga tubig. Sabuni ang panit sa palibot."],
      ["Pat it dry and cover it with a clean dressing. Change it when wet or dirty.", "Dampian para matuyo at takpan ng malinis na benda. Palitan kapag basa o marumi.", "Dampi-a aron mauga ug taboni og limpyo nga benda. Ilisi kon basa o hugaw."],
      ["Do not put toothpaste, coffee, vinegar or tobacco on it.", "Huwag lagyan ng toothpaste, kape, suka o tabako.", "Ayaw butangi og toothpaste, kape, suka o tabako."]]]],
    studies: [["review", 2022, "Fernandez et al., Cochrane Database of Systematic Reviews", "10.1002/14651858.CD003861.pub4", ["Trials comparing tap water, boiled water and salt water for wounds.", "Mga trial na naghambing ng tubig-gripo, pinakuluan at tubig-asin sa sugat.", "Mga trial nga nagtandi sa tubig-gripo, pinabukalan ug tubig-asin sa samad."], ["It is uncertain whether salt water is any better or worse than tap water.", "Hindi tiyak kung mas mabuti o mas masama ang tubig-asin kaysa tubig-gripo.", "Dili sigurado kon mas maayo o mas daotan ang tubig-asin kaysa tubig-gripo."], ["All the evidence was low or very low certainty.", "Mababa o napakababa ang katiyakan ng lahat ng ebidensiya.", "Ubos o ubos kaayo ang kasiguroan sa tanang ebidensiya."]]],
    safety: ["Animal bites and scratches need a clinic the same day for rabies, after washing with soap and water for at least 15 minutes. Deep or dirty wounds may need a tetanus shot.", "Ang kagat at kalmot ng hayop ay kailangang ipakita sa klinika sa araw ding iyon para sa rabies, pagkatapos hugasan ng sabon at tubig nang hindi bababa sa 15 minuto. Maaaring kailangan ng tetanus shot ang malalim o maruming sugat.", "Ang pinaakan ug garas sa hayop kinahanglan ipakita sa klinika nianang adlawa para sa rabies, human hugasi og sabon ug tubig sulod sa dili moubos sa 15 minutos. Ang lawom o hugaw nga samad tingali kinahanglan og tetanus shot."],
    safetyId: "https://www.who.int/news-room/fact-sheets/detail/rabies",
  },
  {
    id: "oresol", group: "water", topics: ["stomach"], tier: "review",
    name: ["Oresol and home rehydration drink", "Oresol at pantubig na gawa sa bahay", "Oresol ug ilimnon nga gihimo sa balay"], also: ["For loose bowels, vomiting and dehydration", "Para sa pagtatae, pagsusuka at pagkaubos ng tubig", "Para sa kalibanga, pagsuka ug kahubsan sa tubig"],
    use: ["Water alone is not enough when the body is losing salts. Sugar helps the gut take the salt and water back in.", "Hindi sapat ang tubig lang kapag nawawalan ng asin ang katawan. Tinutulungan ng asukal ang bituka na masipsip muli ang asin at tubig.", "Dili igo ang tubig ra kon mawad-an og asin ang lawas. Ang asukal motabang sa tinai aron masuyop pagbalik ang asin ug tubig."],
    how: [
      [["Best choice: an oresol sachet", "Pinakamabuti: pakete ng oresol", "Labing maayo: pakete sa oresol"], "drink", "who", [
        ["Get sachets from a health center or drugstore.", "Kumuha ng pakete sa health center o botika.", "Pagkuha og pakete sa health center o botika."],
        ["Mix one sachet with exactly the amount of clean water printed on it.", "Ihalo ang isang pakete sa eksaktong dami ng malinis na tubig na nakasulat dito.", "Isagol ang usa ka pakete sa eksaktong gidaghanon sa limpyo nga tubig nga nasulat niini."],
        ["Drink small sips often, more after each loose stool. Keep breastfeeding and eating.", "Uminom nang paunti-unti at madalas, dagdagan pagkatapos ng bawat pagtatae. Ituloy ang pagpapasuso at pagkain.", "Pag-inom og hinay-hinay ug kanunay, dugangi human sa matag kalibang. Ipadayon ang pagpasuso ug pagkaon."]]],
      [["Backup: if you have no sachet", "Pamalit: kung walang pakete", "Kapuli: kon walay pakete"], "drink", "ors", [
        ["Measure 1 litre of clean, boiled and cooled water.", "Sukatin ang 1 litrong malinis, pinakuluan at pinalamig na tubig.", "Sukda ang 1 ka litro nga limpyo, pinabukalan ug pinabugnawan nga tubig."],
        ["Add 6 level teaspoons of sugar and half a level teaspoon of salt. Use a real measuring teaspoon, scraped flat.", "Lagyan ng 6 na patag na kutsaritang asukal at kalahating patag na kutsaritang asin. Gumamit ng tunay na panukat, pinatag.", "Butangi og 6 ka patag nga kutsarita nga asukal ug tunga sa patag nga kutsarita nga asin. Gamit og tinuod nga panukod, pinatag."],
        ["Stir until clear. Taste it. If it is saltier than tears, throw it out and start again.", "Haluin hanggang matunaw. Tikman. Kung mas maalat pa sa luha, itapon at ulitin.", "Kutawa hangtod matunaw. Tilawi. Kon mas parat pa sa luha, ilabay ug balika."],
        ["Too much salt can be extremely harmful to a child. When unsure, add more water, never more salt.", "Lubhang mapanganib sa bata ang sobrang asin. Kung hindi sigurado, tubig ang idagdag, hindi asin.", "Peligro kaayo sa bata ang sobra nga asin. Kon dili sigurado, tubig ang idugang, dili asin."]]]],
    studies: [["trial", 1991, "Pizarro et al., New England Journal of Medicine", "10.1056/NEJM199102213240802", ["86 baby boys with diarrhea in a hospital, given rice-based or sugar-based rehydration drinks.", "86 na sanggol na lalaking nagtatae sa ospital, binigyan ng oresol na gawa sa bigas o asukal.", "86 ka masuso nga lalaki nga gikalibanga sa ospital, gihatagan og oresol nga hinimo sa bugas o asukal."], ["Both kinds are used to rehydrate. The rice-based drink led to less stool in the first 6 hours and more fluid absorbed.", "Parehong ginagamit sa pagbabalik ng tubig sa katawan. Sa gawa sa bigas, mas kaunti ang dumi sa unang 6 na oras at mas maraming tubig ang nasipsip.", "Parehas nga gigamit sa pagbalik sa tubig sa lawas. Sa hinimo sa bugas, mas gamay ang kalibang sa unang 6 ka oras ug mas daghang tubig ang nasuyop."], ["These were measured medical mixes, not home recipes.", "Sukat na medikal na timpla ang mga ito, hindi gawang bahay.", "Sinukod nga medikal nga timpla kini, dili hinimo sa balay."]]],
    safety: ["Go to a hospital for blood in the stool, sunken eyes, no urine for 6 hours, a very sleepy child, or vomiting everything. WHO also advises zinc for children with diarrhea, so ask the health center.", "Pumunta sa ospital kung may dugo sa dumi, lubog ang mata, hindi umihi nang 6 na oras, antukin ang bata, o isinusuka ang lahat. Payo rin ng WHO ang zinc sa batang nagtatae, kaya magtanong sa health center.", "Adto sa ospital kon may dugo sa tae, lubog ang mata, wala mangihi sulod sa 6 ka oras, katulgon kaayo ang bata, o isuka ang tanan. Tambag pod sa WHO ang zinc sa bata nga gikalibanga, busa pangutana sa health center."],
    safetyId: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease",
  },
  {
    id: "burnwater", group: "water", topics: ["skin"], tier: "none",
    name: ["Cool running water for burns", "Umaagos na malamig na tubig sa paso", "Nagdagayday nga bugnaw nga tubig sa paso"], also: ["Do this before any plant, oil or cream", "Gawin ito bago ang halaman, langis o cream", "Buhata kini sa dili pa ang tanom, lana o cream"],
    use: ["Toothpaste, soy sauce, vinegar and egg are common home answers to a burn. The World Health Organization says not to put any of these on a burn. Cool water is the remedy it teaches.", "Toothpaste, toyo, suka at itlog ang karaniwang inilalagay sa paso. Ayon sa World Health Organization, huwag maglagay ng ganito sa paso. Malamig na tubig ang itinuturo nito.", "Toothpaste, toyo, suka ug itlog ang komon nga ibutang sa paso. Sumala sa World Health Organization, ayaw pagbutang niini sa paso. Bugnaw nga tubig ang gitudlo niini."],
    how: [[["Burns and scalds", "Paso at banli", "Paso ug banli"], "wash", "burns", [
      ["Move away from the heat. Hold the burn under cool running water for 20 minutes, as soon as you can and within 3 hours.", "Lumayo sa init. Itapat ang paso sa umaagos na malamig na tubig nang 20 minuto, sa lalong madaling panahon at sa loob ng 3 oras.", "Palayo sa init. Itapat ang paso sa nagdagayday nga bugnaw nga tubig sulod sa 20 minutos, sa labing dali ug sulod sa 3 ka oras."],
      ["Take off rings, watches and clothes near it. Leave anything that is stuck.", "Alisin ang singsing, relo at damit na malapit. Huwag galawin ang nakadikit.", "Kuhaa ang singsing, relo ug sinina nga duol. Ayaw hilabti ang mipilit."],
      ["Cover it loosely with cling film or a clean cloth. Do not use ice and do not pop blisters.", "Takpan nang maluwag ng cling film o malinis na tela. Huwag mag-yelo at huwag putukin ang paltos.", "Taboni og luag og cling film o limpyo nga panapton. Ayaw gamit og yelo ug ayaw pabutha ang lapok."]]]],
    studies: [],
    safety: ["Go to a hospital for a burn that is very large or deep, is on the face, genitals or bottom, or came from electricity or a chemical. Have a health worker check any burn on a small child.", "Pumunta sa ospital kung napakalaki o malalim ang paso, nasa mukha, ari o puwit, o galing sa kuryente o kemikal. Ipatingin sa health worker ang anumang paso ng maliit na bata.", "Adto sa ospital kon dako kaayo o lawom ang paso, naa sa nawong, kinatawo o lubot, o gikan sa kuryente o kemikal. Ipatan-aw sa health worker ang bisan unsang paso sa gamay nga bata."],
    safetyId: "https://www.who.int/news-room/fact-sheets/detail/burns",
  },
  {
    id: "kalamansi", group: "kitchen", topics: ["cough"], tier: "trial",
    name: ["Kalamansi", "Kalamansi", "Limonsito (kalamansi)"], also: ["Also done with lemon or dayap", "Puwede rin ang lemon o dayap", "Pwede pod ang lemon o dayap"],
    use: ["The juice is drunk warm for cough, colds and sore throat. The peel is squeezed near the nose for nausea and faintness, and the juice is dabbed on itchy skin.", "Iniinom nang mainit ang katas para sa ubo, sipon at masakit na lalamunan. Pinipiga ang balat malapit sa ilong para sa pagduduwal at panghihina, at ipinapahid ang katas sa makating balat.", "Imnon nga init ang duga para sa ubo, sip-on ug sakit nga tutunlan. Pugaon ang panit duol sa ilong para sa kasukaon ug kalipong, ug ipahid ang duga sa katol nga panit."],
    how: [
      [["Warm kalamansi drink for colds", "Mainit na kalamansi para sa sipon", "Init nga kalamansi para sa sip-on"], "drink", "kalamansi", [
        ["Wash a few fruits, halve them and squeeze out the juice. Remove the seeds.", "Hugasan ang ilang bunga, hatiin at pigain. Alisin ang buto.", "Hugasi ang pipila ka bunga, tungaa ug puga. Kuhaa ang liso."],
        ["Add a cup of warm water, not boiling.", "Lagyan ng isang tasang maligamgam na tubig, hindi kumukulo.", "Butangi og usa ka tasa nga dagaang nga tubig, dili nagbukal."],
        ["Sweeten with a little honey or sugar. No honey for babies under 1 year.", "Patamisin ng kaunting pulot o asukal. Bawal ang pulot sa sanggol na wala pang 1 taon.", "Patam-isa og gamayng dugos o asukal. Bawal ang dugos sa masuso nga ubos sa 1 ka tuig."],
        ["Sip it while warm, then rinse your mouth with water. The acid wears down teeth.", "Higupin habang mainit-init, saka magmumog ng tubig. Nakakasira ng ngipin ang asim.", "Higopa samtang init-init, dayon limugmog og tubig. Makadaot sa ngipon ang aslom."]]],
      [["Dry cough, roasted fruit", "Tuyong ubo, inihaw na bunga", "Uga nga ubo, sinugba nga bunga"], "drink", "launion", [
        ["Roast the whole fruit briefly over a flame until it is warm and soft.", "Idarang sandali ang buong bunga hanggang uminit at lumambot.", "Isugba kadiyot ang tibuok bunga hangtod moinit ug mohumok."],
        ["Let it cool a little, cut it and squeeze out the juice to drink.", "Palamigin nang kaunti, hiwain at pigain ang katas para inumin.", "Pabugnawa og gamay, hiwaa ug puga ang duga aron imnon."]]],
      [["Nausea and faintness", "Pagduduwal at panghihina", "Kasukaon ug kalipong"], "breathe", "kalamansi", [
        ["Squeeze the peel near the nose, away from the eyes, and breathe in the scent.", "Pigain ang balat malapit sa ilong, malayo sa mata, at langhapin ang amoy.", "Puga ang panit duol sa ilong, layo sa mata, ug simhota ang baho."]]]],
    studies: [
      ["overview", 2023, "Venkatachalam et al., Molecules", "10.3390/molecules28083401", ["A review of what is in the fruit and how it is used.", "Pagsusuri sa laman ng bunga at mga gamit nito.", "Pagrepaso sa sulod sa bunga ug mga gamit niini."], ["The fruit has vitamin C and other plant compounds studied in laboratories.", "May vitamin C ang bunga at iba pang sangkap na pinag-aralan sa laboratoryo.", "May vitamin C ang bunga ug ubang sangkap nga gitun-an sa laboratoryo."], ["We found no trial of kalamansi for cough or colds.", "Wala kaming nakitang trial ng kalamansi para sa ubo o sipon.", "Wala mi nakakitag trial sa kalamansi para sa ubo o sip-on."]],
      ["review", 2013, "Hemilä and Chalker, Cochrane Database of Systematic Reviews", "10.1002/14651858.CD000980.pub4", ["Trials of vitamin C for the common cold.", "Mga trial ng vitamin C para sa sipon.", "Mga trial sa vitamin C para sa sip-on."], ["Taking it every day made colds a little shorter. It did not stop most people from catching one.", "Bahagyang umikli ang sipon sa araw-araw na pag-inom. Hindi nito napigilan ang sipon sa karamihan.", "Mimubo og gamay ang sip-on sa adlaw-adlaw nga pag-inom. Wala kini makapugong sa sip-on sa kasagaran."], ["Starting it after the cold began did not help consistently. These were vitamin C supplements, not juice.", "Hindi palaging nakatulong kung sinimulan nang may sipon na. Supplement ito, hindi katas.", "Dili kanunay nakatabang kon gisugdan human na ang sip-on. Supplement kini, dili duga."]]],
    safety: ["Citrus juice left on skin in sunlight can cause burns and dark patches, so wash it off. It can sting and worsen an acid stomach.", "Maaaring magdulot ng paso at maitim na marka ang katas ng kalamansi sa balat na naarawan, kaya hugasan. Mahapdi ito at maaaring magpalala ng asido sa tiyan.", "Ang duga sa kalamansi sa panit nga mainitan sa adlaw mahimong makapaso ug makapaitom, busa hugasi. Mohapdos kini ug mahimong mograbe ang asido sa tiyan."],
    safetyId: "https://dermnetnz.org/topics/phytophotodermatitis",
  },
  {
    id: "honey", group: "kitchen", topics: ["cough"], tier: "review",
    name: ["Honey", "Pulot", "Dugos"], also: ["For cough, day or night", "Para sa ubo, araw o gabi", "Para sa ubo, adlaw o gabii"],
    use: ["Honey is taken by the spoon or stirred into warm water, ginger tea or kalamansi to coat a scratchy throat.", "Iniinom ang pulot nang kutsara o hinahalo sa maligamgam na tubig, salabat o kalamansi para guminhawa ang makating lalamunan.", "Imnon ang dugos pinaagi sa kutsara o isagol sa dagaang nga tubig, salabat o kalamansi aron mahupay ang katol nga tutunlan."],
    how: [[["Hot lemon or kalamansi with honey", "Mainit na lemon o kalamansi na may pulot", "Init nga lemon o kalamansi nga may dugos"], "drink", "cough", [
      ["Squeeze half a lemon, or a few kalamansi, into a mug of boiled water.", "Pigain ang kalahating lemon, o ilang kalamansi, sa isang tasang pinakuluang tubig.", "Puga ang tunga sa lemon, o pipila ka kalamansi, sa usa ka tasa nga pinabukalan nga tubig."],
      ["Stir in 1 to 2 teaspoons of honey.", "Haluan ng 1 hanggang 2 kutsaritang pulot.", "Sagoli og 1 ngadto sa 2 ka kutsarita nga dugos."],
      ["Drink it warm. Do not give hot drinks to small children.", "Inumin nang mainit-init. Huwag bigyan ng mainit na inumin ang maliliit na bata.", "Imna samtang init-init. Ayaw hatagi og init nga ilimnon ang gagmayng bata."]]]],
    studies: [
      ["review", 2018, "Oduwole et al., Cochrane Database of Systematic Reviews", "10.1002/14651858.CD007094.pub5", ["Trials of honey in children with a cough.", "Mga trial ng pulot sa mga batang may ubo.", "Mga trial sa dugos sa mga bata nga gi-ubo."], ["It probably eased cough more than no treatment or a placebo.", "Malamang na mas nakagaan ito ng ubo kaysa walang gamot o placebo.", "Lagmit mas nakapahupay kini sa ubo kaysa walay tambal o placebo."], ["Most children were treated for only one night.", "Isang gabi lang ginamot ang karamihan sa mga bata.", "Usa ra ka gabii gitambalan ang kasagaran sa mga bata."]],
      ["review", 2021, "Abuelgasim et al., BMJ Evidence-Based Medicine", "10.1136/bmjebm-2020-111336", ["Trials of honey for colds and similar infections.", "Mga trial ng pulot para sa sipon at katulad na impeksiyon.", "Mga trial sa dugos para sa sip-on ug susamang impeksiyon."], ["Cough was less frequent and less severe than with usual care.", "Mas madalang at mas magaan ang ubo kaysa karaniwang alaga.", "Mas talagsa ug mas gaan ang ubo kaysa naandang pag-atiman."], ["Few studies compared it with a placebo.", "Kaunti ang naghambing nito sa placebo.", "Gamay ra ang nagtandi niini sa placebo."]]],
    safety: ["Never give honey to a baby under 1 year old, even a taste. It can carry spores that cause botulism, a rare but life-threatening illness. It is also sugar, so count it if you have diabetes.", "Huwag kailanman bigyan ng pulot ang sanggol na wala pang 1 taon, kahit tikim. Maaari itong may spore na nagdudulot ng botulism, isang bihira pero nakamamatay na sakit. Asukal din ito, kaya isama sa bilang kung may diyabetis.", "Ayaw gyud hatagi og dugos ang masuso nga ubos sa 1 ka tuig, bisan tilaw. Mahimong may spore kini nga hinungdan sa botulism, talagsaon apan makamatay nga sakit. Asukal pod kini, busa iapil sa ihap kon may diabetes."],
    safetyId: "https://www.nhs.uk/conditions/botulism/",
  },
  {
    id: "am", group: "kitchen", topics: ["stomach"], tier: "trial",
    name: ["Am and lugaw (rice water and porridge)", "Am at lugaw", "Am ug lugaw"], also: ["For an upset stomach and poor appetite", "Para sa sirang tiyan at walang gana", "Para sa guba nga tiyan ug walay gana"],
    use: ["Am is the starchy water from boiling rice. It is sipped when solid food will not stay down. Lugaw follows once eating is easier.", "Ang am ay ang malapot na tubig mula sa sinaing. Hinihigop ito kapag hindi pa kaya ang solidong pagkain. Sumusunod ang lugaw kapag nakakakain na.", "Ang am mao ang lapot nga tubig gikan sa linung-ag. Higopon kini kon dili pa makaya ang gahi nga pagkaon. Mosunod ang lugaw kon makakaon na."],
    how: [[["Upset stomach", "Sirang tiyan", "Guba nga tiyan"], "eat", "home", [
      ["Wash half a cup of rice and boil it in about 5 cups of clean water.", "Hugasan ang kalahating tasang bigas at pakuluan sa mga 5 tasang malinis na tubig.", "Hugasi ang tunga sa tasa nga bugas ug pabukali sa mga 5 ka tasa nga limpyo nga tubig."],
      ["For am, scoop off the cloudy water when the rice is soft. Add a small pinch of salt.", "Para sa am, sandukin ang malabong tubig kapag malambot na ang bigas. Lagyan ng kaunting asin.", "Para sa am, sandoka ang lubog nga tubig kon humok na ang bugas. Butangi og gamayng asin."],
      ["For lugaw, keep simmering and stirring until thick. Ginger is often added.", "Para sa lugaw, ituloy ang mahinang kulo at haluin hanggang lumapot. Madalas lagyan ng luya.", "Para sa lugaw, ipadayon ang hinay nga bukal ug kutawa hangtod molapot. Kasagaran butangan og luya."],
      ["Take small warm sips or spoonfuls.", "Humigop o sumubo nang paunti-unti habang mainit-init.", "Higop o hungit og hinay-hinay samtang init-init."]]]],
    studies: [["trial", 1991, "Pizarro et al., New England Journal of Medicine", "10.1056/NEJM199102213240802", ["86 baby boys with diarrhea in a hospital, given rice-based or sugar-based rehydration drinks.", "86 na sanggol na lalaking nagtatae sa ospital, binigyan ng oresol na gawa sa bigas o asukal.", "86 ka masuso nga lalaki nga gikalibanga sa ospital, gihatagan og oresol nga hinimo sa bugas o asukal."], ["The rice-based drink led to less stool in the first 6 hours and more fluid absorbed than the sugar-based one.", "Mas kaunti ang dumi sa unang 6 na oras at mas maraming tubig ang nasipsip sa gawa sa bigas kaysa sa asukal.", "Mas gamay ang kalibang sa unang 6 ka oras ug mas daghang tubig ang nasuyop sa hinimo sa bugas kaysa sa asukal."], ["Kitchen am does not have measured salts, so the result does not apply to it.", "Walang sukat na asin ang am sa bahay, kaya hindi nito masasabi ang bisa ng am.", "Walay sinukod nga asin ang am sa balay, busa dili kini magpamatuod sa am."]]],
    safety: ["Am is not a replacement for oresol, and it is not a milk substitute. Babies under 6 months need only breast milk or formula.", "Hindi kapalit ng oresol ang am, at hindi rin kapalit ng gatas. Gatas ng ina o formula lang ang kailangan ng sanggol na wala pang 6 na buwan.", "Dili kapuli sa oresol ang am, ug dili pod kapuli sa gatas. Gatas sa inahan o formula ra ang kinahanglan sa masuso nga ubos sa 6 ka bulan."],
  },
  {
    id: "saba", group: "kitchen", topics: ["stomach"], tier: "review",
    name: ["Green saba banana", "Hilaw na saging na saba", "Hilaw nga saging nga saba"], also: ["Boiled, for loose bowels", "Nilaga, para sa pagtatae", "Linung-ag, para sa kalibanga"],
    use: ["Unripe saba is boiled and mashed for a loose stomach. It is rich in starch that the gut digests slowly.", "Nilalaga at minamasa ang hilaw na saba para sa pagtatae. Mayaman ito sa starch na mabagal tunawin ng bituka.", "Lung-agon ug masahon ang hilaw nga saba para sa kalibanga. Daghan kini og starch nga hinay tunawon sa tinai."],
    how: [
      [["Loose bowels", "Pagtatae", "Kalibanga"], "eat", "home", [
        ["Wash green saba and boil it in the peel until soft, about 20 minutes.", "Hugasan ang hilaw na saba at ilaga nang may balat hanggang lumambot, mga 20 minuto.", "Hugasi ang hilaw nga saba ug lung-aga nga may panit hangtod mohumok, mga 20 minutos."],
        ["Peel, mash and eat a little at a time, plain or in lugaw.", "Balatan, masahin at kainin nang paunti-unti, puro o sa lugaw.", "Paniti, masaha ug kan-a og hinay-hinay, puro o sa lugaw."],
        ["Keep drinking oresol. Food does not replace the lost water and salt.", "Ituloy ang oresol. Hindi pinapalitan ng pagkain ang nawalang tubig at asin.", "Ipadayon ang oresol. Dili mapulihan sa pagkaon ang nawalang tubig ug asin."]]],
      [["Fever and headache", "Lagnat at sakit ng ulo", "Hilanat ug labad sa ulo"], "skin", "launion", [
        ["Wipe a young banana leaf clean and rub it with a little oil.", "Punasan ang murang dahon ng saging at pahiran ng kaunting langis.", "Trapohi ang linghod nga dahon sa saging ug pahiri og gamayng lana."],
        ["Lay it on the forehead. It feels cool.", "Ipatong sa noo. Malamig ito sa pakiramdam.", "Ibutang sa agtang. Bugnaw kini sa pamati."]]]],
    studies: [["review", 2024, "Gallo Ruelas et al., European Journal of Pediatrics", "10.1007/s00431-024-05679-0", ["Trials of cooked green banana in children with diarrhea, added to usual care.", "Mga trial ng lutong hilaw na saging sa mga batang nagtatae, dagdag sa karaniwang gamutan.", "Mga trial sa lutong hilaw nga saging sa mga bata nga gikalibanga, dugang sa naandang pagtambal."], ["Diarrhea probably ended sooner.", "Malamang na mas maagang tumigil ang pagtatae.", "Lagmit mas sayo mihunong ang kalibanga."], ["The children also had usual treatment. It was not tested in adults.", "May karaniwang gamutan din ang mga bata. Hindi ito sinubok sa matatanda.", "May naandang pagtambal pod ang mga bata. Wala kini sulayi sa mga hamtong."]]],
    safety: ["Bananas are high in potassium. People with kidney disease should ask first.", "Mataas sa potassium ang saging. Magtanong muna ang may sakit sa kidney.", "Taas sa potassium ang saging. Mangutana una ang may sakit sa kidney."],
  },
  {
    id: "buko", group: "kitchen", topics: ["urine", "stomach"], tier: "trial",
    name: ["Buko juice", "Sabaw ng buko", "Tubig sa butong"], also: ["Young coconut water", "Tubig ng murang niyog", "Tubig sa linghod nga lubi"],
    use: ["Fresh young coconut water is drunk for difficult urination, after heat or exercise, and for an upset stomach.", "Iniinom ang sariwang sabaw ng buko para sa hirap na pag-ihi, pagkatapos mainitan o mag-ehersisyo, at sa sirang tiyan.", "Imnon ang presko nga tubig sa butong para sa lisod nga pagpangihi, human mainitan o mag-ehersisyo, ug sa guba nga tiyan."],
    how: [[["Difficult urination, thirst", "Hirap na pag-ihi, uhaw", "Lisod nga pagpangihi, kauhaw"], "drink", "launion", [
      ["Choose a young green coconut without cracks.", "Pumili ng murang buko na walang basag.", "Pagpili og linghod nga butong nga walay liki."],
      ["Wash the outside, open it with a clean knife and drink it fresh.", "Hugasan ang labas, buksan gamit ang malinis na kutsilyo at inumin nang sariwa.", "Hugasi ang gawas, ablihi gamit ang limpyo nga kutsilyo ug imna nga presko."],
      ["Drink it the same day or keep it cold. It spoils quickly.", "Inumin sa araw ding iyon o ilagay sa ref. Madali itong mapanis.", "Imna nianang adlawa o ibutang sa ref. Dali kini mapan-os."]]]],
    studies: [["trial", 2002, "Saat et al., Journal of Physiological Anthropology", "10.2114/jpa.21.93", ["Eight healthy men drinking coconut water, a sports drink or water after exercise.", "Walong malusog na lalaking uminom ng sabaw ng buko, sports drink o tubig pagkatapos mag-ehersisyo.", "Walo ka himsog nga lalaki nga miinom og tubig sa butong, sports drink o tubig human mag-ehersisyo."], ["Coconut water rehydrated them about as well as the others.", "Halos kasinghusay ng iba ang sabaw ng buko sa pagbabalik ng tubig sa katawan.", "Halos parehas ra sa uban ang tubig sa butong sa pagbalik sa tubig sa lawas."], ["They were healthy people after exercise. It did not test diarrhea or urine infection.", "Malulusog sila at galing sa ehersisyo. Hindi sinubok ang pagtatae o impeksiyon sa ihi.", "Himsog sila ug gikan sa ehersisyo. Wala sulayi ang kalibanga o impeksiyon sa ihi."]]],
    safety: ["It has a lot of potassium, which can be dangerous with kidney disease or some blood pressure medicines. Burning or fever with urination may be an infection that needs medicine.", "Mataas ito sa potassium na maaaring delikado kung may sakit sa kidney o umiinom ng ilang gamot sa altapresyon. Maaaring impeksiyon na kailangan ng gamot ang mahapding pag-ihi o may lagnat.", "Taas kini sa potassium nga mahimong delikado kon may sakit sa kidney o nag-inom og ubang tambal sa alta-presyon. Ang hapdos nga pagpangihi o may hilanat mahimong impeksiyon nga kinahanglan og tambal."],
  },
  {
    id: "sampalok", group: "kitchen", topics: ["cough", "fever", "stomach"], tier: "none",
    name: ["Sampalok (tamarind)", "Sampalok", "Sambag (sampalok)"], also: ["Fruit pulp and leaves", "Laman ng bunga at dahon", "Unod sa bunga ug dahon"],
    use: ["The ripe pulp is made into a cooling drink for fever and eaten as a mild laxative. The leaves are boiled for cough and for baths.", "Ginagawang inuming pampalamig sa lagnat ang hinog na laman at kinakain bilang banayad na pampadumi. Pinakukuluan ang dahon para sa ubo at pampaligo.", "Himoong pampabugnaw nga ilimnon sa hilanat ang hinog nga unod ug kan-on isip hinay nga pampalibang. Pabukalan ang dahon para sa ubo ug pangligo."],
    how: [
      [["Fever drink", "Inumin sa lagnat", "Ilimnon sa hilanat"], "drink", "sampalok", [
        ["Shell ripe pods and soak the pulp in clean water.", "Balatan ang hinog na bunga at ibabad ang laman sa malinis na tubig.", "Paniti ang hinog nga bunga ug ihumol ang unod sa limpyo nga tubig."],
        ["Mash it with a spoon, then strain out seeds and strings.", "Durugin ng kutsara, saka salain ang buto at hibla.", "Dugmoka sa kutsara, dayon salaa ang liso ug lanot."],
        ["Sweeten to taste and drink.", "Patamisin ayon sa gusto at inumin.", "Patam-isa sumala sa gusto ug imna."]]],
      [["Constipation", "Tibi", "Kalisod sa pagkalibang"], "eat", "sampalok", [
        ["Eat some ripe pulp and follow it with plenty of water.", "Kumain ng hinog na laman at sundan ng maraming tubig.", "Pagkaon og hinog nga unod ug sundi og daghang tubig."]]],
      [["Cough", "Ubo", "Ubo"], "drink", "bataan", [WASHLEAF,
        ["Boil them in water, strain and drink warm.", "Pakuluan sa tubig, salain at inumin nang mainit-init.", "Pabukali sa tubig, salaa ug imna samtang init-init."]]]],
    studies: [],
    safety: ["Candied and salted sampalok has a lot of sugar and salt. Constipation with severe pain, vomiting or blood needs a doctor.", "Maraming asukal at asin ang minatamis at inasnang sampalok. Kailangan ng doktor ang tibi na may matinding sakit, pagsusuka o dugo.", "Daghan og asukal ug asin ang tinam-is ug inasinan nga sampalok. Kinahanglan og doktor ang kalisod sa pagkalibang nga may grabe nga sakit, pagsuka o dugo."],
  },
  {
    id: "suka", group: "kitchen", topics: ["skin", "fever"], tier: "review",
    name: ["Vinegar (suka)", "Suka", "Suka"], also: ["For jellyfish stings and fever cloths", "Para sa dikya at pamunas sa lagnat", "Para sa buboy (dikya) ug pangtrapo sa hilanat"],
    use: ["Vinegar is poured on jellyfish stings at the beach. Some families also dip a cloth in diluted vinegar for a feverish forehead.", "Ibinubuhos ang suka sa tusok ng dikya sa dagat. May mga pamilya ring nagbababad ng tela sa pinalabnaw na suka para sa noong may lagnat.", "Ibubo ang suka sa tusok sa buboy sa dagat. May mga pamilya pod nga maghumol og panapton sa gipalasaw nga suka para sa agtang nga gihilantan."],
    how: [[["Jellyfish sting", "Tusok ng dikya", "Tusok sa buboy"], "skin", "jelly", [
      ["Get out of the water. For trouble breathing, chest pain or a large sting, call 911 at once.", "Umahon sa tubig. Kung hirap huminga, masakit ang dibdib o malaki ang tusok, tumawag agad sa 911.", "Kaw-as sa tubig. Kon lisod moginhawa, sakit ang dughan o dako ang tusok, tawag dayon sa 911."],
      ["Pour plenty of household vinegar over the sting for at least 30 seconds.", "Buhusan ng maraming suka ang tusok nang hindi bababa sa 30 segundo.", "Bubui og daghang suka ang tusok sulod sa dili moubos sa 30 segundos."],
      ["No vinegar? Rinse with sea water. Do not rub, scrape or use urine.", "Walang suka? Banlawan ng tubig-dagat. Huwag kuskusin, kayurin o ihian.", "Walay suka? Hugasi og tubig sa dagat. Ayaw kuskosa, kayosa o ihii."],
      ["Soak in hot tap water that is comfortable, not scalding, for 20 to 40 minutes.", "Ibabad sa mainit na tubig na kaya ng balat, hindi nakakapaso, nang 20 hanggang 40 minuto.", "Ihumol sa init nga tubig nga maagwanta, dili makapaso, sulod sa 20 ngadto sa 40 minutos."]]],
      [["Fever cloth", "Pamunas sa lagnat", "Pangtrapo sa hilanat"], "skin", "home", [
        ["Mix a little vinegar into a basin of lukewarm water.", "Maghalo ng kaunting suka sa palangganang maligamgam na tubig.", "Pagsagol og gamayng suka sa palanggana nga dagaang nga tubig."],
        ["Wring out a cloth and lay it on the forehead. Plain water does the same job.", "Pigain ang tela at ipatong sa noo. Pareho lang ang nagagawa ng simpleng tubig.", "Puga ang panapton ug ibutang sa agtang. Parehas ra ang mahimo sa yanong tubig."]]]],
    studies: [["review", 2023, "McGee et al., Cochrane Database of Systematic Reviews", "10.1002/14651858.CD009688.pub3", ["Trials of treatments for jellyfish stings.", "Mga trial ng panlunas sa tusok ng dikya.", "Mga trial sa pagtambal sa tusok sa buboy."], ["The reviewers were unsure which treatment works best.", "Hindi natiyak ng mga nagsuri kung alin ang pinakamabisa.", "Wala masiguro sa mga nagrepaso kon asa ang labing epektibo."], ["The certainty of all the evidence was very low, and jellyfish differ by place.", "Napakababa ng katiyakan ng lahat ng ebidensiya, at iba-iba ang dikya sa bawat lugar.", "Ubos kaayo ang kasiguroan sa tanang ebidensiya, ug lain-lain ang buboy sa matag dapit."]]],
    safety: ["Vinegar burns skin if left on undiluted, and it stings open wounds. Never put it on a burn or in the eyes.", "Nakakapaso ang purong suka kapag iniwan sa balat, at mahapdi sa sugat. Huwag ilagay sa paso o sa mata.", "Makapaso ang purong suka kon biyaan sa panit, ug hapdos sa samad. Ayaw ibutang sa paso o sa mata."],
  },
  {
    id: "sabaw", group: "kitchen", topics: ["cough"], tier: "trial",
    name: ["Hot soup and warm drinks", "Mainit na sabaw at inumin", "Init nga sabaw ug ilimnon"], also: ["Tinola, arroz caldo, warm water", "Tinola, arroz caldo, maligamgam na tubig", "Tinola, arroz caldo, dagaang nga tubig"],
    use: ["Tinola with ginger and malunggay or chili leaves is the classic sick-day meal. Warmth, salt and liquid ease a stuffy, achy cold.", "Tinolang may luya at malunggay o dahon ng sili ang kinagisnang pagkain kapag may sakit. Nakagiginhawa sa sipon ang init, alat at sabaw.", "Ang tinola nga may luya ug malunggay o dahon sa sili ang naandang pagkaon kon masakiton. Makahupay sa sip-on ang init, asin ug sabaw."],
    how: [[["Colds and body aches", "Sipon at pananakit ng katawan", "Sip-on ug kasakit sa lawas"], "eat", "home", [
      ["Fry sliced ginger, garlic and onion in a little oil.", "Igisa ang hiniwang luya, bawang at sibuyas sa kaunting mantika.", "Igisa ang hiniwa nga luya, ahos ug sibuyas sa gamayng mantika."],
      ["Add chicken and water and simmer until the chicken is cooked through.", "Ilagay ang manok at tubig at pakuluan nang mahina hanggang maluto ang manok.", "Ibutang ang manok ug tubig ug pabukali og hinay hangtod maluto ang manok."],
      ["Add green papaya or sayote, then malunggay at the end.", "Idagdag ang hilaw na papaya o sayote, saka malunggay sa huli.", "Idugang ang hilaw nga kapayas o sayote, dayon malunggay sa kataposan."],
      ["Eat it warm and keep drinking water through the day.", "Kainin nang mainit-init at uminom ng tubig buong araw.", "Kan-a samtang init-init ug inom og tubig tibuok adlaw."]]]],
    studies: [
      ["trial", 2008, "Sanu and Eccles, Rhinology", "pmid:19145994", ["30 people with a cold given a hot or room-temperature fruit drink.", "30 taong may sipon na binigyan ng mainit o hindi mainit na inuming prutas.", "30 ka tawo nga gisip-on nga gihatagan og init o dili init nga ilimnon nga prutas."], ["The hot drink eased more symptoms, including sore throat, chills and tiredness.", "Mas maraming sintomas ang pinagaan ng mainit na inumin, kasama ang sakit ng lalamunan, ginaw at pagod.", "Mas daghang gibati ang nahupay sa init nga ilimnon, apil ang sakit sa tutunlan, katugnaw ug kakapoy."], ["It did not open the nose when measured, and part may be a placebo effect.", "Hindi nito binuksan ang ilong nang sukatin, at maaaring placebo ang bahagi.", "Wala kini makaabli sa ilong sa dihang gisukod, ug tingali placebo ang usa ka bahin."]],
      ["lab", 2000, "Rennard et al., Chest", "10.1378/chest.118.4.1150", ["Homemade chicken soup tested on white blood cells in a laboratory.", "Lutong-bahay na sabaw ng manok na sinubok sa white blood cell sa laboratoryo.", "Linuto sa balay nga sabaw sa manok nga gisulayan sa white blood cell sa laboratoryo."], ["The soup slowed the movement of the cells.", "Pinabagal ng sabaw ang galaw ng mga selula.", "Gipahinay sa sabaw ang lihok sa mga selula."], ["It was not tested in people.", "Hindi ito sinubok sa tao.", "Wala kini sulayi sa tawo."]]],
    safety: ["Instant noodles and bouillon cubes are very salty. Go easy on them with high blood pressure or kidney disease.", "Napakaalat ng instant noodles at broth cubes. Hinay-hinay kung may altapresyon o sakit sa kidney.", "Parat kaayo ang instant noodles ug broth cubes. Hinay-hinay kon may alta-presyon o sakit sa kidney."],
  },
  {
    id: "tuob", group: "body", topics: ["cough"], tier: "review",
    name: ["Tuob or suob (steam)", "Suob (steam)", "Tuob (steam)"], also: ["For a stuffy nose, and after childbirth", "Para sa baradong ilong, at pagkapanganak", "Para sa barado nga ilong, ug human manganak"],
    use: ["In Cebu, tuob means breathing steam under a towel or blanket. Suob, in the account we read, is something else: a ritual two to three weeks after birth, with an herbal bath and then incense smoke.", "Sa Cebu, tuob ang paglanghap ng singaw sa ilalim ng tuwalya o kumot. Iba ang suob sa salaysay na nabasa namin: ritwal dalawa hanggang tatlong linggo pagkapanganak, may paligong halaman at saka usok ng insenso.", "Sa Sugbo, ang tuob mao ang paglanghap og alisngaw ilawom sa tualya o habol. Lahi ang suob sa asoy nga among nabasa: ritwal duha ngadto sa tulo ka semana human manganak, may kaligo sa tanom ug dayon aso sa insenso."],
    how: [
      [["A stuffy nose, the safer way", "Baradong ilong, sa mas ligtas na paraan", "Barado nga ilong, sa mas luwas nga paagi"], "breathe", "home", [
        ["Run a hot shower or put hot water in a bucket in a closed bathroom.", "Magbukas ng mainit na shower o maglagay ng mainit na tubig sa timba sa saradong banyo.", "Pag-abli og init nga shower o pagbutang og init nga tubig sa balde sa sirado nga banyo."],
        ["Sit well away from the water and breathe the moist air for about 10 minutes.", "Umupo nang malayo sa tubig at langhapin ang mamasa-masang hangin nang mga 10 minuto.", "Lingkod og layo sa tubig ug langhapa ang basa-basa nga hangin og mga 10 minutos."],
        ["Stop if you feel dizzy or short of breath.", "Itigil kung nahihilo o hinihingal.", "Hunonga kon malipong o hangoson."]]],
      [["How tuob is traditionally done", "Paano ginagawa ang tuob sa nakaugalian", "Giunsa paghimo ang tuob sa naandan"], "breathe", "home", [
        ["Water is boiled, often with herbs, ginger or citrus, and poured into a basin.", "Pinakukuluan ang tubig, madalas may halaman, luya o kalamansi, at ibinubuhos sa palanggana.", "Pabukalan ang tubig, kasagaran may tanom, luya o kalamansi, ug ibubo sa palanggana."],
        ["The person leans over it under a towel and breathes the steam.", "Yumuyuko ang tao rito sa ilalim ng tuwalya at nilalanghap ang singaw.", "Moduko ang tawo niini ilawom sa tualya ug langhapon ang alisngaw."],
        ["This is how people get scalded, as the burns study below shows. We do not suggest it, above all for children.", "Dito napapaso ang mga tao, gaya ng ipinapakita ng pag-aaral sa paso sa ibaba. Hindi namin ito iminumungkahi, lalo na sa bata.", "Dinhi mapaso ang mga tawo, sama sa gipakita sa pagtuon sa paso sa ubos. Wala namo kini isugyot, labi na sa bata."]]],
      [["Suob after childbirth", "Suob pagkapanganak", "Suob human manganak"], "wash", "suob", [
        ["On about the 18th day, the hilot collects nine or ten herbs, such as sambong, galamay-amo and guava, and boils them in a large pan.", "Sa mga ika-18 araw, nangunguha ang hilot ng siyam o sampung halaman, gaya ng sambong, galamay-amo at bayabas, at pinakukuluan sa malaking kawa.", "Sa mga ika-18 nga adlaw, manguha ang hilot og siyam o napulo ka tanom, sama sa sambong, galamay-amo ug bayabas, ug pabukalan sa dakong kawa."],
        ["The next sunny morning, the hilot bathes the mother with the cooled water.", "Sa susunod na maaraw na umaga, pinaliliguan ng hilot ang ina gamit ang pinalamig na tubig.", "Sa sunod nga init nga buntag, kaligoon sa hilot ang inahan gamit ang pinabugnawan nga tubig."],
        ["In the afternoon, incense and tawas are put on embers. The mother, wrapped in a blanket, stands over the smoke for 5 to 10 minutes.", "Sa hapon, naglalagay ng insenso at tawas sa baga. Nakabalot sa kumot ang ina at tumatayo sa ibabaw ng usok nang 5 hanggang 10 minuto.", "Sa hapon, butangan og insenso ug tawas ang baga. Giputos og habol ang inahan ug motindog ibabaw sa aso sulod sa 5 ngadto sa 10 minutos."],
        ["Embers can burn healing skin and set cloth on fire, and smoke is bad for a newborn. Ask your midwife before any of this.", "Maaaring mapaso ng baga ang naghihilom na balat at masunog ang tela, at masama sa bagong silang ang usok. Magtanong muna sa komadrona.", "Ang baga makapaso sa nag-ayo nga panit ug makasunog sa panapton, ug daotan sa bag-ong natawo ang aso. Pangutana una sa komadrona."]]]],
    studies: [
      ["review", 2017, "Singh et al., Cochrane Database of Systematic Reviews", "10.1002/14651858.CD001728.pub6", ["Trials of warm, moist air for the common cold.", "Mga trial ng mainit at mamasa-masang hangin sa sipon.", "Mga trial sa init ug basa-basa nga hangin sa sip-on."], ["The evidence did not show a benefit or a harm.", "Walang ipinakitang pakinabang o pinsala ang ebidensiya.", "Walay gipakitang kaayohan o kadaot ang ebidensiya."], ["It tested a machine, not a basin of boiling water.", "Makina ang sinubok, hindi palanggana ng kumukulong tubig.", "Makina ang gisulayan, dili palanggana sa nagbukal nga tubig."]],
      ["report", 2021, "Scarborough et al., Burns", "10.1016/j.burns.2020.08.010", ["Patients admitted to a UK burns centre after steam inhalation.", "Mga pasyenteng na-admit sa burn center sa UK dahil sa steam inhalation.", "Mga pasyente nga na-admit sa burn center sa UK tungod sa steam inhalation."], ["19 people were treated at that one centre in 2 years, from babies to age 91, and 6 needed surgery. Across the UK, 201 cases were recorded.", "19 na tao ang ginamot sa isang center na iyon sa loob ng 2 taon, mula sanggol hanggang 91 anyos, at 6 ang inoperahan. Sa buong UK, 201 kaso ang naitala.", "19 ka tawo ang gitambalan nianang usa ka center sulod sa 2 ka tuig, gikan sa masuso hangtod 91 anyos, ug 6 ang gioperahan. Sa tibuok UK, 201 ka kaso ang natala."], ["It counts only people admitted to hospital.", "Na-admit lang sa ospital ang binilang.", "Ang na-admit ra sa ospital ang giihap."]]],
    safety: ["Steam does not kill the virus that causes COVID-19. Keep children away from hot water. After childbirth, ask your midwife or doctor before any steaming.", "Hindi pinapatay ng singaw ang virus ng COVID-19. Ilayo ang mga bata sa mainit na tubig. Pagkapanganak, magtanong muna sa komadrona o doktor bago magpasingaw.", "Dili mapatay sa alisngaw ang virus sa COVID-19. Ipalayo ang mga bata sa init nga tubig. Human manganak, pangutana una sa komadrona o doktor sa dili pa magpaalisngaw."],
  },
  {
    id: "punas", group: "body", topics: ["fever"], tier: "review",
    name: ["Punas (lukewarm sponge bath)", "Punas (maligamgam na pamunas)", "Trapo (dagaang nga pangtrapo)"], also: ["For fever", "Para sa lagnat", "Para sa hilanat"],
    use: ["A feverish person is wiped with a damp cloth so that heat leaves with the drying water. Leaves such as lagundi or sambong are often boiled in the water first.", "Pinupunasan ng basang tela ang may lagnat para sumama ang init sa natutuyong tubig. Madalas pakuluan muna sa tubig ang lagundi o sambong.", "Trapohan og basa nga panapton ang gihilantan aron mouban ang init sa mauga nga tubig. Kasagaran pabukalan una sa tubig ang lagundi o sambong."],
    how: [[["Comfort during a fever", "Ginhawa habang may lagnat", "Kahupayan samtang gihilantan"], "wash", "home", [
      ["Use lukewarm water. Never use cold water, ice or alcohol.", "Gumamit ng maligamgam na tubig. Huwag malamig na tubig, yelo o alkohol.", "Gamit og dagaang nga tubig. Ayaw ang bugnaw nga tubig, yelo o alkohol."],
      ["Wring out a cloth and wipe the face, neck, armpits, arms and legs.", "Pigain ang tela at punasan ang mukha, leeg, kilikili, braso at binti.", "Puga ang panapton ug trapohi ang nawong, liog, ilok, bukton ug batiis."],
      ["Stop if the person shivers. Dress them lightly and offer drinks.", "Itigil kung nanginginig. Bihisan nang magaan at painumin.", "Hunonga kon mangurog. Bistihi og gaan ug paimna."]]]],
    studies: [["review", 2003, "Meremikwu and Oyo-Ita, Cochrane Database of Systematic Reviews", "10.1002/14651858.CD004264", ["Trials in children with fever, 467 in all.", "Mga trial sa batang may lagnat, 467 lahat.", "Mga trial sa bata nga gihilantan, 467 tanan."], ["A few small studies found that sponging helped bring the fever down.", "Sa ilang maliliit na pag-aaral, nakatulong ang punas na bumaba ang lagnat.", "Sa pipila ka gagmayng pagtuon, nakatabang ang trapo nga moubos ang hilanat."], ["Shivering was more common. Today the UK health service advises against sponging a child, because fever is a normal response.", "Mas madalas ang panginginig. Ngayon, hindi ipinapayo ng UK health service ang pagpunas sa bata dahil normal na tugon ang lagnat.", "Mas kanunay ang pagkurog. Karon, dili itambag sa UK health service ang pagtrapo sa bata kay normal nga tubag ang hilanat."]]],
    safety: ["Take a baby under 3 months with fever to a doctor at once. Anyone needs care for a stiff neck, a rash that does not fade, confusion, a seizure, or fever over 2 days where dengue is possible.", "Dalhin agad sa doktor ang sanggol na wala pang 3 buwan na may lagnat. Kailangan ng doktor kung matigas ang leeg, may pantal na hindi nawawala, nalilito, nangisay, o lampas 2 araw ang lagnat at posible ang dengue.", "Dad-a dayon sa doktor ang masuso nga ubos sa 3 ka bulan nga gihilantan. Kinahanglan og doktor kon gahi ang liog, may pantal nga dili mawala, naglibog, gikombulsiyon, o lapas sa 2 ka adlaw ang hilanat ug posible ang dengue."],
    safetyId: "https://www.nhs.uk/symptoms/fever-in-children/",
  },
  {
    id: "sitz", group: "body", topics: ["pain", "stomach"], tier: "trial",
    name: ["Warm sitz bath", "Maligamgam na paupo sa palanggana", "Dagaang nga lingkod sa palanggana"], also: ["For piles, anal tears and soreness after birth", "Para sa almuranas, punit sa puwit at sakit pagkapanganak", "Para sa almoranas, gisi sa lubot ug sakit human manganak"],
    use: ["Sitting in a shallow basin of warm water relaxes the muscles around the bottom. Many people add a handful of salt or guava leaf water.", "Pinapaluwag ng pag-upo sa mababaw na maligamgam na tubig ang kalamnan sa puwit. Marami ang naglalagay ng asin o tubig ng dahon ng bayabas.", "Ang paglingkod sa mabaw nga dagaang nga tubig mopahumok sa kaunoran sa lubot. Daghan ang magbutang og asin o tubig sa dahon sa bayabas."],
    how: [[["Piles and small tears", "Almuranas at maliit na punit", "Almoranas ug gamay nga gisi"], "wash", "fissure", [
      ["Clean a wide basin with soap and rinse it.", "Linisin ng sabon ang malapad na palanggana at banlawan.", "Hugasi og sabon ang lapad nga palanggana ug banlawi."],
      ["Fill it a few inches deep with warm water. Test it with your elbow first.", "Lagyan ng ilang pulgadang maligamgam na tubig. Subukan muna sa siko.", "Butangi og pipila ka pulgada nga dagaang nga tubig. Sulayi una sa siko."],
      ["Sit in it for about 10 minutes, best after passing stool. That is the time used in the study below.", "Umupo nang mga 10 minuto, lalo na pagkatapos dumumi. Ito ang tagal sa pag-aaral sa ibaba.", "Lingkod og mga 10 minutos, labi na human malibang. Mao kini ang gidugayon sa pagtuon sa ubos."],
      ["Pat dry. Do not rub. Hold on to something when standing up.", "Dampian para matuyo. Huwag kuskusin. Humawak kapag tatayo.", "Dampi-a aron mauga. Ayaw kuskosa. Kupot kon motindog."]]]],
    studies: [["trial", 2006, "Gupta, ANZ Journal of Surgery", "10.1111/j.1445-2197.2006.03838.x", ["52 people with a new anal tear, with or without sitz baths.", "52 taong may bagong punit sa puwit, mayroon o walang paupo sa tubig.", "52 ka tawo nga may bag-ong gisi sa lubot, naay o walay lingkod sa tubig."], ["Those who took the baths were more satisfied.", "Mas nasiyahan ang mga nagpaupo sa tubig.", "Mas natagbaw ang mga milingkod sa tubig."], ["Healing and pain were not clearly better, and two people got a rash.", "Hindi malinaw na mas mabuti ang paghilom at sakit, at dalawa ang nagkapantal.", "Dili klaro nga mas maayo ang pag-ayo ug sakit, ug duha ang nagkapantal."]]],
    safety: ["Bleeding from the bottom should be checked, even when you think it is piles. After childbirth, start only when your midwife says so.", "Dapat ipasuri ang pagdurugo sa puwit, kahit akala mo ay almuranas. Pagkapanganak, magsimula lang kapag sinabi ng komadrona.", "Angay ipasusi ang pagdugo sa lubot, bisan sa imong hunahuna almoranas. Human manganak, sugod ra kon moingon ang komadrona."],
  },
  {
    id: "compress", group: "body", topics: ["pain", "skin"], tier: "none",
    name: ["Warm and cold compress", "Mainit at malamig na dampi", "Init ug bugnaw nga dampi"], also: ["Styes, cramps, stiff muscles, fresh sprains", "Kuliti, pulikat, paninigas ng kalamnan, bagong pilay", "Bugat-bugat sa mata (kuliti), bikog, gahi nga kaunoran, bag-ong piang"],
    use: ["Warmth loosens stiff muscles and helps a stye drain. Cold numbs and limits swelling in the first day or two after a sprain.", "Pinapaluwag ng init ang matigas na kalamnan at tinutulungang lumabas ang nana ng kuliti. Pinamamanhid at binabawasan ng lamig ang maga sa unang isa o dalawang araw ng pilay.", "Ang init mopahumok sa gahi nga kaunoran ug motabang nga mogawas ang nana sa kuliti. Ang bugnaw mopabinhod ug mokunhod sa hubag sa unang usa o duha ka adlaw sa piang."],
    how: [
      [["Stye (kuliti)", "Kuliti", "Kuliti"], "skin", "stye", [
        ["Wash your hands. Soak a clean face towel in warm water and wring it out.", "Maghugas ng kamay. Ibabad ang malinis na bimpo sa maligamgam na tubig at pigain.", "Paghugas sa kamot. Ihumol ang limpyo nga bimpo sa dagaang nga tubig ug puga."],
        ["Hold it on the closed eye for 5 to 10 minutes.", "Idampi sa nakapikit na mata nang 5 hanggang 10 minuto.", "Idampi sa gipiyong nga mata sulod sa 5 ngadto sa 10 minutos."],
        ["Do this 2 to 4 times a day. Never squeeze the stye.", "Gawin 2 hanggang 4 na beses sa isang araw. Huwag pisain ang kuliti.", "Buhata 2 ngadto sa 4 ka beses sa usa ka adlaw. Ayaw pislita ang kuliti."]]],
      [["Fresh sprain", "Bagong pilay", "Bag-ong piang"], "skin", "home", [
        ["Wrap ice in a towel. Never put ice straight on skin.", "Balutin ng tuwalya ang yelo. Huwag ilagay nang direkta sa balat.", "Putosa og tualya ang yelo. Ayaw ibutang direkta sa panit."],
        ["Hold it on for up to 20 minutes, a few times a day. Rest and raise the limb.", "Idampi nang hanggang 20 minuto, ilang beses sa isang araw. Ipahinga at itaas ang bahagi.", "Idampi hangtod 20 minutos, pipila ka beses sa usa ka adlaw. Ipahulay ug ipataas ang bahin."]]]],
    studies: [["review", 2017, "Lindsley et al., Cochrane Database of Systematic Reviews", "10.1002/14651858.CD007742.pub4", ["A search for trials of compresses and other care for one type of stye.", "Paghahanap ng mga trial ng dampi at ibang alaga sa isang uri ng kuliti.", "Pagpangita og mga trial sa dampi ug ubang pag-atiman sa usa ka klase sa kuliti."], ["No trial was found, for or against.", "Walang nakitang trial, pabor man o hindi.", "Walay nakit-ang trial, pabor man o dili."], ["The advice comes from experience, not from studies.", "Galing sa karanasan ang payo, hindi sa pag-aaral.", "Gikan sa kasinatian ang tambag, dili sa pagtuon."]]],
    safety: ["Do not use heat on numb skin, on a fresh injury, or on a belly with severe pain. A swollen, painful eye or changed vision needs a doctor.", "Huwag gumamit ng init sa manhid na balat, bagong pinsala, o tiyang matindi ang sakit. Kailangan ng doktor ang maga at masakit na mata o nagbagong paningin.", "Ayaw gamit og init sa binhod nga panit, bag-ong angol, o tiyan nga grabe ang sakit. Kinahanglan og doktor ang hubag ug sakit nga mata o nausab nga panan-aw."],
  },
  {
    id: "vco", group: "body", topics: ["skin", "pain"], tier: "trial",
    name: ["Coconut oil", "Langis ng niyog", "Lana sa lubi"], also: ["For dry skin and hilot massage", "Para sa tuyong balat at hilot", "Para sa uga nga panit ug hilot"],
    use: ["Coconut oil is rubbed on dry, itchy skin and is the usual oil for hilot. It is also warmed with pounded ginger or leaves for sore muscles.", "Ipinapahid ang langis ng niyog sa tuyo at makating balat at ito ang karaniwang langis sa hilot. Iniinit din ito kasama ng dinikdik na luya o dahon para sa masakit na kalamnan.", "Ipahid ang lana sa lubi sa uga ug katol nga panit ug kini ang naandang lana sa hilot. Initon pod kini uban sa dinukdok nga luya o dahon para sa sakit nga kaunoran."],
    how: [
      [["Dry, itchy skin", "Tuyo at makating balat", "Uga ug katol nga panit"], "skin", "launion", [
        ["Bathe with lukewarm water and pat the skin until just damp.", "Maligo sa maligamgam na tubig at dampian ang balat hanggang mamasa-masa.", "Kaligo sa dagaang nga tubig ug dampi-a ang panit hangtod basa-basa."],
        ["Smooth on a thin layer of plain coconut oil.", "Magpahid nang manipis ng purong langis ng niyog.", "Pagpahid og nipis nga purong lana sa lubi."], PATCH]],
      [["Hilot for sore muscles", "Hilot sa masakit na kalamnan", "Hilot sa sakit nga kaunoran"], "skin", "hilot", [
        ["Warm a little oil between the palms.", "Painitin ang kaunting langis sa mga palad.", "Inita ang gamayng lana sa mga palad."],
        ["Stroke the muscle gently toward the heart. It should never be very painful.", "Hagurin nang marahan ang kalamnan papunta sa puso. Hindi dapat masyadong masakit.", "Haploha og hinay ang kaunoran paingon sa kasingkasing. Dili angay sakit kaayo."],
        ["Do not massage a possible fracture, a swollen calf that may hold a blood clot, or a pregnant belly.", "Huwag hilutin ang posibleng bali, namamagang binti na maaaring may namuong dugo, o tiyan ng buntis.", "Ayaw hilota ang posibleng bali, hubag nga batiis nga basin may namugnaw nga dugo, o tiyan sa mabdos."]]]],
    studies: [
      ["trial", 2014, "Evangelista et al., International Journal of Dermatology", "10.1111/ijd.12339", ["Children with mild to moderate eczema in the Philippines, virgin coconut oil or mineral oil for 8 weeks.", "Mga batang may bahagya hanggang katamtamang eczema sa Pilipinas, virgin coconut oil o mineral oil nang 8 linggo.", "Mga bata nga may gamay ngadto sa kasarangan nga eczema sa Pilipinas, virgin coconut oil o mineral oil sulod sa 8 ka semana."], ["Skin improved more with coconut oil.", "Mas gumanda ang balat sa langis ng niyog.", "Mas miayo ang panit sa lana sa lubi."], ["It was one trial, and it did not test infected skin.", "Isang trial lang ito, at hindi sinubok ang balat na may impeksiyon.", "Usa ra kini ka trial, ug wala sulayi ang panit nga may impeksiyon."]],
      ["trial", 2004, "Agero and Verallo-Rowell, Dermatitis", "10.2310/6620.2004.04006", ["People with dry skin using coconut oil or mineral oil.", "Mga taong tuyo ang balat na gumamit ng langis ng niyog o mineral oil.", "Mga tawo nga uga ang panit nga migamit og lana sa lubi o mineral oil."], ["Both moistened the skin about equally well.", "Halos pareho ang pagpapalambot ng dalawa sa balat.", "Halos parehas ang pagpahumok sa duha sa panit."], ["A small study of mild dryness only.", "Maliit na pag-aaral at bahagyang pagkatuyo lang.", "Gamay nga pagtuon ug gamay nga kauga ra."]]],
    safety: ["It can block pores and cause pimples. Do not put it on fresh burns, on open wounds, or in the nose of a baby.", "Maaari itong bumara sa pores at magdulot ng tagihawat. Huwag ilagay sa bagong paso, bukas na sugat, o ilong ng sanggol.", "Mahimong mobara kini sa pores ug hinungdan sa bugas. Ayaw ibutang sa bag-ong paso, abli nga samad, o ilong sa masuso."],
  },
  {
    id: "ikmo", group: "body", topics: ["cough", "stomach"], tier: "none",
    name: ["Ikmo leaf and warm oil", "Dahon ng ikmo at mainit na langis", "Dahon sa buyo ug init nga lana"], also: ["Betel leaf, buyo, for cough and gas", "Buyo, para sa ubo at kabag", "Ikmo, para sa ubo ug kabuhi"],
    use: ["A heart-shaped betel leaf is brushed with coconut oil, warmed and laid on the chest or back for cough, or on the belly for gas.", "Pinapahiran ng langis ng niyog ang hugis-pusong dahon ng ikmo, iniinit at ipinapatong sa dibdib o likod para sa ubo, o sa tiyan para sa kabag.", "Pahiran og lana sa lubi ang korteng kasingkasing nga dahon sa buyo, initon ug ibutang sa dughan o likod para sa ubo, o sa tiyan para sa kabuhi."],
    how: [[["Cough, or a gassy belly", "Ubo, o kabag", "Ubo, o kabuhi"], "skin", "launion", [
      ["Wash and dry a fresh leaf and rub it with coconut oil.", "Hugasan at patuyuin ang sariwang dahon at pahiran ng langis ng niyog.", "Hugasi ug paugaa ang presko nga dahon ug pahiri og lana sa lubi."],
      ["Pass it over a flame for 3 to 5 seconds.", "Idarang sa apoy nang 3 hanggang 5 segundo.", "Ilanay sa kalayo sulod sa 3 ngadto sa 5 segundos."],
      ["Test it on your own wrist. It must be warm, not hot, because a baby’s skin burns easily.", "Subukan muna sa sarili mong pulso. Dapat maligamgam, hindi mainit, dahil madaling mapaso ang balat ng sanggol.", "Sulayi una sa imong pulso. Dagaang ra, dili init, kay dali mapaso ang panit sa masuso."],
      ["Lay it on the chest, back or belly for a few minutes.", "Ipatong sa dibdib, likod o tiyan nang ilang minuto.", "Ibutang sa dughan, likod o tiyan og pipila ka minutos."]]]],
    studies: [],
    safety: ["Do not chew it with betel nut and lime. That mix causes mouth cancer. Fast or difficult breathing in a child needs a hospital, not a leaf.", "Huwag nguyain kasama ng bunga at apog. Nagdudulot ng kanser sa bibig ang halong iyon. Ospital, hindi dahon, ang kailangan ng batang mabilis o hirap huminga.", "Ayaw usapa uban sa bunga ug apog. Hinungdan sa kanser sa baba kanang sagol. Ospital, dili dahon, ang kinahanglan sa bata nga paspas o lisod moginhawa."],
    safetyId: "https://www.who.int/news-room/fact-sheets/detail/oral-health",
  },
];
if (typeof module !== "undefined") module.exports = { refs, routes, remedies, groups, prep, COOL, WASHLEAF, HALF, PATCH };
