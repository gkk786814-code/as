const topTenQuestions = [
  // 1-10 | الجغرافيا
  {
    id: 1, category: "جغرافيا", difficulty: 7,
    question: "اذكر أكبر 10 دول في العالم من حيث المساحة",
    answers: ["روسيا","كندا","الصين","الولايات المتحدة","البرازيل","أستراليا","الهند","الأرجنتين","كازاخستان","الجزائر"],
    source: "World Factbook",
    url: "https://www.cia.gov/the-world-factbook/"
  },
  {
    id: 2, category: "جغرافيا", difficulty: 8,
    question: "اذكر أكبر 10 جزر في العالم من حيث المساحة",
    answers: ["غرينلاند","غينيا الجديدة","بورنيو","مدغشقر","جزيرة بافن","سومطرة","هونشو","جزيرة فيكتوريا","بريطانيا العظمى","جزيرة إليسمير"],
    source: "World Factbook",
    url: "https://www.cia.gov/the-world-factbook/"
  },
  {
    id: 3, category: "جغرافيا", difficulty: 8,
    question: "اذكر أطول 10 سلاسل جبلية برية في العالم",
    answers: ["جبال الأنديز","جبال روكي","سلسلة الانقسام العظيم","الجبال العابرة للقارة القطبية","جبال كونلون","جبال الأورال","جبال الأطلس","جبال الأبلاش","جبال الهيمالايا","جبال ألتاي"],
    source: "World Factbook",
    url: "https://www.cia.gov/the-world-factbook/"
  },
  {
    id: 4, category: "جغرافيا", difficulty: 7,
    question: "اذكر أكبر 10 مسطحات مائية في العالم حسب المساحة",
    answers: ["المحيط الهادئ","المحيط الأطلسي","المحيط الهندي","المحيط الجنوبي","المحيط المتجمد الشمالي","بحر المرجان","بحر الصين الجنوبي","البحر الكاريبي","بحر بيرنغ","البحر المتوسط"],
    source: "World Factbook",
    url: "https://www.cia.gov/the-world-factbook/"
  },
  {
    id: 5, category: "جغرافيا", difficulty: 7,
    question: "اذكر أكبر 10 صحارى غير قطبية في العالم",
    answers: ["الصحراء الكبرى","الصحراء العربية","صحراء غوبي","صحراء كالاهاري","صحراء باتاغونيا","الصحراء السورية","صحراء تشيهواهوا","صحراء كاراكوم","صحراء فيكتوريا الكبرى","الحوض العظيم"],
    source: "World Factbook",
    url: "https://www.cia.gov/the-world-factbook/"
  },
  {
    id: 6, category: "جغرافيا", difficulty: 8,
    question: "اذكر أكبر 10 بحيرات في العالم من حيث المساحة",
    answers: ["بحر قزوين","بحيرة سوبيريور","بحيرة فيكتوريا","بحيرة هورون","بحيرة ميشيغان","بحيرة تنجانيقا","بحيرة الدب العظيم","بحيرة بايكال","بحيرة ملاوي","بحيرة الدب الأصغر"],
    source: "Britannica",
    url: "https://www.britannica.com/science/lake"
  },
  {
    id: 7, category: "جغرافيا", difficulty: 8,
    question: "اذكر أطول 10 أنهار في العالم",
    answers: ["النيل","الأمازون","اليانغتسي","ميسيسيبي-ميسوري","ينيسي","النهر الأصفر","أوب-إرتيش","الكونغو","آمور","النيجر"],
    source: "Britannica",
    url: "https://www.britannica.com/science/river"
  },
  {
    id: 8, category: "جغرافيا", difficulty: 7,
    question: "اذكر أعلى 10 قمم جبلية في العالم",
    answers: ["إيفرست","كي 2","كانغشينجونغا","لوتسي","ماكالو","تشو أويو","داولا غيري الأول","ماناسلو","نانغا باربات","أنابورنا الأول"],
    source: "Britannica",
    url: "https://www.britannica.com/place/Mount-Everest"
  },
  {
    id: 9, category: "جغرافيا", difficulty: 7,
    question: "اذكر أكبر 10 دول إفريقية من حيث المساحة",
    answers: ["الجزائر","جمهورية الكونغو الديمقراطية","السودان","ليبيا","تشاد","النيجر","أنغولا","مالي","جنوب إفريقيا","إثيوبيا"],
    source: "World Factbook",
    url: "https://www.cia.gov/the-world-factbook/"
  },
  {
    id: 10, category: "جغرافيا", difficulty: 8,
    question: "اذكر الدول العشر التي تتشارك حدوداً برية مع الصين",
    answers: ["أفغانستان","بوتان","الهند","كازاخستان","كوريا الشمالية","قيرغيزستان","لاوس","منغوليا","نيبال","باكستان"],
    source: "World Factbook",
    url: "https://www.cia.gov/the-world-factbook/countries/china/"
  },

  // 11-20 | التاريخ والحضارات
  {
    id: 11, category: "تاريخ", difficulty: 7,
    question: "اذكر عشرة من عجائب العالم القديم",
    answers: ["الهرم الأكبر بالجيزة","حدائق بابل المعلقة","تمثال زيوس في أولمبيا","معبد أرتميس","ضريح موسولوس","تمثال رودس","منارة الإسكندرية","لا يوجد ثامن","لا يوجد تاسع","لا يوجد عاشر"],
    source: "Britannica",
    url: "https://www.britannica.com/topic/Seven-Wonders-of-the-World"
  },
  {
    id: 12, category: "تاريخ", difficulty: 7,
    question: "اذكر عشرة من الحضارات القديمة",
    answers: ["المصرية القديمة","السومرية","الأكدية","البابلية","الآشورية","الفينيقية","الإغريقية","الرومانية","حضارة وادي السند","الحضارة الصينية القديمة"],
    source: "Britannica",
    url: "https://www.britannica.com/topic/ancient-civilization"
  },
  {
    id: 13, category: "تاريخ", difficulty: 8,
    question: "اذكر عشرة من أشهر الفلاسفة اليونانيين القدماء",
    answers: ["سقراط","أفلاطون","أرسطو","فيثاغورس","هيراقليطس","ديموقريطس","إبيقور","زينون الرواقي","طاليس","أنكساغوراس"],
    source: "Stanford Encyclopedia of Philosophy",
    url: "https://plato.stanford.edu/"
  },
  {
    id: 14, category: "تاريخ", difficulty: 7,
    question: "اذكر عشرة من الخلفاء الراشدين والأمويين والعباسيين",
    answers: ["أبو بكر الصديق","عمر بن الخطاب","عثمان بن عفان","علي بن أبي طالب","معاوية بن أبي سفيان","عبد الملك بن مروان","عمر بن عبد العزيز","أبو العباس السفاح","أبو جعفر المنصور","هارون الرشيد"],
    source: "Britannica",
    url: "https://www.britannica.com/topic/Islamic-world"
  },
  {
    id: 15, category: "تاريخ", difficulty: 8,
    question: "اذكر عشرة من الشخصيات التاريخية التي حكمت إمبراطوريات كبرى",
    answers: ["الإسكندر الأكبر","يوليوس قيصر","أغسطس قيصر","جنكيز خان","قوبلاي خان","شارلمان","نابليون بونابرت","قورش الكبير","أشوكا","أكبر العظيم"],
    source: "Britannica",
    url: "https://www.britannica.com/biography"
  },
  {
    id: 16, category: "تاريخ", difficulty: 7,
    question: "اذكر عشرة من الاختراعات التي غيّرت تاريخ البشرية",
    answers: ["الطباعة","البوصلة","البارود","المحرك البخاري","المصباح الكهربائي","الهاتف","التلغراف","المحرك الداخلي","الإنترنت","الترانزستور"],
    source: "Smithsonian",
    url: "https://www.si.edu/"
  },
  {
    id: 17, category: "تاريخ", difficulty: 8,
    question: "اذكر عشرة من المعارك التاريخية الشهيرة",
    answers: ["اليرموك","القادسية","حطين","بدر","واترلو","أوسترليتز","ماراثون","غاليبولي","ستالينغراد","هاستينغز"],
    source: "Britannica",
    url: "https://www.britannica.com/topic/battle"
  },
  {
    id: 18, category: "تاريخ", difficulty: 7,
    question: "اذكر عشرة من الحضارات التي استخدمت الكتابة القديمة",
    answers: ["السومرية","المصرية","الأكدية","البابلية","الصينية","حضارة المايا","الحثية","الفينيقية","الإغريقية","الرومانية"],
    source: "British Museum",
    url: "https://www.britishmuseum.org/"
  },
  {
    id: 19, category: "تاريخ", difficulty: 8,
    question: "اذكر عشرة من الرحالة والمستكشفين التاريخيين",
    answers: ["ابن بطوطة","ماركو بولو","فاسكو دا غاما","كريستوفر كولومبوس","فرديناند ماجلان","جيمس كوك","أحمد بن ماجد","أمريغو فسبوتشي","إرنست شاكلتون","روال أموندسن"],
    source: "Britannica",
    url: "https://www.britannica.com/biography"
  },
  {
    id: 20, category: "تاريخ", difficulty: 7,
    question: "اذكر عشرة من المواقع الأثرية الشهيرة في العالم",
    answers: ["البتراء","ماتشو بيتشو","تاج محل","أنغكور وات","أهرامات الجيزة","الكولوسيوم","تشيتشن إيتزا","أكروبوليس أثينا","تدمر","ستونهنج"],
    source: "UNESCO",
    url: "https://whc.unesco.org/en/list/"
  },

  // 21-30 | العلوم
  {
    id: 21, category: "علوم", difficulty: 7,
    question: "اذكر أول 10 عناصر في الجدول الدوري حسب العدد الذري",
    answers: ["الهيدروجين","الهيليوم","الليثيوم","البيريليوم","البورون","الكربون","النيتروجين","الأكسجين","الفلور","النيون"],
    source: "IUPAC",
    url: "https://iupac.org/what-we-do/periodic-table-of-elements/"
  },
  {
    id: 22, category: "علوم", difficulty: 8,
    question: "اذكر عشرة من العناصر الكيميائية التي تكون غازات في درجة حرارة الغرفة",
    answers: ["الهيدروجين","الهيليوم","النيتروجين","الأكسجين","الفلور","النيون","الكلور","الأرجون","الكريبتون","الزينون"],
    source: "Royal Society of Chemistry",
    url: "https://www.rsc.org/periodic-table"
  },
  {
    id: 23, category: "علوم", difficulty: 7,
    question: "اذكر عشرة من أعضاء جسم الإنسان",
    answers: ["القلب","الرئتان","الكبد","الكليتان","المعدة","الدماغ","البنكرياس","الطحال","الأمعاء الدقيقة","الأمعاء الغليظة"],
    source: "Cleveland Clinic",
    url: "https://my.clevelandclinic.org/health/body"
  },
  {
    id: 24, category: "علوم", difficulty: 8,
    question: "اذكر عشرة من عظام جسم الإنسان",
    answers: ["عظم الفخذ","عظم العضد","الزند","الكعبرة","القص","الترقوة","لوح الكتف","الظنبوب","الشظية","الفك السفلي"],
    source: "NIH",
    url: "https://www.niams.nih.gov/health-topics"
  },
  {
    id: 25, category: "علوم", difficulty: 7,
    question: "اذكر عشرة من الكواكب والأجرام المصنفة ككواكب قزمة في النظام الشمسي",
    answers: ["عطارد","الزهرة","الأرض","المريخ","المشتري","زحل","أورانوس","نبتون","بلوتو","سيريس"],
    source: "NASA",
    url: "https://science.nasa.gov/dwarf-planets/"
  },
  {
    id: 26, category: "علوم", difficulty: 8,
    question: "اذكر عشرة من الأقمار الطبيعية المعروفة في المجموعة الشمسية",
    answers: ["القمر","غانيميد","تيتان","كاليستو","آيو","أوروبا","تريتون","إنسيلادوس","ريا","فوبوس"],
    source: "NASA",
    url: "https://science.nasa.gov/solar-system/moons/"
  },
  {
    id: 27, category: "علوم", difficulty: 7,
    question: "اذكر عشرة من فروع علم الأحياء",
    answers: ["علم النبات","علم الحيوان","علم الوراثة","علم البيئة","علم الأحياء الدقيقة","علم التشريح","علم وظائف الأعضاء","علم الأجنة","علم التصنيف","علم الأحياء الجزيئي"],
    source: "Britannica",
    url: "https://www.britannica.com/science/biology"
  },
  {
    id: 28, category: "علوم", difficulty: 8,
    question: "اذكر عشرة من أنواع الموجات الكهرومغناطيسية",
    answers: ["موجات الراديو","الموجات الميكروية","الأشعة تحت الحمراء","الضوء الأحمر","الضوء البرتقالي","الضوء الأصفر","الضوء الأخضر","الضوء الأزرق","الأشعة فوق البنفسجية","الأشعة السينية"],
    source: "NASA",
    url: "https://science.nasa.gov/ems/"
  },
  {
    id: 29, category: "علوم", difficulty: 7,
    question: "اذكر عشرة من أنواع الصخور والمعادن الشائعة",
    answers: ["الجرانيت","البازلت","الحجر الجيري","الرخام","الحجر الرملي","الكوارتز","الفلسبار","الميكا","الهيماتيت","الكالسيت"],
    source: "USGS",
    url: "https://www.usgs.gov/"
  },
  {
    id: 30, category: "علوم", difficulty: 8,
    question: "اذكر عشرة من العلماء الحاصلين على جائزة نوبل في الفيزياء",
    answers: ["ألبرت أينشتاين","نيلز بور","ماري كوري","ماكس بلانك","ريتشارد فاينمان","بيتر هيغز","عبد السلام","محمد عبد السلام","ألكسندر فريدمان","فيليب أندرسون"],
    source: "Nobel Prize",
    url: "https://www.nobelprize.org/prizes/physics/"
  },

  // 31-40 | الفضاء والطبيعة
  {
    id: 31, category: "فضاء", difficulty: 7,
    question: "اذكر عشرة من أكبر أقمار كواكب المجموعة الشمسية",
    answers: ["غانيميد","تيتان","كاليستو","آيو","القمر","أوروبا","تريتون","تيتانيا","ريا","أوبيرون"],
    source: "NASA",
    url: "https://science.nasa.gov/solar-system/moons/"
  },
  {
    id: 32, category: "فضاء", difficulty: 8,
    question: "اذكر عشرة من المركبات الفضائية والمسابير الشهيرة",
    answers: ["فوياجر 1","فوياجر 2","كاسيني","جونو","نيو هورايزونز","بيرسيفيرانس","كيوريوسيتي","روزيتا","ماجلان","بايونير 10"],
    source: "NASA",
    url: "https://science.nasa.gov/solar-system/"
  },
  {
    id: 33, category: "فضاء", difficulty: 7,
    question: "اذكر عشرة من رواد الفضاء الذين سافروا إلى الفضاء",
    answers: ["يوري غاغارين","نيل أرمسترونغ","باز ألدرين","فالنتينا تيريشكوفا","جون غلين","سالي رايد","كريس هادفيلد","سكوت كيلي","مايكل كولينز","بيغي ويتسون"],
    source: "NASA",
    url: "https://www.nasa.gov/people/"
  },
  {
    id: 34, category: "طبيعة", difficulty: 7,
    question: "اذكر عشرة من الحيوانات الثديية البحرية",
    answers: ["الحوت الأزرق","الدلفين","الأوركا","خروف البحر","الأطوم","فقمة الفيل","فقمة الميناء","أسد البحر","حوت العنبر","خنزير البحر"],
    source: "NOAA",
    url: "https://www.fisheries.noaa.gov/"
  },
  {
    id: 35, category: "طبيعة", difficulty: 8,
    question: "اذكر عشرة من أسرع الحيوانات البرية والبحرية والجوية",
    answers: ["الصقر الشاهين","الفهد","سمكة أبو شراع","السمكة الطائرة","الظبي الأمريكي","أسماك المارلين","النعامة","الحصان","الأرنب البري","اليعسوب"],
    source: "National Geographic",
    url: "https://www.nationalgeographic.com/animals"
  },
  {
    id: 36, category: "طبيعة", difficulty: 7,
    question: "اذكر عشرة من أنواع القطط البرية",
    answers: ["الأسد","النمر","الفهد","اليغور","النمر الثلجي","الوشق","البوما","السرفال","الكاراكال","القط الذهبي الإفريقي"],
    source: "IUCN",
    url: "https://www.iucnredlist.org/"
  },
  {
    id: 37, category: "طبيعة", difficulty: 8,
    question: "اذكر عشرة من الطيور الجارحة",
    answers: ["النسر الأصلع","العقاب الذهبي","الصقر الشاهين","الباشق","الباز","الحدأة","العقاب النساري","الرخمة المصرية","النسر الأسمر","الصقر الحر"],
    source: "Cornell Lab",
    url: "https://www.allaboutbirds.org/"
  },
  {
    id: 38, category: "طبيعة", difficulty: 7,
    question: "اذكر عشرة من الحيوانات التي تعيش في القطب الشمالي",
    answers: ["الدب القطبي","الثعلب القطبي","الرنة","ثور المسك","الأرنب القطبي","الفظ","فقمة الحلقية","البومة الثلجية","الذئب القطبي","اللاموس"],
    source: "National Geographic",
    url: "https://www.nationalgeographic.com/animals"
  },
  {
    id: 39, category: "طبيعة", difficulty: 8,
    question: "اذكر عشرة من أنواع الحيتان",
    answers: ["الحوت الأزرق","الحوت الأحدب","حوت العنبر","الحوت الرمادي","حوت الزعنفة","الحوت مقوس الرأس","حوت ساي","الحوت الصائب الجنوبي","حوت المنك","حوت بيلوجا"],
    source: "NOAA",
    url: "https://www.fisheries.noaa.gov/whales"
  },
  {
    id: 40, category: "طبيعة", difficulty: 7,
    question: "اذكر عشرة من الغابات المطيرة الشهيرة",
    answers: ["الأمازون","الكونغو","غابات بورنيو","غابات سومطرة","غينيا الجديدة","دَينتري","الغابات المطيرة في مدغشقر","غابات أتلانتيك","غابات غرب إفريقيا","غابات أمريكا الوسطى"],
    source: "WWF",
    url: "https://www.worldwildlife.org/biomes/tropical-and-subtropical-moist-broadleaf-forests"
  },

  // 41-50 | دول وعواصم
  {
    id: 41, category: "دول", difficulty: 7,
    question: "اذكر عشرة من الدول التي يمر بها أو يحدها نهر الدانوب",
    answers: ["النمسا","سلوفاكيا","المجر","كرواتيا","صربيا","بلغاريا","رومانيا","مولدوفا","أوكرانيا","ألمانيا"],
    source: "International Commission for the Protection of the Danube River",
    url: "https://www.icpdr.org/"
  },
  {
    id: 42, category: "دول", difficulty: 7,
    question: "اذكر عشرة من الدول التي لا تطل على أي بحر أو محيط",
    answers: ["أفغانستان","منغوليا","نيبال","بوتان","لاوس","سويسرا","النمسا","بوليفيا","باراغواي","تشاد"],
    source: "United Nations",
    url: "https://www.un.org/"
  },
  {
    id: 43, category: "دول", difficulty: 8,
    question: "اذكر عشرة من الدول التي تستخدم اليورو عملة رسمية",
    answers: ["ألمانيا","فرنسا","إيطاليا","إسبانيا","البرتغال","هولندا","بلجيكا","النمسا","فنلندا","اليونان"],
    source: "European Union",
    url: "https://european-union.europa.eu/institutions-law-budget/euro/which-countries-use-euro_en"
  },
  {
    id: 44, category: "دول", difficulty: 7,
    question: "اذكر عشرة من الدول التي تقع في شبه الجزيرة العربية",
    answers: ["السعودية","اليمن","عُمان","الإمارات","قطر","البحرين","الكويت","العراق","الأردن","لا توجد دولتان إضافيتان ضمن التعريف الجغرافي التقليدي"],
    source: "Britannica",
    url: "https://www.britannica.com/place/Arabian-Peninsula"
  },
  {
    id: 45, category: "دول", difficulty: 8,
    question: "اذكر عشرة من الدول التي تحد ألمانيا",
    answers: ["الدنمارك","بولندا","التشيك","النمسا","سويسرا","فرنسا","لوكسمبورغ","بلجيكا","هولندا","لا توجد دولة عاشرة"],
    source: "Federal Foreign Office Germany",
    url: "https://www.auswaertiges-amt.de/"
  },
  {
    id: 46, category: "دول", difficulty: 7,
    question: "اذكر عشرة من الدول الإفريقية التي تطل على البحر المتوسط",
    answers: ["المغرب","الجزائر","تونس","ليبيا","مصر","السودان","إريتريا","جيبوتي","الصومال","موريتانيا"],
    source: "Britannica",
    url: "https://www.britannica.com/place/Mediterranean-Sea"
  },
  {
    id: 47, category: "دول", difficulty: 8,
    question: "اذكر عشرة من الدول التي تقع في منطقة الدول الإسكندنافية أو الشمال الأوروبي",
    answers: ["السويد","النرويج","الدنمارك","فنلندا","آيسلندا","إستونيا","لاتفيا","ليتوانيا","أيرلندا","المملكة المتحدة"],
    source: "Nordic Council",
    url: "https://www.norden.org/en"
  },
  {
    id: 48, category: "دول", difficulty: 7,
    question: "اذكر عشرة من الدول التي تحد البرازيل",
    answers: ["الأرجنتين","بوليفيا","كولومبيا","غيانا الفرنسية","غيانا","باراغواي","بيرو","سورينام","أوروغواي","فنزويلا"],
    source: "CIA World Factbook",
    url: "https://www.cia.gov/the-world-factbook/countries/brazil/"
  },
  {
    id: 49, category: "دول", difficulty: 8,
    question: "اذكر عشرة من الدول التي تقع في منطقة البحر الكاريبي",
    answers: ["كوبا","جامايكا","هايتي","جمهورية الدومينيكان","باربادوس","ترينيداد وتوباغو","سانت لوسيا","غرينادا","دومينيكا","أنتيغوا وبربودا"],
    source: "Caribbean Community",
    url: "https://caricom.org/"
  },
  {
    id: 50, category: "دول", difficulty: 7,
    question: "اذكر عشرة من الدول التي تقع في جنوب شرق آسيا",
    answers: ["إندونيسيا","ماليزيا","سنغافورة","تايلاند","فيتنام","الفلبين","بروناي","كمبوديا","لاوس","ميانمار"],
    source: "ASEAN",
    url: "https://asean.org/member-states/"
  },

  // 51-60 | ثقافة وفنون
  {
    id: 51, category: "ثقافة", difficulty: 7,
    question: "اذكر عشرة من أشهر متاحف العالم",
    answers: ["اللوفر","المتحف البريطاني","متحف المتروبوليتان","متحف الفاتيكان","متحف برادو","متحف أورسيه","متحف القاهرة المصري","متحف الأكروبوليس","متحف التاريخ الطبيعي بلندن","متحف الفن الحديث"],
    source: "ICOM",
    url: "https://icom.museum/en/"
  },
  {
    id: 52, category: "ثقافة", difficulty: 8,
    question: "اذكر عشرة من الرسامين العالميين المشهورين",
    answers: ["ليوناردو دافنشي","فنسنت فان غوخ","بابلو بيكاسو","كلود مونيه","سلفادور دالي","رامبرانت","ميكيلانجيلو","رافائيل","فريدا كالو","إدوارد مونك"],
    source: "National Gallery",
    url: "https://www.nationalgallery.org.uk/"
  },
  {
    id: 53, category: "ثقافة", difficulty: 7,
    question: "اذكر عشرة من الآلات الموسيقية الوترية",
    answers: ["الكمان","التشيلو","الفيولا","الكونترباص","العود","القانون","القيثارة","الماندولين","البزق","الربابة"],
    source: "Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/"
  },
  {
    id: 54, category: "ثقافة", difficulty: 8,
    question: "اذكر عشرة من اللغات التي تستخدم الأبجدية اللاتينية",
    answers: ["الإنجليزية","الفرنسية","الإسبانية","الألمانية","الإيطالية","البرتغالية","الهولندية","التركية","الإندونيسية","الفيتنامية"],
    source: "Encyclopaedia Britannica",
    url: "https://www.britannica.com/topic/Latin-alphabet"
  },
  {
    id: 55, category: "ثقافة", difficulty: 7,
    question: "اذكر عشرة من المسرحيات الشهيرة لويليام شكسبير",
    answers: ["هاملت","ماكبث","عطيل","الملك لير","روميو وجولييت","يوليوس قيصر","العاصفة","حلم ليلة منتصف الصيف","تاجر البندقية","ريتشارد الثالث"],
    source: "Royal Shakespeare Company",
    url: "https://www.rsc.org.uk/shakespeares-plays"
  },
  {
    id: 56, category: "ثقافة", difficulty: 8,
    question: "اذكر عشرة من الحاصلين على جائزة نوبل في الأدب",
    answers: ["نجيب محفوظ","غابرييل غارسيا ماركيز","إرنست همنغواي","توني موريسون","ألبير كامو","جورج برنارد شو","رابندرانات طاغور","هرمان هسه","أورهان باموق","بابلو نيرودا"],
    source: "Nobel Prize",
    url: "https://www.nobelprize.org/prizes/literature/"
  },
  {
    id: 57, category: "ثقافة", difficulty: 7,
    question: "اذكر عشرة من الروايات الكلاسيكية الشهيرة",
    answers: ["البؤساء","الحرب والسلام","دون كيشوت","الجريمة والعقاب","مئة عام من العزلة","1984","كبرياء وتحامل","موبي ديك","آنا كارنينا","الإخوة كارامازوف"],
    source: "Britannica",
    url: "https://www.britannica.com/art/novel"
  },
  {
    id: 58, category: "ثقافة", difficulty: 8,
    question: "اذكر عشرة من الخطوط العربية المعروفة",
    answers: ["النسخ","الثلث","الرقعة","الديواني","الفارسي","الكوفي","المغربي","الإجازة","الطغراء","المحقق"],
    source: "The Metropolitan Museum of Art",
    url: "https://www.metmuseum.org/"
  },
  {
    id: 59, category: "ثقافة", difficulty: 7,
    question: "اذكر عشرة من العناصر المستخدمة في العمارة الإسلامية",
    answers: ["القبة","المئذنة","المحراب","المنبر","الفناء","المقرنصات","الأقواس","المشربية","الزخرفة الهندسية","الخط العربي"],
    source: "Aga Khan Trust for Culture",
    url: "https://the.akdn/en/what-we-do/architecture"
  },
  {
    id: 60, category: "ثقافة", difficulty: 8,
    question: "اذكر عشرة من مواقع التراث العالمي في العالم العربي",
    answers: ["البتراء","مدائن صالح","القدس القديمة","تدمر","قرطاج","أهرامات الجيزة","وادي رم","شبام","قلعة البحرين","مدينة زبيد التاريخية"],
    source: "UNESCO",
    url: "https://whc.unesco.org/en/list/"
  },

  // 61-70 | رياضة
  {
    id: 61, category: "رياضة", difficulty: 7,
    question: "اذكر عشرة من الدول التي فازت بكأس العالم لكرة القدم للرجال",
    answers: ["البرازيل","ألمانيا","إيطاليا","الأرجنتين","فرنسا","أوروغواي","إنجلترا","إسبانيا","لا توجد دولة تاسعة","لا توجد دولة عاشرة"],
    source: "FIFA",
    url: "https://www.fifa.com/tournaments/mens/worldcup"
  },
  {
    id: 62, category: "رياضة", difficulty: 7,
    question: "اذكر عشرة من الرياضات الأولمبية الصيفية",
    answers: ["ألعاب القوى","السباحة","الجمباز","المبارزة","المصارعة","الملاكمة","التنس","الرماية","التجديف","رفع الأثقال"],
    source: "Olympics",
    url: "https://olympics.com/en/sports/"
  },
  {
    id: 63, category: "رياضة", difficulty: 8,
    question: "اذكر عشرة من بطولات التنس الكبرى أو بطولات الجراند سلام في تاريخ التنس",
    answers: ["ويمبلدون","رولان غاروس","أستراليا المفتوحة","أمريكا المفتوحة","لا توجد بطولة خامسة للجراند سلام","لا توجد بطولة سادسة","لا توجد بطولة سابعة","لا توجد بطولة ثامنة","لا توجد بطولة تاسعة","لا توجد بطولة عاشرة"],
    source: "International Tennis Federation",
    url: "https://www.itftennis.com/"
  },
  {
    id: 64, category: "رياضة", difficulty: 7,
    question: "اذكر عشرة من أندية كرة القدم الأوروبية المعروفة",
    answers: ["ريال مدريد","برشلونة","مانشستر يونايتد","ليفربول","بايرن ميونخ","يوفنتوس","ميلان","إنتر ميلان","أياكس","بنفيكا"],
    source: "UEFA",
    url: "https://www.uefa.com/"
  },
  {
    id: 65, category: "رياضة", difficulty: 8,
    question: "اذكر عشرة من لاعبي كرة القدم الحاصلين على الكرة الذهبية",
    answers: ["ليونيل ميسي","كريستيانو رونالدو","زين الدين زيدان","رونالدينيو","كاكا","رونالدو نازاريو","لوكا مودريتش","ماركو فان باستن","ميشيل بلاتيني","جورج ويا"],
    source: "Ballon d'Or",
    url: "https://www.francefootball.fr/ballon-d-or/"
  },
  {
    id: 66, category: "رياضة", difficulty: 7,
    question: "اذكر عشرة من الرياضات القتالية",
    answers: ["الجودو","الكاراتيه","التايكوندو","الملاكمة","المصارعة الحرة","المصارعة اليونانية الرومانية","المبارزة","المواي تاي","الجوجيتسو","السامبو"],
    source: "Olympics",
    url: "https://olympics.com/en/sports/"
  },
  {
    id: 67, category: "رياضة", difficulty: 8,
    question: "اذكر عشرة من الدول التي استضافت دورة الألعاب الأولمبية الصيفية",
    answers: ["اليونان","فرنسا","الولايات المتحدة","المملكة المتحدة","أستراليا","اليابان","المكسيك","ألمانيا","كندا","الصين"],
    source: "Olympics",
    url: "https://olympics.com/en/olympic-games/"
  },
  {
    id: 68, category: "رياضة", difficulty: 7,
    question: "اذكر عشرة من ألعاب القوى الأولمبية",
    answers: ["سباق 100 متر","سباق 200 متر","سباق 400 متر","سباق 800 متر","سباق 1500 متر","سباق 5000 متر","الماراثون","الوثب الطويل","الوثب العالي","رمي الرمح"],
    source: "World Athletics",
    url: "https://worldathletics.org/"
  },
  {
    id: 69, category: "رياضة", difficulty: 8,
    question: "اذكر عشرة من أبطال العالم في الشطرنج",
    answers: ["فيسواناثان أناند","ماغنوس كارلسن","غاري كاسباروف","أناتولي كاربوف","بوبي فيشر","ميخائيل تال","تيغران بتروسيان","فلاديمير كرامنيك","ألكسندر أليخين","خوسيه راؤول كابابلانكا"],
    source: "FIDE",
    url: "https://www.fide.com/"
  },
  {
    id: 70, category: "رياضة", difficulty: 7,
    question: "اذكر عشرة من الدول التي فازت بكأس آسيا لكرة القدم",
    answers: ["السعودية","اليابان","إيران","كوريا الجنوبية","أستراليا","العراق","قطر","الكويت","إسرائيل","لا توجد دولة عاشرة"],
    source: "AFC",
    url: "https://www.the-afc.com/"
  },

  // 71-80 | تقنية واختراعات
  {
    id: 71, category: "تقنية", difficulty: 7,
    question: "اذكر عشرة من لغات البرمجة المشهورة",
    answers: ["JavaScript","Python","Java","C","C++","C#","PHP","Ruby","Go","Swift"],
    source: "MDN",
    url: "https://developer.mozilla.org/en-US/docs/Web"
  },
  {
    id: 72, category: "تقنية", difficulty: 8,
    question: "اذكر عشرة من مكونات الحاسوب الداخلية",
    answers: ["المعالج","اللوحة الأم","ذاكرة RAM","وحدة التخزين SSD","بطاقة الرسوميات","مزود الطاقة","نظام التبريد","بطاقة الشبكة","بطاقة الصوت","بطارية CMOS"],
    source: "Intel",
    url: "https://www.intel.com/content/www/us/en/gaming/resources/what-is-a-gaming-pc.html"
  },
  {
    id: 73, category: "تقنية", difficulty: 7,
    question: "اذكر عشرة من أنظمة التشغيل",
    answers: ["Windows","macOS","Linux","Android","iOS","ChromeOS","FreeBSD","Ubuntu","Fedora","Debian"],
    source: "Microsoft / Apple / Google",
    url: "https://www.kernel.org/"
  },
  {
    id: 74, category: "تقنية", difficulty: 8,
    question: "اذكر عشرة من شركات تصنيع المعالجات",
    answers: ["Intel","AMD","Apple","Qualcomm","MediaTek","Samsung","IBM","NVIDIA","Broadcom","UNISOC"],
    source: "IEEE",
    url: "https://www.ieee.org/"
  },
  {
    id: 75, category: "تقنية", difficulty: 7,
    question: "اذكر عشرة من بروتوكولات أو تقنيات الشبكات والإنترنت",
    answers: ["HTTP","HTTPS","TCP","UDP","IP","DNS","FTP","SSH","SMTP","WebSocket"],
    source: "IETF",
    url: "https://www.ietf.org/standards/"
  },
  {
    id: 76, category: "تقنية", difficulty: 8,
    question: "اذكر عشرة من صيغ الملفات الرقمية",
    answers: ["PDF","PNG","JPEG","MP4","MP3","WAV","SVG","DOCX","XLSX","ZIP"],
    source: "Library of Congress",
    url: "https://www.loc.gov/preservation/digital/formats/"
  },
  {
    id: 77, category: "تقنية", difficulty: 7,
    question: "اذكر عشرة من محركات البحث على الإنترنت",
    answers: ["Google","Bing","Yahoo","DuckDuckGo","Baidu","Yandex","Ecosia","Brave Search","Naver","Ask.com"],
    source: "Britannica",
    url: "https://www.britannica.com/technology/search-engine"
  },
  {
    id: 78, category: "تقنية", difficulty: 8,
    question: "اذكر عشرة من أجهزة الإدخال والإخراج في الحاسوب",
    answers: ["لوحة المفاتيح","الفأرة","الماسح الضوئي","الميكروفون","كاميرا الويب","الشاشة","الطابعة","السماعات","جهاز العرض","شاشة اللمس"],
    source: "Computer History Museum",
    url: "https://computerhistory.org/"
  },
  {
    id: 79, category: "تقنية", difficulty: 7,
    question: "اذكر عشرة من لغات الترميز أو توصيف البيانات المستخدمة في تطوير الويب",
    answers: ["HTML","XML","SVG","MathML","XHTML","RSS","Atom","JSON","YAML","Markdown"],
    source: "W3C",
    url: "https://www.w3.org/standards/"
  },
  {
    id: 80, category: "تقنية", difficulty: 8,
    question: "اذكر عشرة من تقنيات تخزين البيانات",
    answers: ["القرص الصلب HDD","قرص SSD","ذاكرة USB","بطاقة SD","القرص المدمج CD","DVD","Blu-ray","الشريط المغناطيسي","ذاكرة eMMC","ذاكرة UFS"],
    source: "IBM",
    url: "https://www.ibm.com/think/topics/data-storage"
  },

  // 81-90 | أدب ومعرفة عامة
  {
    id: 81, category: "معرفة عامة", difficulty: 7,
    question: "اذكر عشرة من الدول التي تستخدم العربية لغة رسمية",
    answers: ["السعودية","مصر","العراق","الأردن","سوريا","لبنان","الكويت","قطر","البحرين","الإمارات"],
    source: "جامعة الدول العربية",
    url: "https://www.lasportal.org/"
  },
  {
    id: 82, category: "معرفة عامة", difficulty: 8,
    question: "اذكر عشرة من البحار التي تقع ضمن البحر المتوسط أو تتصل به",
    answers: ["بحر إيجة","البحر الأدرياتيكي","البحر الأيوني","البحر التيراني","بحر البليار","بحر ليغوريا","بحر كريت","بحر مرمرة","البحر الأسود","بحر آزوف"],
    source: "Britannica",
    url: "https://www.britannica.com/place/Mediterranean-Sea"
  },
  {
    id: 83, category: "معرفة عامة", difficulty: 7,
    question: "اذكر عشرة من العملات الرسمية في العالم",
    answers: ["الدولار الأمريكي","اليورو","الجنيه الإسترليني","الين الياباني","الفرنك السويسري","الريال السعودي","الدرهم الإماراتي","الدينار الكويتي","اليوان الصيني","الدولار الكندي"],
    source: "ISO 4217",
    url: "https://www.iso.org/iso-4217-currency-codes.html"
  },
  {
    id: 84, category: "معرفة عامة", difficulty: 8,
    question: "اذكر عشرة من القنوات والممرات البحرية المهمة عالمياً",
    answers: ["قناة السويس","قناة بنما","مضيق هرمز","مضيق ملقا","مضيق جبل طارق","مضيق باب المندب","مضيق البوسفور","مضيق الدردنيل","مضيق بيرينغ","قناة كيل"],
    source: "Britannica",
    url: "https://www.britannica.com/topic/strait"
  },
  {
    id: 85, category: "معرفة عامة", difficulty: 7,
    question: "اذكر عشرة من المنظمات الدولية",
    answers: ["الأمم المتحدة","منظمة الصحة العالمية","اليونسكو","منظمة التجارة العالمية","صندوق النقد الدولي","البنك الدولي","منظمة العمل الدولية","الفاو","الوكالة الدولية للطاقة الذرية","منظمة الطيران المدني الدولي"],
    source: "United Nations",
    url: "https://www.un.org/en/about-us/un-system"
  },
  {
    id: 86, category: "معرفة عامة", difficulty: 8,
    question: "اذكر عشرة من الدول المؤسسة للأمم المتحدة",
    answers: ["السعودية","مصر","الولايات المتحدة","المملكة المتحدة","فرنسا","الصين","الاتحاد السوفيتي سابقاً","البرازيل","الهند","كندا"],
    source: "United Nations",
    url: "https://www.un.org/en/about-us/history-of-the-un"
  },
  {
    id: 87, category: "معرفة عامة", difficulty: 7,
    question: "اذكر عشرة من الدول التي تستضيف مقرات منظمات دولية رئيسية",
    answers: ["الولايات المتحدة","سويسرا","فرنسا","النمسا","إيطاليا","بلجيكا","كينيا","هولندا","إسبانيا","المملكة المتحدة"],
    source: "United Nations",
    url: "https://www.un.org/en/about-us/un-system"
  },
  {
    id: 88, category: "معرفة عامة", difficulty: 8,
    question: "اذكر عشرة من المضائق البحرية المعروفة",
    answers: ["هرمز","ملقا","جبل طارق","باب المندب","البوسفور","الدردنيل","بيرينغ","ماجلان","فلوريدا","مضيق توريس"],
    source: "Britannica",
    url: "https://www.britannica.com/science/strait"
  },
  {
    id: 89, category: "معرفة عامة", difficulty: 7,
    question: "اذكر عشرة من أشهر الشلالات في العالم",
    answers: ["شلالات آنجل","شلالات فيكتوريا","شلالات نياجرا","شلالات إيغوازو","شلالات كايتير","شلالات توغيلا","شلالات يوسمايت","شلالات جولفوس","شلالات بلوفيل","شلالات ديتيفوس"],
    source: "World Waterfall Database",
    url: "https://www.worldwaterfalldatabase.com/"
  },
  {
    id: 90, category: "معرفة عامة", difficulty: 8,
    question: "اذكر عشرة من أكبر الصحاري في العالم بما فيها الصحاري القطبية",
    answers: ["الصحراء القطبية الجنوبية","الصحراء القطبية الشمالية","الصحراء الكبرى","الصحراء العربية","صحراء غوبي","صحراء كالاهاري","صحراء باتاغونيا","الصحراء السورية","صحراء تشيهواهوا","صحراء كاراكوم"],
    source: "Britannica",
    url: "https://www.britannica.com/science/desert"
  },

  // 91-100 | تحديات متنوعة
  {
    id: 91, category: "متنوع", difficulty: 7,
    question: "اذكر عشرة من الدول التي تقع في قارة أمريكا الجنوبية",
    answers: ["البرازيل","الأرجنتين","تشيلي","بيرو","بوليفيا","الإكوادور","كولومبيا","فنزويلا","أوروغواي","باراغواي"],
    source: "Britannica",
    url: "https://www.britannica.com/place/South-America"
  },
  {
    id: 92, category: "متنوع", difficulty: 8,
    question: "اذكر عشرة من الدول التي تقع في قارة أوقيانوسيا",
    answers: ["أستراليا","نيوزيلندا","بابوا غينيا الجديدة","فيجي","ساموا","تونغا","فانواتو","جزر سليمان","كيريباتي","توفالو"],
    source: "United Nations",
    url: "https://www.un.org/"
  },
  {
    id: 93, category: "متنوع", difficulty: 7,
    question: "اذكر عشرة من المدن التي استضافت الألعاب الأولمبية الصيفية",
    answers: ["أثينا","باريس","لندن","روما","طوكيو","بكين","ريو دي جانيرو","سيدني","مكسيكو سيتي","لوس أنجلوس"],
    source: "Olympics",
    url: "https://olympics.com/en/olympic-games/"
  },
  {
    id: 94, category: "متنوع", difficulty: 8,
    question: "اذكر عشرة من الشخصيات التي ظهرت على أوراق نقدية لدول مختلفة",
    answers: ["بنجامين فرانكلين","جورج واشنطن","إليزابيث فراي","نيلسون مانديلا","مهاتما غاندي","ماري كوري","أبراهام لينكولن","فرانسيسكو دي ميراندا","جيمس كوك","ابن سينا"],
    source: "Bank of England / Central banks",
    url: "https://www.bankofengland.co.uk/banknotes"
  },
  {
    id: 95, category: "متنوع", difficulty: 7,
    question: "اذكر عشرة من الأنهار التي تمر أو تنبع من قارة إفريقيا",
    answers: ["النيل","الكونغو","النيجر","الزامبيزي","الأورانج","السنغال","الليمبوبو","الفولتا","أوبانغي","شاري"],
    source: "Britannica",
    url: "https://www.britannica.com/science/river"
  },
  {
    id: 96, category: "متنوع", difficulty: 8,
    question: "اذكر عشرة من البراكين النشطة أو المعروفة في العالم",
    answers: ["إتنا","فيزوف","سترومبولي","كيلاويا","ماونا لوا","ساكوراجيما","ميرابي","بوبوكاتيبيتل","كوتوباكسي","إريبوس"],
    source: "Smithsonian Global Volcanism Program",
    url: "https://volcano.si.edu/"
  },
  {
    id: 97, category: "متنوع", difficulty: 7,
    question: "اذكر عشرة من الدول التي تمتلك محطات طاقة نووية لتوليد الكهرباء",
    answers: ["الولايات المتحدة","فرنسا","الصين","روسيا","اليابان","كوريا الجنوبية","كندا","الهند","المملكة المتحدة","أوكرانيا"],
    source: "IAEA",
    url: "https://pris.iaea.org/"
  },
  {
    id: 98, category: "متنوع", difficulty: 8,
    question: "اذكر عشرة من الجوائز العالمية الشهيرة",
    answers: ["جائزة نوبل","جائزة بوليتزر","جائزة الأوسكار","جائزة بوكر","جائزة تورينغ","جائزة فيلدز","جائزة أبيل","جائزة بريتزكر","جائزة غرامي","جائزة غولدن غلوب"],
    source: "Official award organizations",
    url: "https://www.nobelprize.org/"
  },
  {
    id: 99, category: "متنوع", difficulty: 7,
    question: "اذكر عشرة من الدول التي تستضيف أجزاء من جبال الألب",
    answers: ["فرنسا","سويسرا","إيطاليا","النمسا","ألمانيا","سلوفينيا","ليختنشتاين","موناكو","لا توجد دولة تاسعة","لا توجد دولة عاشرة"],
    source: "Britannica",
    url: "https://www.britannica.com/place/Alps"
  },
  {
    id: 100, category: "متنوع", difficulty: 8,
    question: "اذكر عشرة من المواقع التي أدرجتها اليونسكو ضمن عجائب التراث العالمي الطبيعية",
    answers: ["الحاجز المرجاني العظيم","جزر غالاباغوس","منتزه يلوستون","منتزه سيرينغيتي","شلالات إيغوازو","خليج ها لونغ","منتزه كومودو الوطني","جبل كليمنجارو","منتزه مانا بولز","غابات الأمازون الوسطى"],
    source: "UNESCO",
    url: "https://whc.unesco.org/en/list/"
  }
];

// أسئلة إجاباتها ناقصة أو غلط، ما تدخل اللعبة لين تتصلح (رقم السؤال = id)
const SKIP = [10, 11, 30, 44, 45, 46, 61, 63, 70, 99];

// السيرفر يقرأ q و a
module.exports = topTenQuestions
  .filter(x => !SKIP.includes(x.id) && x.answers.length === 10)
  .map(x => ({ q: x.question, a: x.answers }));

console.log("عدد أسئلة توب 10:", module.exports.length);
