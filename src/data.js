export const INSTITUTIONS = [
  {
    id: "ku", name: "جامعة الكويت", short: "KU", type: "gov", icon: "🎓",
    url: "https://www.ku.edu.kw", phone: "25360000",
    desc: "أول جامعة بحثية حكومية في الكويت، تأسست 1966",
    colleges: [
      { name: "كلية الطب", degree: "bsc", stream: "sci", url: "https://med.ku.edu.kw", conditions: { minScore: 97, english: "IELTS 5.5 أو TOEFL iBT 60" }, majors: ["بكالوريوس العلوم الطبية", "دكتور طبيب"] },
      { name: "كلية طب الأسنان", degree: "bsc", stream: "sci", url: "https://dentistry.ku.edu.kw", conditions: { minScore: 95, english: "IELTS 5.0 أو TOEFL iBT 55" }, majors: ["بكالوريوس العلوم الطبية الأساسية", "دكتور في طب الأسنان"] },
      { name: "كلية الصيدلة", degree: "bsc", stream: "sci", url: "https://pharm.ku.edu.kw", conditions: { minScore: 93, english: "IELTS 5.0 أو TOEFL iBT 55" }, majors: ["دكتور في الصيدلة"] },
      { name: "كلية الهندسة والبترول", degree: "bsc", stream: "sci", url: "https://eng.ku.edu.kw", conditions: { minScore: 85, english: "IELTS 4.5 أو TOEFL iBT 45" }, majors: ["الهندسة الكيميائية", "الهندسة المدنية", "هندسة البترول", "هندسة الكمبيوتر", "الهندسة الكهربائية", "هندسة صناعية ونظم إدارية"] },
      { name: "كلية العلوم", degree: "bsc", stream: "sci", url: "https://sci.ku.edu.kw", conditions: { minScore: 75, english: "IELTS 4.0 أو TOEFL iBT 40" }, majors: ["الفيزياء", "الكيمياء", "الرياضيات", "الإحصاء وبحوث العمليات", "علم الحاسوب", "الجيولوجيا", "علوم البحار", "علوم البيئة", "بيولوجيا الحيوان", "بيولوجيا النبات", "الكيمياء الحيوية", "الميكروبيولوجيا", "الرياضيات المالية", "الأدلة الجنائية"] },
      { name: "كلية العلوم الطبية المساعدة", degree: "bsc", stream: "sci", url: "https://ahss.ku.edu.kw", conditions: { minScore: 80, english: "IELTS 4.5 أو TOEFL iBT 45" }, majors: ["تكنولوجيا الأشعة التشخيصية", "تكنولوجيا الطب النووي", "العلاج الطبيعي", "العلاج المهني", "المعلوماتية الصحية", "علوم الأشعة"] },
      { name: "كلية العلوم الإدارية", degree: "bsc", stream: "both", url: "https://bsa.ku.edu.kw", conditions: { minScore: 70, english: "IELTS 4.0 أو TOEFL iBT 40" }, majors: ["المحاسبة", "التمويل والمنشآت المالية", "إدارة الأعمال", "التسويق", "الاقتصاد", "نظم المعلومات", "إدارة العمليات وسلسلة الإمداد", "الإدارة العامة"] },
      { name: "كلية الآداب", degree: "bsc", stream: "both", url: "https://arts.ku.edu.kw", conditions: { minScore: 65, english: null }, majors: ["اللغة العربية", "اللغة الإنجليزية", "اللغة الفرنسية وثقافاتها", "التاريخ", "الفلسفة", "الأدب المقارن", "الإعلام", "الآثار"] },
      { name: "كلية التربية", degree: "bsc", stream: "both", url: "https://education.ku.edu.kw", conditions: { minScore: 65, english: null }, majors: ["رياض الأطفال", "اللغة العربية - ابتدائي", "اللغة الإنجليزية - ابتدائي", "اللغة العربية - متوسط/ثانوي", "اللغة الإنجليزية - متوسط/ثانوي", "الرياضيات - متوسط/ثانوي", "العلوم - متوسط/ثانوي", "الفيزياء - متوسط/ثانوي", "الكيمياء - متوسط/ثانوي", "الإدارة والتخطيط التربوي", "علم النفس التربوي"] },
      { name: "كلية الحقوق", degree: "bsc", stream: "both", url: "https://law.ku.edu.kw", conditions: { minScore: 70, english: null }, majors: ["القانون الخاص", "القانون العام"] },
      { name: "كلية الشريعة والدراسات الإسلامية", degree: "bsc", stream: "both", url: "https://sharia.ku.edu.kw", conditions: { minScore: 65, english: null }, majors: ["الشريعة الإسلامية", "أصول الدين"] },
      { name: "كلية العلوم الاجتماعية", degree: "bsc", stream: "both", url: "https://socialsciences.ku.edu.kw", conditions: { minScore: 65, english: null }, majors: ["علم النفس", "علم الاجتماع", "الخدمة الاجتماعية", "الجغرافيا", "العلوم السياسية"] },
      { name: "كلية الصحة العامة", degree: "bsc", stream: "sci", url: "https://publichealth.ku.edu.kw", conditions: { minScore: 75, english: "IELTS 4.5 أو TOEFL iBT 45" }, majors: ["ممارسة الصحة العامة", "تنمية صحة المجتمع"] },
      { name: "كلية العمارة", degree: "bsc", stream: "both", url: "https://arch.ku.edu.kw", conditions: { minScore: 75, english: null, note: "يُشترط اجتياز اختبار الرسم" }, majors: ["العمارة", "العمارة الداخلية", "التصميم المرئي"] },
      { name: "كلية العلوم الحياتية", degree: "bsc", stream: "sci", url: "https://ls.ku.edu.kw", conditions: { minScore: 80, english: "IELTS 4.5 أو TOEFL iBT 45" }, majors: ["علم الوراثة", "التكنولوجيا الحيوية"] },
    ]
  },
  {
    id: "paaet", name: "الهيئة العامة للتعليم التطبيقي", short: "PAAET", type: "gov", icon: "🔧",
    url: "https://www.paaet.edu.kw", phone: "24811860",
    desc: "الجهة الحكومية للتعليم التطبيقي والتدريب المهني",
    colleges: [
      { name: "كلية التربية الأساسية", degree: "bsc", stream: "both", url: "https://www.paaet.edu.kw/boe", conditions: { minScore: 60, english: null }, majors: ["تكنولوجيا التعليم", "دراسات إسلامية", "اللغة الإنجليزية", "اللغة الفرنسية", "التربية الموسيقية", "التربية الفنية", "علوم المكتبات والمعلومات", "الرياضيات", "العلوم", "الكهرباء", "معلم حاسوب", "تربية خاصة - علوم", "تربية خاصة - رياضيات"] },
      { name: "كلية الدراسات التجارية", degree: "dip", stream: "both", url: "https://www.paaet.edu.kw/bcs", conditions: { minScore: 55, english: null }, majors: ["المحاسبة", "التأمين", "البنوك", "القانون", "الإدارة المالية", "التسويق", "نظم المعلومات الإدارية", "الإدارة اللوجستية", "إدارة الموارد البشرية", "الحاسب الآلي"] },
      { name: "كلية الدراسات التكنولوجية", degree: "bsc", stream: "sci", url: "https://www.paaet.edu.kw/cst", conditions: { minScore: 65, english: null }, majors: ["هندسة الحاسب", "هندسة الإلكترونيات والاتصالات", "هندسة الميكانيك", "هندسة الكيمياء", "هندسة الكهرباء", "تقنية المعلومات"] },
      { name: "كلية العلوم الصحية", degree: "bsc", stream: "sci", url: "https://www.paaet.edu.kw/hsc", conditions: { minScore: 70, english: null }, majors: ["العلاج الطبيعي", "تقنية المختبرات الطبية", "تقنية الأشعة", "البصريات والعدسات", "تقنية القلب والأوعية", "الأجهزة الطبية"] },
      { name: "كلية التمريض", degree: "bsc", stream: "sci", url: "https://www.paaet.edu.kw/nursing", conditions: { minScore: 70, english: null }, majors: ["التمريض"] },
      { name: "المعهد العالي للاتصالات والملاحة", degree: "dip", stream: "sci", url: "https://www.paaet.edu.kw/hican", conditions: { minScore: 70, english: null }, majors: ["الملاحة الجوية", "اتصالات الطيران", "الإلكترونيات", "تقنية المعلومات"] },
      { name: "المعهد العالي للطاقة", degree: "dip", stream: "sci", url: "https://www.paaet.edu.kw/hie", conditions: { minScore: 65, english: null }, majors: ["هندسة الطاقة الكهربائية", "هندسة الطاقة الميكانيكية", "تكنولوجيا البترول"] },
      { name: "المعهد العالي للخدمات الإدارية", degree: "dip", stream: "both", url: "https://www.paaet.edu.kw/hias", conditions: { minScore: 55, english: null }, majors: ["الإدارة والأعمال", "السكرتارية والحاسب", "المحاسبة"] },
      { name: "معهد التدريب المهني", degree: "dip", stream: "both", url: "https://www.paaet.edu.kw/vti", conditions: { minScore: 50, english: null, note: "الأولوية للدرجات العملية والتقنية" }, majors: ["السيارات", "الكهرباء والإلكترونيات", "الميكانيك الصناعي", "التبريد والتكييف", "تقنية المعلومات"] },
    ]
  },
  {
    id: "auk", name: "الجامعة الأمريكية في الكويت", short: "AUK", type: "pri", icon: "🏛️",
    url: "http://www.auk.edu.kw", phone: "1802040",
    desc: "جامعة خاصة تعتمد المنهج الأمريكي في التعليم العالي",
    colleges: [
      { name: "كلية الفنون والعلوم الإنسانية", degree: "bsc", stream: "both", url: "http://www.auk.edu.kw/cas", conditions: { minScore: 65, english: "IELTS 5.5 أو TOEFL iBT 71" }, majors: ["العلوم السياسية", "علم النفس", "اللغة الإنجليزية وآدابها", "التصميم الجرافيكي", "دراسات الاتصال والإعلام"] },
      { name: "كلية الأعمال والاقتصاد", degree: "bsc", stream: "both", url: "http://www.auk.edu.kw/cbe", conditions: { minScore: 65, english: "IELTS 5.5 أو TOEFL iBT 71" }, majors: ["إدارة الأعمال", "المحاسبة", "التمويل", "الاقتصاد", "التسويق"] },
      { name: "كلية الهندسة", degree: "bsc", stream: "sci", url: "http://www.auk.edu.kw/coe", conditions: { minScore: 70, english: "IELTS 5.5 أو TOEFL iBT 71" }, majors: ["الهندسة الكيميائية", "الهندسة الكهربائية", "الهندسة الميكانيكية", "هندسة الحاسب"] },
    ]
  },
  {
    id: "gust", name: "جامعة الخليج للعلوم والتكنولوجيا", short: "GUST", type: "pri", icon: "🔬",
    url: "http://www.gust.edu.kw", phone: "25307000",
    desc: "جامعة خاصة بالشراكة مع جامعة ميسوري الأمريكية",
    colleges: [
      { name: "كلية الأعمال والإدارة", degree: "bsc", stream: "both", url: "http://www.gust.edu.kw/coba", conditions: { minScore: 60, english: "IELTS 5.0 أو TOEFL iBT 61" }, majors: ["إدارة الأعمال", "المحاسبة", "التمويل", "التسويق", "ريادة الأعمال"] },
      { name: "كلية الفنون والعلوم", degree: "bsc", stream: "both", url: "http://www.gust.edu.kw/cas", conditions: { minScore: 60, english: "IELTS 5.0 أو TOEFL iBT 61" }, majors: ["الرياضيات والإحصاء", "علم النفس", "علوم الحاسب", "اللغة الإنجليزية وآدابها"] },
      { name: "كلية نظم المعلومات", degree: "bsc", stream: "sci", url: "http://www.gust.edu.kw/cis", conditions: { minScore: 65, english: "IELTS 5.0 أو TOEFL iBT 61" }, majors: ["نظم المعلومات الإدارية", "هندسة البرمجيات", "أمن المعلومات"] },
    ]
  },
  {
    id: "aum", name: "جامعة الشرق الأوسط الأمريكية", short: "AUM", type: "pri", icon: "🌍",
    url: "http://www.aum.edu.kw", phone: "22251400",
    desc: "جامعة خاصة تعتمد المنهج الأمريكي بكليات متعددة",
    colleges: [
      { name: "كلية الهندسة والتكنولوجيا", degree: "bsc", stream: "sci", url: "http://www.aum.edu.kw/engineering", conditions: { minScore: 65, english: "IELTS 5.0 أو TOEFL iBT 61" }, majors: ["الهندسة الكيميائية", "الهندسة المدنية", "الهندسة الكهربائية", "الهندسة الميكانيكية", "هندسة الحاسب", "هندسة البترول"] },
      { name: "كلية الأعمال والإدارة", degree: "bsc", stream: "both", url: "http://www.aum.edu.kw/business", conditions: { minScore: 60, english: "IELTS 5.0 أو TOEFL iBT 61" }, majors: ["إدارة الأعمال", "المحاسبة والتدقيق", "التسويق", "الإدارة المالية", "ريادة الأعمال والابتكار"] },
      { name: "كلية تقنية المعلومات", degree: "bsc", stream: "sci", url: "http://www.aum.edu.kw/it", conditions: { minScore: 65, english: "IELTS 5.0 أو TOEFL iBT 61" }, majors: ["تقنية المعلومات", "الأمن السيبراني", "علوم البيانات"] },
    ]
  },
  {
    id: "kilaw", name: "كلية القانون الكويتية العالمية", short: "KILAW", type: "pri", icon: "⚖️",
    url: "http://www.kilaw.edu.kw", phone: "22280157",
    desc: "كلية متخصصة في تعليم القانون على المستوى المحلي والدولي",
    colleges: [
      { name: "أقسام القانون", degree: "bsc", stream: "both", url: "http://www.kilaw.edu.kw/programs", conditions: { minScore: 65, english: null }, majors: ["القانون الخاص", "القانون العام", "القانون الدولي", "الشريعة والقانون"] },
    ]
  },
  {
    id: "ack", name: "الكلية الاسترالية في الكويت", short: "ACK", type: "pri", icon: "🦘",
    url: "http://www.ack.edu.kw", phone: "25376111",
    desc: "كلية خاصة تعتمد المناهج الاسترالية في التعليم التطبيقي",
    colleges: [
      { name: "كلية الهندسة والتكنولوجيا", degree: "bsc", stream: "sci", url: "http://www.ack.edu.kw/engineering", conditions: { minScore: 60, english: "IELTS 5.0 أو TOEFL iBT 61" }, majors: ["الهندسة الميكانيكية", "الهندسة الكهربائية", "الهندسة المدنية", "هندسة الحاسب وتقنية المعلومات"] },
      { name: "كلية إدارة الأعمال", degree: "bsc", stream: "both", url: "http://www.ack.edu.kw/business", conditions: { minScore: 55, english: "IELTS 4.5 أو TOEFL iBT 45" }, majors: ["إدارة الأعمال", "المحاسبة"] },
    ]
  },
  {
    id: "kcst", name: "كلية الكويت للعلوم والتكنولوجيا", short: "KCST", type: "pri", icon: "💡",
    url: "http://www.kcst.edu.kw", phone: "1810010",
    desc: "كلية تطبيقية متخصصة في العلوم والتكنولوجيا والهندسة",
    colleges: [
      { name: "الأقسام التكنولوجية", degree: "bsc", stream: "sci", url: "http://www.kcst.edu.kw/programs", conditions: { minScore: 60, english: null }, majors: ["هندسة الحاسب", "هندسة الاتصالات", "الإلكترونيات", "إدارة الأعمال"] },
    ]
  },
];

export const DATES = [
  { id: 1, title: "البعثات الخارجية", subtitle: "وزارة التعليم العالي — التسجيل مفتوح الآن", date: "14 يونيو – 7 يوليو 2026", urgency: "high", icon: "✈️", reg: "mohe.edu.kw" },
  { id: 2, title: "جامعة عبدالله السالم", subtitle: "استقبال طلبات التقديم", date: "2 – 15 يوليو 2026", urgency: "high", icon: "🎓", reg: "asu.edu.kw" },
  { id: 3, title: "جامعة الكويت", subtitle: "بوابة القبول الإلكتروني", date: "18 – 28 يوليو 2026", urgency: "med", icon: "🏛️", reg: "do.ku.edu.kw" },
  { id: 4, title: "بعثات الجامعات الخاصة", subtitle: "التسجيل لجامعات القطاع الخاص", date: "3 – 13 أغسطس 2026", urgency: "low", icon: "🏫", reg: "مواقع الجامعات مباشرة" },
  { id: 5, title: "الهيئة التطبيقية والتدريب", subtitle: "PAAET — كليات ومعاهد", date: "5 – 18 أغسطس 2026", urgency: "low", icon: "🔧", reg: "e.paaet.edu.kw" },
];

export const SCHOLARSHIPS = [
  { id: 1, country: "🇬🇧", name: "المملكة المتحدة", unis: "أكسفورد، كامبريدج، UCL وغيرها", status: "open", deadline: "30 يوليو 2025", fields: ["الطب", "الهندسة", "الأعمال", "القانون"] },
  { id: 2, country: "🇺🇸", name: "الولايات المتحدة", unis: "MIT، Harvard، Stanford وغيرها", status: "open", deadline: "15 أغسطس 2025", fields: ["الهندسة", "علوم الحاسب", "الأعمال", "العلوم"] },
  { id: 3, country: "🇦🇺", name: "أستراليا", unis: "جامعة ملبورن، ANU وغيرها", status: "open", deadline: "1 سبتمبر 2025", fields: ["الطب", "البيئة", "الهندسة"] },
  { id: 4, country: "🇩🇪", name: "ألمانيا", unis: "TU Munich، Heidelberg وغيرها", status: "study", deadline: "2026/2025", fields: ["الهندسة", "الفيزياء", "الكيمياء"] },
  { id: 5, country: "🇫🇷", name: "فرنسا", unis: "Sorbonne، Polytechnique وغيرها", status: "study", deadline: "2026/2025", fields: ["الآداب", "الهندسة", "الأعمال"] },
  { id: 6, country: "🇨🇦", name: "كندا", unis: "UBC، Toronto، McGill وغيرها", status: "upcoming", deadline: "أكتوبر 2025", fields: ["الطب", "الهندسة", "الأعمال"] },
];

export const APTITUDE_QUESTIONS = [
  // R – Realistic
  { id: 1,  text: "أحب إصلاح الأجهزة والعمل بالأدوات والمعدات", cat: "R" },
  { id: 2,  text: "أستمتع بالأعمال اليدوية والمشاريع التقنية العملية", cat: "R" },
  { id: 3,  text: "أفضّل العمل في بيئات هندسية أو مختبرية عملية", cat: "R" },
  { id: 4,  text: "أجد متعة في بناء الأشياء وتجميع المعدات", cat: "R" },
  // I – Investigative
  { id: 5,  text: "أحب التحليل والبحث في أسباب الظواهر وتفسيرها", cat: "I" },
  { id: 6,  text: "أستمتع بحل المسائل الرياضية والعلمية المعقدة", cat: "I" },
  { id: 7,  text: "أشعر بالفضول تجاه اكتشاف كيف تعمل الأشياء", cat: "I" },
  { id: 8,  text: "أقضي وقتاً في قراءة الكتب والمقالات العلمية", cat: "I" },
  // A – Artistic
  { id: 9,  text: "أعبّر عن نفسي من خلال الفن أو الكتابة أو التصميم", cat: "A" },
  { id: 10, text: "أستمتع بابتكار أفكار وأشياء جديدة وغير مألوفة", cat: "A" },
  { id: 11, text: "أفضّل العمل في بيئة مرنة تتيح الإبداع بدلاً من الروتين", cat: "A" },
  // S – Social
  { id: 12, text: "أجد معنى حقيقياً في مساعدة الآخرين ودعمهم", cat: "S" },
  { id: 13, text: "أستمتع بالتعليم والتدريب وتوجيه الآخرين", cat: "S" },
  { id: 14, text: "أهتم برفاهية المجتمع وأشارك في الأعمال التطوعية", cat: "S" },
  // E – Enterprising
  { id: 15, text: "أحب قيادة الفرق والتأثير في قرارات الآخرين", cat: "E" },
  { id: 16, text: "أستمتع بالتفاوض وإقناع الآخرين بأفكاري", cat: "E" },
  { id: 17, text: "أطمح لإدارة مشاريع وتحقيق أهداف تجارية وريادية", cat: "E" },
  // C – Conventional
  { id: 18, text: "أفضّل العمل وفق أنظمة وإجراءات محددة وواضحة", cat: "C" },
  { id: 19, text: "أستمتع بتنظيم البيانات والسجلات والملفات بدقة", cat: "C" },
  { id: 20, text: "أجيد العمل الدقيق المنظم الذي يتطلب الانتباه للتفاصيل", cat: "C" },
];

export const RIASEC_LABELS = { R: "Realistic", I: "Investigative", A: "Artistic", S: "Social", E: "Enterprising", C: "Conventional" };

export const APTITUDE_RESULTS = {
  R: { code: "R", title: "العملي التقني", emoji: "🔧", desc: "تميل نحو الأعمال العملية والتقنية. تفضل العمل بيديك وتجد متعة في حل المشكلات الهندسية والتقنية الملموسة. البيئة المثالية لك هي الورش والمختبرات والمواقع الهندسية.", recs: ["كلية الهندسة والبترول - جامعة الكويت", "كلية الدراسات التكنولوجية - PAAET", "كلية الهندسة والتكنولوجيا - AUM", "كلية الهندسة والتكنولوجيا - ACK"],
    collegeRefs: [{ instId: "ku", name: "كلية الهندسة والبترول" }, { instId: "paaet", name: "كلية الدراسات التكنولوجية" }, { instId: "aum", name: "كلية الهندسة والتكنولوجيا" }, { instId: "ack", name: "كلية الهندسة والتكنولوجيا" }] },
  I: { code: "I", title: "الباحث المحلل", emoji: "🔬", desc: "تتميز بالتفكير التحليلي والفضول العلمي. تحب البحث والتجريب وتسعى دائماً لفهم الأشياء بعمق. تنجذب للمسائل المعقدة التي تحتاج تفكيراً نقدياً.", recs: ["كلية العلوم - جامعة الكويت", "كلية الطب - جامعة الكويت", "كلية الصيدلة - جامعة الكويت", "كلية العلوم الحياتية - KU"],
    collegeRefs: [{ instId: "ku", name: "كلية العلوم" }, { instId: "ku", name: "كلية الطب" }, { instId: "ku", name: "كلية الصيدلة" }, { instId: "ku", name: "كلية العلوم الحياتية" }] },
  A: { code: "A", title: "المبدع الفني", emoji: "🎨", desc: "تمتلك روحاً إبداعية وتعبيرية. تنجذب نحو الفن والتصميم والأدب والإعلام. تزدهر في البيئات المرنة التي تتيح لك التعبير الحر والابتكار.", recs: ["كلية العمارة - جامعة الكويت", "كلية الآداب - جامعة الكويت", "كلية الفنون والعلوم الإنسانية - AUK", "كلية الفنون والعلوم - GUST"],
    collegeRefs: [{ instId: "ku", name: "كلية العمارة" }, { instId: "ku", name: "كلية الآداب" }, { instId: "auk", name: "كلية الفنون والعلوم الإنسانية" }, { instId: "gust", name: "كلية الفنون والعلوم" }] },
  S: { code: "S", title: "الاجتماعي المساعد", emoji: "🤝", desc: "لديك دافع قوي لمساعدة الآخرين والتأثير فيهم إيجاباً. بيئتك المثالية هي العمل مع الناس في مجالات التعليم والصحة والخدمة الاجتماعية.", recs: ["كلية التربية - جامعة الكويت", "كلية العلوم الاجتماعية - KU", "كلية التمريض - PAAET", "كلية التربية الأساسية - PAAET"],
    collegeRefs: [{ instId: "ku", name: "كلية التربية" }, { instId: "ku", name: "كلية العلوم الاجتماعية" }, { instId: "paaet", name: "كلية التمريض" }, { instId: "paaet", name: "كلية التربية الأساسية" }] },
  E: { code: "E", title: "القائد الريادي", emoji: "📊", desc: "تمتلك قدرات قيادية وإقناعية قوية. تنجذب نحو الأعمال وريادة المشاريع وتحب التأثير في الآخرين وتحقيق الأهداف التجارية.", recs: ["كلية العلوم الإدارية - جامعة الكويت", "كلية الأعمال والاقتصاد - AUK", "كلية الأعمال والإدارة - GUST", "كلية الحقوق - جامعة الكويت"],
    collegeRefs: [{ instId: "ku", name: "كلية العلوم الإدارية" }, { instId: "auk", name: "كلية الأعمال والاقتصاد" }, { instId: "gust", name: "كلية الأعمال والإدارة" }, { instId: "ku", name: "كلية الحقوق" }] },
  C: { code: "C", title: "المنظم الدقيق", emoji: "📋", desc: "تتميز بالدقة والتنظيم والانتباه للتفاصيل. تنجح في البيئات المنظمة وتجيد العمل مع الأرقام والبيانات والأنظمة والإجراءات الواضحة.", recs: ["المحاسبة / نظم المعلومات - كلية العلوم الإدارية KU", "كلية الدراسات التجارية - PAAET", "كلية الأعمال والإدارة - AUM", "KILAW - كلية القانون الكويتية العالمية"],
    collegeRefs: [{ instId: "ku", name: "كلية العلوم الإدارية" }, { instId: "paaet", name: "كلية الدراسات التجارية" }, { instId: "aum", name: "كلية الأعمال والإدارة" }, { instId: "kilaw", name: "أقسام القانون" }] },
};

// ─── GPA DATA ────────────────────────────────────────────────────────────────

export const SUBJECTS = {
  sci: [
    { id: "arabic",   label: "اللغة العربية" },
    { id: "english",  label: "اللغة الإنجليزية" },
    { id: "math",     label: "الرياضيات" },
    { id: "physics",  label: "الفيزياء" },
    { id: "chem",     label: "الكيمياء" },
    { id: "bio",      label: "الأحياء" },
    { id: "islamic",  label: "التربية الإسلامية" },
    { id: "social",   label: "الدراسات الاجتماعية" },
  ],
  arts: [
    { id: "arabic",   label: "اللغة العربية" },
    { id: "english",  label: "اللغة الإنجليزية" },
    { id: "math",     label: "الرياضيات" },
    { id: "history",  label: "التاريخ" },
    { id: "geo",      label: "الجغرافيا" },
    { id: "islamic",  label: "التربية الإسلامية" },
    { id: "social",   label: "الدراسات الاجتماعية" },
    { id: "econ",     label: "الاقتصاد" },
  ],
};

export function toGPA(pct) {
  if (pct >= 90) return 4.0;
  if (pct >= 85) return 3.7;
  if (pct >= 80) return 3.3;
  if (pct >= 75) return 3.0;
  if (pct >= 70) return 2.7;
  if (pct >= 65) return 2.3;
  if (pct >= 60) return 2.0;
  if (pct >= 55) return 1.7;
  if (pct >= 50) return 1.3;
  if (pct >= 45) return 1.0;
  return 0.0;
}

export function gradeLabel(pct) {
  if (pct >= 90) return "ممتاز";
  if (pct >= 80) return "جيد جداً";
  if (pct >= 70) return "جيد";
  if (pct >= 60) return "مقبول";
  return "دون المستوى";
}
