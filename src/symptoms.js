const symptoms = [
  { name: ["Cough","Ubo","Ubo"],
    warning: ["Coughing up blood or chest pain","Dugo sa plema o sakit sa dibdib","Dugo sa plema o sakit sa dughan"],
    care: ["Rest and avoid smoke.","Magpahinga at umiwas sa usok.","Pahulay ug likayi ang aso."],
    source: "symptoms/cough", references: {"lagundi":"B","oregano":"C"} },
  { name: ["Sore throat","Masakit na lalamunan","Sakit sa tutunlan"],
    warning: ["Cannot swallow saliva","Hindi malunok ang laway","Dili katulon sa laway"],
    care: ["Sip water if able.","Uminom nang paunti-unti kung kaya.","Hinayhinay og inom kon kaya."],
    source: "symptoms/sore-throat", references: {} },
  { name: ["Common cold / congestion","Sipon / baradong ilong","Sip-on / baradong ilong"],
    warning: ["Chest pain or worsening illness","Sakit sa dibdib o lumalala","Sakit sa dughan o nagkagrabe"],
    care: ["Rest and drink fluids.","Magpahinga at uminom ng tubig.","Pahulay ug inom og tubig."],
    source: "conditions/common-cold", references: {"oregano":"C","basil":"C"} },
  { name: ["Asthma / wheezing","Hika / humuhuning paghinga","Hubak / naghuni ang ginhawa"],
    warning: ["Reliever fails or cannot speak normally","Hindi tumalab ang inhaler o hirap magsalita","Walay epekto ang inhaler o lisod mosulti"],
    care: ["Follow your prescribed asthma plan. Keep using prescribed inhalers.","Sundin ang plano sa hika at reseta sa inhaler.","Sunda ang plano sa hubak ug reseta sa inhaler."],
    source: "conditions/asthma", references: {} },
  { name: ["Diarrhea","Pagtatae","Kalibanga"],
    warning: ["Blood in stool or cannot drink","Dugo sa dumi o hindi makainom","Dugo sa tae o dili makainom"],
    care: ["Use oral rehydration solution (ORS). Continue breastfeeding.","Gumamit ng ORS. Ipagpatuloy ang pagpapasuso.","Gamita ang ORS. Padayon sa pagpasuso."],
    source: "symptoms/diarrhoea-and-vomiting", references: {"bayabas":"C"} },
  { name: ["Abdominal cramps","Pananakit ng tiyan","Sakit sa tiyan"],
    warning: ["Sudden severe pain or bloody vomit","Biglang matinding sakit o pagsusuka ng dugo","Kalit nga grabeng sakit o pagsuka og dugo"],
    care: ["Note where it hurts and when it started.","Itala kung saan masakit at kailan nagsimula.","Isulat asa sakit ug kanus-a nagsugod."],
    source: "symptoms/stomach-ache", references: {"tsaang":"B"} },
  { name: ["Nausea / vomiting","Pagduduwal / pagsusuka","Kasukaon / pagsuka"],
    warning: ["Cannot keep fluids down or vomits blood","Isinusuka pati tubig o may dugo ang suka","Isuka bisan tubig o naay dugo ang suka"],
    care: ["Try small, frequent sips if able.","Uminom nang madalas at paunti-unti kung kaya.","Inom kanunay og ginagmay kon kaya."],
    source: "symptoms/feeling-sick-nausea", references: {"luya":"A"} },
  { name: ["Constipation","Hirap dumumi","Lisod paglibang"],
    warning: ["Blood in stool or severe pain","Dugo sa dumi o matinding sakit","Dugo sa tae o grabeng sakit"],
    care: ["Add fibre gradually and keep moving.","Unti-unting dagdagan ang hibla sa pagkain at maglakad.","Hinayhinay og dugang sa fiber ug paglakaw."],
    source: "conditions/constipation", references: {} },
  { name: ["Bloating / indigestion","Kabag / impatso","Kabuhi / hangin sa tiyan"],
    warning: ["Sudden severe pain or vomiting blood","Biglang matinding sakit o pagsusuka ng dugo","Kalit nga grabeng sakit o pagsuka og dugo"],
    care: ["Try smaller meals and eat slowly.","Kumain nang kaunti at dahan-dahan.","Kaon og ginagmay ug hinayhinay."],
    source: "symptoms/bloating", references: {} },
  { name: ["Heartburn / reflux","Pangangasim ng sikmura","Aslom nga mosaka sa tutunlan"],
    warning: ["Chest pain or trouble swallowing","Sakit sa dibdib o hirap lumunok","Sakit sa dughan o lisod motulon"],
    care: ["Avoid eating just before bed.","Iwasang kumain bago matulog.","Likayi ang pagkaon sa dili pa matulog."],
    source: "conditions/heartburn-and-acid-reflux", references: {} },
  { name: ["Headache","Sakit ng ulo","Sakit sa ulo"],
    warning: ["Sudden extreme pain or weakness on one side","Biglang matinding sakit o panghihina ng isang panig","Kalit nga grabeng sakit o kaluya sa usa ka bahin"],
    care: ["Rest and avoid skipping meals.","Magpahinga at huwag magpalipas ng gutom.","Pahulay ug ayaw paglaktaw og kaon."],
    source: "symptoms/headaches", references: {"yerba":"B"} },
  { name: ["Menstrual cramps","Pananakit tuwing regla","Sakit panahon sa regla"],
    warning: ["Severe or unusually bad pain","Matindi o kakaibang sakit","Grabe o lahi nga sakit"],
    care: ["Try gentle movement or a warm bath.","Subukan ang banayad na ehersisyo o maligamgam na paligo.","Sulayi ang hinay nga ehersisyo o kaligo sa dagaang tubig."],
    source: "symptoms/period-pain", references: {"luya":"A"} },
  { name: ["Muscle aches","Sakit ng kalamnan","Sakit sa kaunoran"],
    warning: ["Chest pain or severe breathlessness","Sakit sa dibdib o hirap huminga","Sakit sa dughan o lisod pagginhawa"],
    care: ["Rest if ill. Note any fever or injury.","Magpahinga kung may sakit. Itala ang lagnat o pinsala.","Pahulay kon masakiton. Isulat kon naay hilanat o kadaot."],
    source: "conditions/flu", references: {} },
  { name: ["Back pain","Sakit ng likod","Sakit sa likod"],
    warning: ["New bladder problems or numb groin","Bagong problema sa pag-ihi o manhid na singit","Bag-ong problema sa pag-ihi o manhid nga singit"],
    care: ["Keep moving as tolerated.","Kumilos ayon sa kaya.","Lihok kutob sa kaya."],
    source: "conditions/back-pain", references: {} },
  { name: ["Fever in adults","Lagnat sa matanda","Hilanat sa hamtong"],
    warning: ["Worsening or persistent fever","Lumalala o tuloy-tuloy ang lagnat","Nagkagrabe o padayon ang hilanat"],
    care: ["Rest and drink fluids. Seek care today for possible dengue.","Magpahinga at uminom. Magpatingin ngayon kung posibleng dengue.","Pahulay ug inom. Magpakonsulta karon kon posibleng dengue."],
    source: "symptoms/fever-in-adults", references: {} },
  { name: ["Toothache / swollen gums","Sakit ng ngipin / namamagang gilagid","Sakit sa ngipon / hubag nga lagos"],
    warning: ["Neck swelling or trouble swallowing","Namamagang leeg o hirap lumunok","Hubag nga liog o lisod motulon"],
    care: ["See a dentist. Choose soft food while waiting.","Magpatingin sa dentista. Malambot muna ang kainin.","Adto sa dentista. Humok lang sa ang kan-on."],
    source: "symptoms/toothache", references: {"yerba":"B","bayabas":"B"} },
  { name: ["Fungal skin infection / ringworm","Buni / alipunga","Buni / alipunga"],
    warning: ["Spreading infection or weakened immunity","Kumakalat o mahina ang resistensiya","Nagkatag o huyang ang resistensya"],
    care: ["Ask a pharmacist about antifungals. Do not share towels.","Itanong sa parmasyutiko ang gamot sa fungus. Huwag maghiraman ng tuwalya.","Pangutan-a ang parmasyutiko bahin sa antifungal. Ayaw pagpaambit og tualya."],
    source: "conditions/ringworm", references: {"akapulko":"B"} },
  { name: ["Minor cuts","Maliit na sugat","Gamay nga samad"],
    warning: ["Deep cut or bleeding that will not stop","Malalim o ayaw tumigil ang dugo","Lawom o dili mohunong ang dugo"],
    care: ["Rinse small cuts with clean water and cover with a sterile dressing.","Banlawan ng malinis na tubig at takpan ng isterilisadong gasa.","Hugasi sa limpyo nga tubig ug taboni og sterile nga gasa."],
    source: "conditions/cuts-and-grazes", references: {"bayabas":"C"} },
  { name: ["Itchy skin / rash","Pangangati / pantal","Katol / pantal"],
    warning: ["Severe or widespread itching","Matindi o malawak ang kati","Grabe o lapad ang katol"],
    care: ["Use a cool damp cloth. Avoid scratching.","Gumamit ng malamig na basang tela. Huwag kamutin.","Gamita ang bugnaw nga basang panapton. Ayaw kawta."],
    source: "symptoms/itchy-skin", references: {"bayabas":"C"} },
  { name: ["Insect bites / stings","Kagat o turok ng insekto","Paak o tusok sa insekto"],
    warning: ["Swollen lips or tongue","Namamaga ang labi o dila","Hubag nga ngabil o dila"],
    care: ["Wash the area with soap and water.","Hugasan ng sabon at tubig.","Hugasi og sabon ug tubig."],
    source: "conditions/insect-bites-and-stings", references: {} },
  { name: ["Minor burns","Maliit na paso","Gamay nga paso"],
    warning: ["Large, deep, chemical or electrical burn","Malaki, malalim, kemikal o kuryente ang sanhi","Dako, lawom, kemikal o kuryente ang hinungdan"],
    care: ["Cool heat burns under cool running water for 20 minutes. No ice or oil.","Padaluyan ng malamig na tubig ang paso sa init nang 20 minuto. Walang yelo o langis.","Paagasi og bugnaw nga tubig ang paso sa init sulod sa 20 minutos. Walay yelo o lana."],
    source: "conditions/burns-and-scalds", references: {} },
  { name: ["High cholesterol","Mataas na kolesterol","Taas nga kolesterol"],
    warning: ["Chest pain or sudden weakness","Sakit sa dibdib o biglang panghihina","Sakit sa dughan o kalit nga kaluya"],
    care: ["Ask about blood tests. Garlic supplements can increase bleeding risk.","Itanong ang pagsusuri ng dugo. Maaaring lumakas ang pagdurugo sa suplementong bawang.","Pangutana bahin sa blood test. Mahimong mosamot ang pagdugo sa suplemento nga ahos."],
    source: "conditions/high-cholesterol", references: {"bawang":"A"} },
  { name: ["Diabetes / high blood sugar","Diabetes / mataas na asukal","Diabetes / taas nga asukal"],
    warning: ["Vomiting with high sugar or confusion","Pagsusuka na may mataas na asukal o pagkalito","Pagsuka nga taas ang asukal o kalibog"],
    care: ["Follow your diabetes plan. Never replace insulin with herbs.","Sundin ang plano sa diabetes. Huwag ipalit ang halaman sa insulin.","Sunda ang plano sa diabetes. Ayaw ilisi ang insulin og tanom."],
    source: "conditions/type-2-diabetes", references: {"ampalaya":"C"} },
  { name: ["High blood pressure","Altapresyon","Taas nga presyon"],
    warning: ["Chest pain or sudden weakness","Sakit sa dibdib o biglang panghihina","Sakit sa dughan o kalit nga kaluya"],
    care: ["Bring recent readings. Garlic supplements can increase bleeding risk.","Dalhin ang mga sukat. Maaaring lumakas ang pagdurugo sa suplementong bawang.","Dad-a ang mga sukod. Mahimong mosamot ang pagdugo sa suplemento nga ahos."],
    source: "conditions/high-blood-pressure", references: {"bawang":"A"} },
  { name: ["Kidney stones","Bato sa bato","Bato sa kidney"],
    warning: ["Severe pain, fever or blood in urine","Matinding sakit, lagnat o dugo sa ihi","Grabeng sakit, hilanat o dugo sa ihi"],
    care: ["Get assessed for stones and possible blockage.","Magpasuri para sa bato at posibleng bara.","Magpasusi sa bato ug posibleng pagbabag."],
    source: "conditions/kidney-stones", references: {"sambong":"B"} },
  { name: ["Gout / high uric acid","Gota / mataas na uric acid","Gout / taas nga uric acid"],
    warning: ["Hot swollen joint with fever","Mainit at namamagang kasukasuan na may lagnat","Init ug hubag nga lutahan nga naay hilanat"],
    care: ["Rest the joint and get the cause checked.","Ipahinga ang kasukasuan at ipasuri ang sanhi.","Ipahulay ang lutahan ug ipasusi ang hinungdan."],
    source: "conditions/gout", references: {"ulasimang":"B"} },
  { name: ["Joint pain / osteoarthritis","Sakit ng kasukasuan","Sakit sa lutahan"],
    warning: ["Hot swollen joint or cannot bear weight","Mainit at namamaga o hindi makatapak","Init ug hubag o dili makatamak"],
    care: ["Avoid heavy loads. Ask about suitable exercises.","Iwasang magbuhat ng mabigat. Itanong ang angkop na ehersisyo.","Likayi ang bug-at nga alsahon. Pangutana sa angay nga ehersisyo."],
    source: "symptoms/joint-pain", references: {"luya":"A"} },
  { name: ["Intestinal worms","Bulate sa bituka","Bulate sa tinai"],
    warning: ["Severe abdominal pain or vomiting blood","Matinding sakit ng tiyan o pagsusuka ng dugo","Grabeng sakit sa tiyan o pagsuka og dugo"],
    care: ["Ask about deworming medicine. Do not take seeds at home.","Itanong ang gamot sa bulate. Huwag uminom ng mga buto.","Pangutana sa tambal sa bulate. Ayaw pagtumar og liso."],
    source: "conditions/worms-in-humans", references: {"niyog":"C"} },
  { name: ["Suspected dengue","Posibleng dengue","Posibleng dengue"],
    warning: ["Seek care now. Emergency even after fever falls if bleeding, severe belly pain or persistent vomiting occurs.","Magpatingin ngayon. Emergency kahit bumaba ang lagnat kung may pagdurugo, matinding sakit ng tiyan o tuloy-tuloy na pagsusuka.","Magpakonsulta karon. Emergency bisan niubos ang hilanat kon nagdugo, grabe ang sakit sa tiyan o sige og suka."],
    care: ["Avoid aspirin and ibuprofen. Do not wait for a herbal remedy.","Iwasan ang aspirin at ibuprofen. Huwag maghintay ng halamang gamot.","Likayi ang aspirin ug ibuprofen. Ayaw paghulat og tanom nga tambal."],
    source: "conditions/dengue", references: {} },
  { name: ["Dizziness","Pagkahilo","Pagkalipong"],
    warning: ["Sudden weakness, trouble speaking or fainting","Biglang panghihina, hirap magsalita o himatay","Kalit nga kaluya, lisod mosulti o pagkuyap"],
    care: ["Lie down until it passes. Do not drive while dizzy.","Humiga hanggang mawala ito. Huwag magmaneho habang nahihilo.","Higda hangtod mawala. Ayaw pagmaneho kon nalipong."],
    source: "symptoms/dizziness", references: {} },
];

function symptomCard(key) {
  const item = symptoms.find(x => x.source === key);
  if (!item) return "";
  const evidence = {
    A: t("Human studies · results vary", "Pag-aaral sa tao · iba-iba ang resulta", "Pagtuon sa tawo · lainlain ang resulta"),
    B: t("Philippine use listed by PITAHC", "Gamit na nakatala sa PITAHC", "Paggamit nga gilista sa PITAHC"),
    C: t("Traditional use · benefit uncertain", "Tradisyon · di tiyak ang bisa", "Tradisyon · dili sigurado ang epekto"),
  };
  const research = {
    luya: ["https://www.nccih.nih.gov/health/ginger", "NCCIH · Ginger"],
    bawang: ["https://www.nccih.nih.gov/health/garlic", "NCCIH · Garlic"],
    lagundi: ["https://actamedicaphilippina.upm.edu.ph/index.php/acta/article/view/1096", "Acta Medica Philippina"],
    oregano: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC7542597/", "PMC · Plectranthus"],
    bayabas: ["https://pubmed.ncbi.nlm.nih.gov/38578668/", "PubMed · Psidium"],
  };
  const context = {
    "symptoms/cough": gist.lagundi,
    "conditions/high-cholesterol": gist.bawang,
    "conditions/high-blood-pressure": gist.bawang,
    "conditions/type-2-diabetes": gist.ampalaya,
    "symptoms/feeling-sick-nausea": gist.luya,
    "symptoms/period-pain": gist.luya,
    "symptoms/joint-pain": "Ginger research concerns knee osteoarthritis. Study quality is low.|Sa osteoarthritis ng tuhod pinag-aralan ang luya. Mababa ang kalidad ng pag-aaral.|Sa osteoarthritis sa tuhod gitun-an ang luya. Ubos ang kalidad sa pagtuon.",
    "symptoms/diarrhoea-and-vomiting": "Guava leaves cannot replace ORS.|Hindi pamalit sa ORS ang dahon ng bayabas.|Dili kapuli sa ORS ang dahon sa bayabas.",
    "conditions/common-cold": "Kalabo and bawing appear together in traditional accounts. Benefit is uncertain.|Magkasama ang kalabo at bawing sa mga tradisyonal na tala. Di tiyak ang bisa.|Magkauban ang kalabo ug bawing sa naandang mga tala. Dili sigurado ang epekto.",
  }[key];
  const entries = Object.entries(item.references);
  return h`<div class="stack">
    ${note("alert", h`<p><b>${t("Get medical help", "Magpatingin", "Magpakonsulta")} · ${L(item.warning)}</b></p>
      <p>${t("Call 911 for emergencies, including trouble breathing, chest pain or sudden one-sided weakness. These examples are incomplete.", "Tumawag sa 911 sa emergency gaya ng hirap huminga, sakit sa dibdib o biglang panghihina ng isang panig. Hindi ito kumpletong listahan.", "Tawag sa 911 sa emergency sama sa lisod pagginhawa, sakit sa dughan o kalit nga kaluya sa usa ka bahin. Dili kompleto kini nga lista.")}</p>`, "warn")}
    ${link("go:map", t("Find care", "Maghanap ng klinika", "Pangita og klinika"))}
    <p><b>${t("Care", "Pangangalaga", "Pag-atiman")}</b> · ${L(item.care)}</p>
    ${ext("https://www.nhs.uk/" + key + "/", "NHS · " + item.name[0])}
    ${key === "conditions/dengue" ? ext("https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue", "WHO · Dengue") : ""}
    ${entries.length ? h`<p>${t("These records do not prove a remedy works. Ask a clinician before using herbs, especially for children, pregnancy, breastfeeding, kidney or liver disease or regular medicines. Keep prescribed care.", "Hindi patunay ng bisa ang mga tala. Kumonsulta muna bago gumamit ng halaman lalo na para sa bata, buntis, nagpapasuso, may sakit sa bato o atay o may maintenance. Sundin ang reseta.", "Dili pamatuod sa epekto ang mga tala. Pangutana una sa doktor sa dili pa mogamit og tanom labi na sa bata, buntis, nagpasuso, naay sakit sa kidney o atay o regular nga tambal. Sunda ang reseta.")}</p>
      ${context ? h`<p>${L(split3(context))}</p>` : ""}
      ${entries.map(([id, grade]) => {
        const p = plants.find(x => x.id === id);
        return h`<div><strong>${evidence[grade]}</strong><br>
          ${p ? link("go:plant:" + id, L(p.name) + (lang === 0 && p.name[1] !== p.name[0] ? " / " + p.name[1] : "") + " · " + p.latin) : "Bawing / basil · Ocimum basilicum"}
          ${grade === "B" ? ext(PITAHC, "PITAHC") : ""}
          ${research[id] && (id !== "bayabas" || key.startsWith("symptoms/diarrhoea")) ? ext(...research[id]) : ""}</div>`;
      })}` : h`<p>${t("No herb recommended here.", "Walang inirerekomendang halaman dito.", "Walay girekomendar nga tanom dinhi.")}</p>`}
    <p class="soft small">${t("Education only · awaiting clinical review", "Pang-edukasyon lamang · wala pang klinikal na pagsusuri", "Alang sa pagkat-on · wala pa marepaso sa doktor")} · 28 Dec 2026</p>
  </div>`;
}

function symptomGuide() {
  return h`<section class="stack symptom-guide">
    <label for="symptom"><b>${t("Check warning signs by symptom", "Alamin ang mga babala ayon sa sintomas", "Tan-awa ang mga pasidaan sa sintomas")}</b></label>
    <select id="symptom"><option value="">${t("Choose a topic", "Pumili ng paksa", "Pagpili og topiko")} · ${symptoms.length}</option>
      ${symptoms.map(x => h`<option value="${x.source}" ${ui.symptom === x.source ? new Raw("selected") : ""}>${L(x.name)}</option>`)}</select>
    <div id="symptom-result" aria-live="polite">${symptomCard(ui.symptom)}</div>
  </section>`;
}
