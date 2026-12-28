import { makeGuide } from './guideHelpers';

const BURNS_BASE_WHAT_NOT = {
  en: [
    'Do NOT apply ice or ice-cold water directly (causes further tissue damage and hypothermia).',
    'Do NOT apply butter, oil, toothpaste, flour, coffee, or unprescribed creams to fresh burns.',
    'Do NOT pull off clothing or synthetic fabric that is stuck or melted onto the skin.',
    'Do NOT pop or drain blisters — intact skin protects against infection.'
  ],
  ar: [
    'لا تضع الثلج أو الماء المثلج مباشرة على الحرق (يسبب تلفاً إضافياً للأنسجة).',
    'لا تضع الزبدة أو الزيت أو معجون الأسنان أو الدقيق أو القهوة أو كريمات غير موصوفة.',
    'لا تنزع الملابس أو الأقمشة الصناعية الملتصقة أو المنصهرة بالجلد أبداً.',
    'لا تفتح الفقاعات الجلدية — الجلد السليم يحمي من العدوى.'
  ]
};

const BURNS_STANDARD_AFTERCARE = {
  monitor: {
    en: 'Watch for increasing redness, swelling, pus, foul odor, fever, or worsening pain over the next 48–72 hours.',
    ar: 'راقب زيادة الاحمرار أو التورم أو وجود صديد أو رائحة كريهة أو حمى أو ازدياد الألم خلال 48–72 ساعة.'
  },
  complications: {
    en: 'Secondary bacterial infection, dehydration/shock in larger burns, scarring, or delayed airway swelling if smoke was inhaled.',
    ar: 'العدوى البكتيرية، أو الجفاف والصدمة في الحروق الكبيرة، أو التندب، أو تورم مجرى الهواء المتأخر عند استنشاق الدخان.'
  },
  evaluation: {
    en: 'Seek medical evaluation for burns larger than the palm of the victim’s hand, deep burns, or burns on face, hands, feet, joints, or genitals.',
    ar: 'اطلب تقييماً طبياً للحروق الأكبر من كف يد المصاب، أو الحروق العميقة، أو حروق الوجه واليدين والقدمين والمفاصل.'
  },
  tellResponders: {
    en: 'Source of burn (water, oil, flame, chemical, electricity), time of injury, cooling duration, and whether smoke was inhaled.',
    ar: 'مصدر الحرق (ماء، زيت، لهب، كيماويات، كهرباء)، وقت الإصابة، مدة التبريد، وهل تم استنشاق دخان.'
  }
};

export const CAT_A_GUIDES = [
  makeGuide({
    id: 'burns-minor',
    categoryId: 'A',
    title: { en: 'Minor Burns', ar: 'الحروق البسيطة' },
    summary: {
      en: 'Small, superficial red burns smaller than the person’s palm without deep blistering.',
      ar: 'حروق سطحية صغيرة حمراء أصغر من كف يد المصاب دون تقرحات عميقة.'
    },
    severity: 'moderate',
    keywords: ['minor burn', 'small burn', 'red skin', 'حرق بسيط', 'حرق خفيف'],
    warningSigns: {
      en: ['Redness and mild swelling', 'Painful to touch', 'No charred or white leathery skin'],
      ar: ['احمرار وتورم خفيف', 'ألم عند اللمس', 'عدم وجود جلد متفحم أو أبيض شمعي']
    },
    doThisNow: {
      en: 'Cool the burn under cool (not ice-cold) running tap water for at least 20 minutes.',
      ar: 'برّد الحرق تحت ماء جارٍ بارد (وليس مثلجاً) لمدة لا تقل عن 20 دقيقة.'
    },
    steps: [
      { action: { en: 'Stop the burning process', ar: 'أوقف مصدر الحرق' }, detail: { en: 'Move safely away from the heat source.', ar: 'ابتعد بأمان عن مصدر الحرارة.' }, illustration: 'burn-cool' },
      { action: { en: 'Cool with running water for 20 minutes', ar: 'برّد بالماء الجاري 20 دقيقة' }, detail: { en: 'Use cool or lukewarm running water (15–20°C). Keep the rest of the body warm.', ar: 'استخدم ماءً جارياً فاتراً إلى بارد، وحافظ على دفء باقي الجسم.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove tight items gently', ar: 'انزع الإكسسوارات الضيقة برفق' }, detail: { en: 'Remove rings, watches, or bracelets near the burn before swelling starts, unless stuck to skin.', ar: 'انزع الخواتم والساعات قبل حدوث التورم ما لم تكن ملتصقة بالجلد.' } },
      { action: { en: 'Cover loosely', ar: 'غطِّ الحرق برفق' }, detail: { en: 'Cover lengthwise with clean cling film or a sterile non-fluffy dressing.', ar: 'غطِّه بغلاف بلاستيكي نظيف بشكل طولي أو ضمادة معقمة غير وبرية.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Burn is larger than the victim’s palm', 'Involves face, hands, feet, joints, or genitals', 'Victim is an infant, young child, or elderly'],
      ar: ['إذا كان الحرق أكبر من كف يد المصاب', 'إذا شمل الوجه أو اليدين أو القدمين أو المفاصل', 'إذا كان المصاب رضيعاً أو طفلاً صغيراً أو مسناً']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-superficial',
    categoryId: 'A',
    title: { en: 'Superficial Burns', ar: 'الحروق السطحية' },
    summary: {
      en: 'Burns affecting only the outer epidermis layer, causing redness and tenderness without blisters.',
      ar: 'حروق تصيب الطبقة الخارجية للجلد فقط مسببة احمراراً وألماً دون فقاعات.'
    },
    severity: 'moderate',
    keywords: ['superficial burn', 'epidermis', 'sunburn', 'حرق سطحي', 'حروق الشمس'],
    warningSigns: {
      en: ['Dry, red skin that blanches when pressed', 'No blisters', 'Local pain and warmth'],
      ar: ['جلد جاف وأحمر يبيض عند الضغط', 'بدون فقاعات', 'ألم وسخونة موضعية']
    },
    doThisNow: {
      en: 'Hold the affected area under cool running water for 20 minutes to stop heat penetration.',
      ar: 'ضع المنطقة المصابة تحت ماء جارٍ بارد لمدة 20 دقيقة لوقف تغلغل الحرارة.'
    },
    steps: [
      { action: { en: 'Cool for 20 minutes', ar: 'تبريد لمدة 20 دقيقة' }, detail: { en: 'Run cool tap water gently over the area.', ar: 'مرّر ماء الصنبور البارد برفق على المنطقة.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove jewelry nearby', ar: 'إزالة المجوهرات القريبة' }, detail: { en: 'Take off watches or rings before mild swelling develops.', ar: 'اخلع الساعات والخواتم قبل التورم.' } },
      { action: { en: 'Protect and soothe', ar: 'الحماية والترطيب الآمن' }, detail: { en: 'After full cooling, apply a clean non-adherent cover or plain aloe/moisturizer only if skin is intact.', ar: 'بعد التبريد الكامل فقط، يمكن تغطيته بضمادة غير لاصقة أو مرطب لطيف إذا كان الجلد سليماً.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Covers a large body area', 'Accompanied by fever, chills, or dizziness', 'Blisters begin forming over sensitive areas'],
      ar: ['إذا غطى مساحة واسعة من الجسم', 'إذا صاحبه حمى أو قشعريرة أو دوخة', 'إذا بدأت فقاعات بالظهور في مناطق حساسة']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-partial-thickness',
    categoryId: 'A',
    title: { en: 'Partial-Thickness Burns', ar: 'الحروق جزئية السماكة' },
    summary: {
      en: 'Burns extending into the dermis layer, characterized by painful blisters and wet-looking pink/red skin.',
      ar: 'حروق تمتد إلى طبقة الأدمة وتتميز بظهور فقاعات مؤلمة وجلد رطب أحمر أو وردي.'
    },
    severity: 'urgent',
    keywords: ['partial thickness', 'blister', 'dermis', 'حرق جزئي السماكة', 'فقاعات الحرق'],
    warningSigns: {
      en: ['Fluid-filled blisters', 'Intense pain', 'Moist, shiny red or mottled pink skin'],
      ar: ['فقاعات مملوءة بسائل', 'ألم شديد', 'جلد رطب لامع أحمر أو وردي مبرقش']
    },
    doThisNow: {
      en: 'Cool immediately with cool running water for 20 minutes and do NOT pop any blisters.',
      ar: 'برّد فوراً بماء جارٍ بارد لمدة 20 دقيقة ولا تفتح الفقاعات أبداً.'
    },
    steps: [
      { action: { en: 'Cool for 20 minutes', ar: 'برّد 20 دقيقة' }, detail: { en: 'Keep cool running water flowing over the burn. Avoid chilling the person.', ar: 'استمر في تمرير الماء البارد دون تبريد باقي جسم المصاب.' }, illustration: 'burn-cool' },
      { action: { en: 'Leave blisters intact', ar: 'اترك الفقاعات سليمة' }, detail: { en: 'Intact blisters act as a natural sterile dressing.', ar: 'الفقاعات السليمة تعمل كغطاء معقم طبيعي.' } },
      { action: { en: 'Cover with cling film', ar: 'غطِّ بغلاف بلاستيكي نظيف' }, detail: { en: 'Lay clean plastic wrap lengthwise (do not wrap tightly) or use a sterile non-stick pad.', ar: 'ضع الغلاف البلاستيكي طولياً دون لف مشدود أو استخدم شاشاً غير لاصق.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Burn is larger than 3 inches / victim’s palm', 'Located on face, hands, feet, groin, or major joints', 'Severe pain or signs of shock'],
      ar: ['الحرق أكبر من كف يد المصاب', 'في الوجه أو اليدين أو القدمين أو المفاصل', 'ألم شديد أو علامات صدمة']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-full-thickness',
    categoryId: 'A',
    title: { en: 'Full-Thickness Burns', ar: 'الحروق كاملة السماكة' },
    summary: {
      en: 'Severe deep burns destroying all skin layers; may appear white, waxy, brown, or charred and feel painless due to nerve damage.',
      ar: 'حروق عميقة شديدة تدمر كل طبقات الجلد؛ قد تبدو بيضاء أو شمعية أو متفحمة وقد لا يشعر المصاب بألم لتلف الأعصاب.'
    },
    severity: 'critical',
    keywords: ['full thickness', 'charred skin', 'white leathery', 'deep burn', 'حرق كامل السماكة', 'تفحم الجلد'],
    warningSigns: {
      en: ['White, waxy, brown, or black charred skin', 'Little or no pain in the center (nerve destruction)', 'Signs of shock: pale, cold, rapid breathing'],
      ar: ['جلد أبيض شمعي أو بني أو أسود متفحم', 'انعدام أو قلة الألم في المركز لتلف الأعصاب', 'علامات الصدمة: شحوب، برودة، تنفس سريع']
    },
    doThisNow: {
      en: 'Call Emergency Services immediately. Cool briefly if safe, cover loosely with clean dry/sterile cloth or cling film, and treat for shock.',
      ar: 'اتصل بالإسعاف فوراً. برّد المنطقة برفق إن أمكن دون تأخير، وغطِّها بغطاء معقم نظيف وعالج المصاب من الصدمة.'
    },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالطوارئ فوراً' }, detail: { en: 'Full-thickness burns always require urgent hospital care.', ar: 'الحروق كاملة السماكة تتطلب دائماً رعاية مستشفى عاجلة.' } },
      { action: { en: 'Ensure scene safety & cool', ar: 'تأكد من الأمان وبرّد الحرق' }, detail: { en: 'Cool with cool running water for up to 20 minutes while keeping the victim warm to prevent hypothermia.', ar: 'برّد بالماء الجاري حتى 20 دقيقة مع تدفئة باقي الجسم.' }, illustration: 'burn-cool' },
      { action: { en: 'Do NOT remove stuck clothing', ar: 'لا تنزع الملابس الملتصقة' }, detail: { en: 'Cut around adherent fabric; leave melted material in place.', ar: 'اقطع حول القماش الملتصق واترك الجزء المنصهر في مكانه.' } },
      { action: { en: 'Cover loosely & monitor breathing', ar: 'غطِّ برفق وراقب التنفس' }, detail: { en: 'Use clean cling film or sterile non-fluffy dressing. Watch for shock or airway swelling.', ar: 'استخدم غلافاً بلاستيكياً نظيفاً وراقب التنفس والصدمة.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Always call emergency services immediately for any suspected full-thickness burn.'],
      ar: ['اتصل بالإسعاف فوراً في جميع حالات الحروق كاملة السماكة.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-first-degree',
    categoryId: 'A',
    title: { en: 'First-Degree Burns', ar: 'حروق الدرجة الأولى' },
    summary: {
      en: 'Mild outer-layer burn causing redness, dryness, and soreness without blistering.',
      ar: 'حرق خفيف في الطبقة السطحية يسبب احمراراً وألماً خفيفاً دون فقاعات.'
    },
    severity: 'moderate',
    keywords: ['first degree burn', '1st degree', 'حرق درجة أولى'],
    warningSigns: {
      en: ['Red, dry skin', 'Mild swelling and tenderness', 'No blisters'],
      ar: ['جلد أحمر جاف', 'تورم وألم خفيف', 'عدم وجود فقاعات']
    },
    doThisNow: {
      en: 'Cool under cool running water for 20 minutes.',
      ar: 'برّد المنطقة تحت ماء جارٍ بارد لمدة 20 دقيقة.'
    },
    steps: [
      { action: { en: 'Cool with running water', ar: 'تبريد بالماء الجاري' }, detail: { en: 'Run cool water over the burn for 20 minutes.', ar: 'مرر ماءً بارداً لمدة 20 دقيقة.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove tight items', ar: 'إزالة الخواتم والساعات' }, detail: { en: 'Remove rings or tight sleeves gently.', ar: 'انزع الخواتم أو الملابس الضيقة برفق.' } },
      { action: { en: 'Keep clean and protected', ar: 'حافظ على النظافة والحماية' }, detail: { en: 'Cover lightly with a clean dry dressing if rubbing against clothes.', ar: 'غطِّه بضمادة جافة نظيفة إذا كان يحتك بالملابس.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Covers a large area', 'Involves an infant or frail older adult', 'Shows signs of deeper blistering'],
      ar: ['يغطي مساحة كبيرة', 'يصيب رضيعاً أو مسناً', 'تظهر فقاعات عميقة']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-second-degree',
    categoryId: 'A',
    title: { en: 'Second-Degree Burns', ar: 'حروق الدرجة الثانية' },
    summary: {
      en: 'Deep partial-skin burn with blisters, severe pain, and swollen red/pink tissue.',
      ar: 'حرق يصل للأدمة مع فقاعات وألم شديد وتورم واحمرار.'
    },
    severity: 'urgent',
    keywords: ['second degree burn', '2nd degree', 'blisters', 'حرق درجة ثانية'],
    warningSigns: {
      en: ['Blisters and weeping fluid', 'Severe pain', 'Swelling and blotchy redness'],
      ar: ['فقاعات وسوائل', 'ألم حاد', 'تورم واحمرار مبرقش']
    },
    doThisNow: {
      en: 'Cool under cool running water for 20 minutes. Keep all blisters intact.',
      ar: 'برّد بماء جارٍ بارد 20 دقيقة وحافظ على الفقاعات سليمة دون فتحها.'
    },
    steps: [
      { action: { en: 'Cool for 20 minutes', ar: 'تبريد 20 دقيقة' }, detail: { en: 'Use cool running water; never ice.', ar: 'استخدم ماءً جارياً بارداً وتجنب الثلج.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove jewelry before swelling', ar: 'انزع المجوهرات قبل التورم' }, detail: { en: 'Gently remove rings, watches, or belts near the burn.', ar: 'انزع الخواتم والساعات والأحزمة القريبة.' } },
      { action: { en: 'Cover with sterile non-stick wrap', ar: 'غطِّ بضمادة غير لاصقة' }, detail: { en: 'Use clean cling film laid lengthwise or sterile non-adherent gauze.', ar: 'استخدم غلافاً بلاستيكياً نظيفاً طولياً أو شاشاً غير لاصق.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Larger than the palm of the hand', 'On face, hands, feet, joints, or genitals', 'Victim is a child or elderly'],
      ar: ['أكبر من كف اليد', 'على الوجه أو اليدين أو القدمين أو المفاصل', 'المصاب طفل أو مسن']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-third-degree',
    categoryId: 'A',
    title: { en: 'Third-Degree Burns', ar: 'حروق الدرجة الثالثة' },
    summary: {
      en: 'Life-threatening deep burn through all skin layers into fat or muscle.',
      ar: 'حرق عميق خطير يخترق كل طبقات الجلد وقد يصل للدهون أو العضلات.'
    },
    severity: 'critical',
    keywords: ['third degree burn', '3rd degree', 'charred', 'حرق درجة ثالثة'],
    warningSigns: {
      en: ['Dry, leathery, white, brown, or black skin', 'Numbness in burned center', 'Possible shock or breathing trouble'],
      ar: ['جلد جاف جلدي أبيض أو بني أو أسود', 'تنميل في مركز الحرق', 'احتمال صدمة أو صعوبة تنفس']
    },
    doThisNow: {
      en: 'Call Emergency Services immediately. Do NOT remove stuck clothes. Cover loosely with clean dry/sterile wrap.',
      ar: 'اتصل بالإسعاف فوراً. لا تنزع الملابس الملتصقة. غطِّ المنطقة بغطاء معقم نظيف.'
    },
    steps: [
      { action: { en: 'Call Emergency Services now', ar: 'اتصل بالطوارئ الآن' }, detail: { en: 'Immediate hospital trauma/burn care is mandatory.', ar: 'الرعاية الطبية الفورية في المستشفى إلزامية.' } },
      { action: { en: 'Stop burning & cool safely', ar: 'أوقف الحرق وبرّد بأمان' }, detail: { en: 'Cool gently if fresh, without delaying ambulance or chilling the person.', ar: 'برّد برفق إذا كان حديثاً دون تأخير الإسعاف.' }, illustration: 'burn-cool' },
      { action: { en: 'Cover loosely & treat for shock', ar: 'غطِّ برفق وعالج الصدمة' }, detail: { en: 'Lay victim flat, keep warm with a blanket over unburned areas, and monitor breathing.', ar: 'أرح المصاب أفقياً ودفئ المناطق السليمة وراقب التنفس.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Every third-degree burn is an immediate medical emergency — call now.'],
      ar: ['كل حرق من الدرجة الثالثة هو حالة طوارئ فورية — اتصل الآن.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-hot-water-scalds',
    categoryId: 'A',
    title: { en: 'Hot Water Scalds', ar: 'حروق المياه الساخنة' },
    summary: {
      en: 'Scald injuries from boiling water, tea, coffee, or hot bathwater.',
      ar: 'إصابات السمط الناتجة عن الماء المغلي أو الشاي أو القهوة أو ماء الاستحمام الساخن.'
    },
    severity: 'urgent',
    keywords: ['boiling water', 'hot water', 'scald', 'tea', 'coffee', 'kettle', 'ماء مغلي', 'شاي ساخن', 'سمط'],
    warningSigns: {
      en: ['Rapid redness and blistering', 'Severe stinging pain', 'Wet, hot clothing holding heat against skin'],
      ar: ['احمرار سريع وفقاعات', 'ألم لاذع شديد', 'ملابس مبللة تحتفظ بالحرارة على الجلد']
    },
    doThisNow: {
      en: 'Cool immediately under cool running water for 20 minutes while carefully removing wet clothing that is NOT stuck to skin.',
      ar: 'برّد فوراً تحت ماء جارٍ بارد لمدة 20 دقيقة مع إزالة الملابس المبللة غير الملتصقة بالجلد بحذر.'
    },
    steps: [
      { action: { en: 'Cool under running water for 20 min', ar: 'تبريد بالماء الجاري 20 دقيقة' }, detail: { en: 'Start cooling immediately — even over clothing first, to stop heat retention.', ar: 'ابدأ التبريد فوراً حتى فوق الملابس أولاً لوقف الحرارة.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove wet, non-stuck clothing', ar: 'انزع الملابس المبللة غير الملتصقة' }, detail: { en: 'Wet fabric traps scalding heat. Remove gently unless stuck to skin.', ar: 'القماش المبلل يحبس الحرارة. انزعه برفق ما لم يلتصق.' } },
      { action: { en: 'Remove rings & watches', ar: 'انزع الخواتم والساعات' }, detail: { en: 'Take off tight accessories before swelling.', ar: 'اخلع الإكسسوارات الضيقة قبل التورم.' } },
      { action: { en: 'Cover with cling film', ar: 'غطِّ بغلاف بلاستيكي نظيف' }, detail: { en: 'Apply clean plastic wrap lengthwise without squeezing.', ar: 'ضع الغلاف طولياً دون شد.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Scald covers larger than victim’s palm', 'Victim is a baby or child', 'Involves face, hands, feet, or genitals'],
      ar: ['أكبر من كف اليد', 'المصاب طفل أو رضيع', 'يشمل الوجه أو اليدين أو القدمين']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-steam',
    categoryId: 'A',
    title: { en: 'Steam Burns', ar: 'حروق البخار' },
    summary: {
      en: 'Deep thermal scalds from pressurized steam (kettles, pressure cookers, radiators).',
      ar: 'حروق حرارية عميقة من البخار المضغوط (الغلايات، قدور الضغط، مبردات السيارات).'
    },
    severity: 'urgent',
    keywords: ['steam burn', 'pressure cooker', 'radiator', 'بخار', 'قدر الضغط'],
    warningSigns: {
      en: ['Deep blistering despite brief contact', 'Face or airway irritation if steam was inhaled', 'Hoarseness or coughing'],
      ar: ['فقاعات عميقة رغم قصر التلامس', 'تهيج الوجه أو مجرى الهواء عند استنشاق البخار', 'بحة في الصوت أو سعال']
    },
    doThisNow: {
      en: 'Move away from the steam source and cool the skin under cool running water for 20 minutes.',
      ar: 'ابتعد عن مصدر البخار وبرّد الجلد تحت ماء جارٍ بارد لمدة 20 دقيقة.'
    },
    steps: [
      { action: { en: 'Move clear of steam', ar: 'ابتعد عن البخار' }, detail: { en: 'Turn off heat/appliance only if safe.', ar: 'أغلق مصدر الحرارة إن كان آمناً.' } },
      { action: { en: 'Cool for 20 minutes', ar: 'برّد 20 دقيقة' }, detail: { en: 'Use cool running water continuously.', ar: 'استخدم ماءً جارياً بارداً باستمرار.' }, illustration: 'burn-cool' },
      { action: { en: 'Check breathing', ar: 'افحص التنفس' }, detail: { en: 'If steam was inhaled and voice is hoarse or breathing is noisy, call emergency services immediately.', ar: 'إذا استُنشق البخار وظهر سعال أو بحة صوت، اتصل بالإسعاف فوراً.' } },
      { action: { en: 'Cover loosely', ar: 'غطِّ برفق' }, detail: { en: 'Use clean cling film or sterile non-stick dressing.', ar: 'استخدم غلافاً بلاستيكياً نظيفاً أو شاشاً غير لاصق.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Any steam inhalation or facial burn', 'Burn larger than victim’s palm', 'Deep white/charred patches'],
      ar: ['أي استنشاق للبخار أو حرق بالوجه', 'حرق أكبر من كف اليد', 'بقع بيضاء أو متفحمة']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-hot-oil-grease',
    categoryId: 'A',
    title: { en: 'Hot Oil & Grease Burns', ar: 'حروق الزيت الساخن والشحوم' },
    summary: {
      en: 'High-temperature burns from cooking oil or grease, which clings to skin and burns deeper than boiling water.',
      ar: 'حروق عالية الحرارة من زيت القلي أو الشحوم التي تلتصق بالجلد وتسبب حروقاً أعمق من الماء.'
    },
    severity: 'urgent',
    keywords: ['hot oil', 'grease', 'frying pan', 'oil splatter', 'oil on hand', 'زيت ساخن', 'زيت قلي', 'طاسة'],
    warningSigns: {
      en: ['Rapid, deep blistering', 'Severe throbbing pain', 'Oil residue on skin or clothes'],
      ar: ['فقاعات سريعة وعميقة', 'ألم نابض شديد', 'بقايا زيت على الجلد أو الملابس']
    },
    doThisNow: {
      en: 'Cool immediately under cool running water for a full 20 minutes to flush and cool the clinging oil.',
      ar: 'برّد فوراً تحت ماء جارٍ بارد لمدة 20 دقيقة كاملة لتبريد وإزالة حرارة الزيت الملتصق.'
    },
    steps: [
      { action: { en: 'Cool under running water 20 min', ar: 'تبريد بالماء الجاري 20 دقيقة' }, detail: { en: 'Running water dissipates the trapped heat of hot oil. Do NOT scrub the skin.', ar: 'الماء الجاري يبدد حرارة الزيت العالق. لا تفرك الجلد.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove oil-soaked clothes if not stuck', ar: 'انزع الملابس الملطخة بالزيت إذا لم تلتصق' }, detail: { en: 'Carefully remove rings and non-adherent clothing.', ar: 'انزع الخواتم والملابس غير الملتصقة بحذر.' } },
      { action: { en: 'Cover with clean cling film', ar: 'غطِّ بغلاف بلاستيكي نظيف' }, detail: { en: 'Protect blisters from bursting; do not apply flour, butter, or toothpaste.', ar: 'احمِ الفقاعات ولا تضع دقيقاً أو زبدة أو معجون أسنان.' } }
    ],
    whatNotToDo: [
      ...BURNS_BASE_WHAT_NOT.en,
      'Do NOT pour water onto a burning oil pan — smother flames with a metal lid or fire blanket.'
    ].reduce((acc, _, i) => acc, {
      en: [
        ...BURNS_BASE_WHAT_NOT.en,
        'Do NOT pour water onto a burning oil pan — smother pan flames with a metal lid or fire blanket.'
      ],
      ar: [
        ...BURNS_BASE_WHAT_NOT.ar,
        'لا تصب الماء على مقلاة زيت مشتعلة — اخمد اللهب بغطاء معدني أو بطانية حريق.'
      ]
    }),
    whenToCall: {
      en: ['Oil burn on face, hands, eyes, or larger than palm', 'Deep white or charred areas', 'Child or elderly victim'],
      ar: ['حرق بالزيت على الوجه أو اليدين أو العين أو أكبر من كف اليد', 'مناطق بيضاء أو متفحمة', 'المصاب طفل أو مسن']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-flame',
    categoryId: 'A',
    title: { en: 'Flame Burns', ar: 'حروق اللهب المباشر' },
    summary: {
      en: 'Direct fire burns often accompanied by deep tissue damage and potential smoke inhalation.',
      ar: 'حروق ناتجة عن النار المباشرة وغالباً ما تصاحبها إصابات عميقة واحتمال استنشاق الدخان.'
    },
    severity: 'critical',
    keywords: ['flame burn', 'fire burn', 'open fire', 'حرق لهب', 'نار'],
    warningSigns: {
      en: ['Deep blisters or charred skin', 'Singed nasal hair or soot around mouth', 'Breathing difficulty'],
      ar: ['فقاعات عميقة أو جلد متفحم', 'احتراق شعر الأنف أو سناج حول الفم', 'صعوبة في التنفس']
    },
    doThisNow: {
      en: 'Extinguish flames safely, call Emergency Services for serious burns, and cool with running water for 20 minutes.',
      ar: 'أطفئ اللهب بأمان، اتصل بالإسعاف للحروق الشديدة، وبرّد بالماء الجاري 20 دقيقة.'
    },
    steps: [
      { action: { en: 'Extinguish & move to fresh air', ar: 'أطفئ النار وانتقل لهواء نقي' }, detail: { en: 'Ensure fire is out and scene is safe.', ar: 'تأكد من إطفاء النار وأمان المكان.' } },
      { action: { en: 'Cool with running water 20 min', ar: 'تبريد بالماء الجاري 20 دقيقة' }, detail: { en: 'Cool burned areas while keeping unburned body warm.', ar: 'برّد الحروق مع تدفئة باقي الجسم.' }, illustration: 'burn-cool' },
      { action: { en: 'Leave melted fabric in place', ar: 'اترك القماش المنصهر مكانه' }, detail: { en: 'Never pull adherent clothing off skin.', ar: 'لا تسحب الملابس الملتصقة بالجلد أبداً.' } },
      { action: { en: 'Cover loosely & watch airway', ar: 'غطِّ برفق وراقب التنفس' }, detail: { en: 'Use sterile dressing/cling film and monitor breathing continuously.', ar: 'استخدم غلافاً نظيفاً وراقب التنفس باستمرار.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Any flame burn larger than a coin/palm, deep burn, or any sign of smoke inhalation.'],
      ar: ['أي حرق لهب عميق أو أكبر من كف اليد أو مع علامات استنشاق الدخان.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-chemical',
    categoryId: 'A',
    title: { en: 'Chemical Burns', ar: 'الحروق الكيميائية' },
    summary: {
      en: 'Skin damage caused by corrosive acids, alkalis, bleach, drain cleaners, or industrial solvents.',
      ar: 'تلف الجلد بسبب الأحماض أو القلويات الحارقة أو المبيضات أو منظفات الصرف.'
    },
    severity: 'critical',
    keywords: ['chemical burn', 'acid burn', 'alkali', 'bleach burn', 'حرق كيميائي', 'حمض', 'مادة كاوية'],
    warningSigns: {
      en: ['Ongoing burning pain even after contact ends', 'Discolored, blistered, or peeling skin', 'Chemical odor or container nearby'],
      ar: ['ألم حارق مستمر', 'تغير لون الجلد أو تقشره', 'رائحة كيميائية أو عبوة قريبة']
    },
    doThisNow: {
      en: 'Brush off any dry powder first, then flush continuously with cool running water for at least 20–30 minutes.',
      ar: 'انفض أي مسحوق جاف أولاً، ثم اغسل بماء جارٍ بارد باستمرار لمدة 20–30 دقيقة على الأقل.'
    },
    steps: [
      { action: { en: 'Protect yourself first', ar: 'احمِ نفسك أولاً' }, detail: { en: 'Wear gloves if available; avoid touching the chemical.', ar: 'ارتدِ قفازات إن توفرت وتجنب ملامسة المادة.' } },
      { action: { en: 'Brush dry chemicals off', ar: 'انفض المواد الجافة أولاً' }, detail: { en: 'If dry powder (like lime), brush it off before adding water.', ar: 'إذا كانت بودرة جافة، انفضها قبل غسلها بالماء.' } },
      { action: { en: 'Flush with running water 20–30 min', ar: 'اغسل بماء جارٍ 20–30 دقيقة' }, detail: { en: 'Let contaminated water run off away from uninjured skin and eyes.', ar: 'وجّه الماء بعيداً عن الجلد السليم والعينين.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove contaminated clothes', ar: 'انزع الملابس الملوثة' }, detail: { en: 'Carefully remove contaminated clothing and jewelry while flushing.', ar: 'انزع الملابس الملوثة أثناء الغسيل بالماء.' } }
    ],
    whatNotToDo: {
      en: [
        'Do NOT try to neutralize an acid with an alkali (or vice versa) — this creates heat and worsens the burn.',
        'Do NOT wipe with a dry cloth before flushing liquid chemicals.',
        ...BURNS_BASE_WHAT_NOT.en
      ],
      ar: [
        'لا تحاول معادلة الحمض بقلوي أو العكس — التفاعل يولد حرارة ويزيد الحرق سوءاً.',
        'لا تمسح المادة السائلة بقطعة قماش جافة قبل الغسيل.',
        ...BURNS_BASE_WHAT_NOT.ar
      ]
    },
    whenToCall: {
      en: ['Always seek urgent medical care or call Poison Control for chemical burns, especially on eyes, face, hands, or large areas.'],
      ar: ['اطلب الرعاية الطبية العاجلة دائماً لحروق المواد الكيميائية، خاصة بالعين أو الوجه أو اليدين.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-electrical',
    categoryId: 'A',
    title: { en: 'Electrical Burns', ar: 'الحروق الكهربائية' },
    summary: {
      en: 'Burns from electrical current entering and exiting the body; deep internal tissue damage may exist under small skin marks.',
      ar: 'حروق ناتجة عن مرور التيار الكهربائي؛ قد يوجد تلف داخلي عميق تحت علامات جلدية صغيرة.'
    },
    severity: 'critical',
    keywords: ['electrical burn', 'wire burn', 'outlet burn', 'حرق كهربائي', 'كهرباء'],
    warningSigns: {
      en: ['Entry and exit burn wounds', 'Muscle pain, confusion, or irregular heartbeat', 'Unresponsiveness'],
      ar: ['جرح دخول وخروج للتيار', 'ألم عضلي أو ارتباك أو اضطراب نبض', 'فقدان الوعي']
    },
    doThisNow: {
      en: 'Do NOT touch the person until the power source is turned OFF. Call Emergency Services immediately.',
      ar: 'لا تلمس المصاب قبل فصل مصدر الكهرباء تماماً. اتصل بالإسعاف فوراً.'
    },
    steps: [
      { action: { en: 'Switch off power source', ar: 'افصل مصدر الكهرباء' }, detail: { en: 'Turn off mains breaker or unplug safely. Never touch a live victim.', ar: 'افصل القاطع الرئيسي ولا تلمس المصاب والكهرباء متصلة.' } },
      { action: { en: 'Check breathing & pulse', ar: 'افحص التنفس' }, detail: { en: 'If unresponsive and not breathing normally, start CPR immediately.', ar: 'إذا لم يستجب ولم يتنفس طبيعياً، ابدأ الإنعاش القلبي فوراً.' } },
      { action: { en: 'Cool & cover entry/exit burns', ar: 'برّد وغطِّ حروق الدخول والخروج' }, detail: { en: 'Once power is off and victim is breathing, cool burns for 20 minutes and cover with sterile dressing.', ar: 'بعد فصل الكهرباء وتأكدك من التنفس، برّد الحروق وغطِّها بضمادة معقمة.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['ALL electrical burns require hospital evaluation (heart rhythm & internal tissue check).'],
      ar: ['جميع الحروق الكهربائية تتطلب فحصاً في المستشفى (لفحص القلب والأنسجة الداخلية).']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-high-voltage',
    categoryId: 'A',
    title: { en: 'High-Voltage Electrical Injuries', ar: 'إصابات الجهد الكهربائي العالي' },
    summary: {
      en: 'Extreme danger from power lines, transformers, or industrial high-voltage equipment (>1000V).',
      ar: 'خطر شديد من خطوط الضغط العالي أو المحولات أو المعدات الصناعية.'
    },
    severity: 'critical',
    keywords: ['high voltage', 'power line', 'transformer', 'ضغط عالي', 'كابل كهرباء'],
    warningSigns: {
      en: ['Downed power lines or arcing electricity', 'Severe deep burns or thrown victim (spinal/fracture risk)', 'Cardiac arrest'],
      ar: ['أسلاك ضغط عالي ساقطة أو شرارات', 'حروق عميقة أو سقوط المصاب (احتمال كسر بالعمود الفقري)', 'توقف القلب']
    },
    doThisNow: {
      en: 'STAY AT LEAST 20 METERS AWAY. Do NOT approach or touch the victim. Call Emergency Services and power utility immediately.',
      ar: 'ابتعد مسافة 20 متراً على الأقل. لا تقترب ولا تلمس المصاب. اتصل بالإسعاف وطوارئ الكهرباء فوراً.'
    },
    steps: [
      { action: { en: 'Keep everyone 20+ meters back', ar: 'أبعد الجميع 20 متراً على الأقل' }, detail: { en: 'High voltage can arc through air and ground.', ar: 'الجهد العالي قد يقفز عبر الهواء والأرض.' } },
      { action: { en: 'Call Emergency & Utility Company', ar: 'اتصل بالإسعاف وشركة الكهرباء' }, detail: { en: 'Wait until utility authorities confirm power is isolated.', ar: 'انتظر تأكيد الجهات المختصة بفصل التيار.' } },
      { action: { en: 'Only after official clearance: check ABCs', ar: 'فقط بعد تأكيد الأمان: افحص التنفس' }, detail: { en: 'Start CPR if needed and immobilize spine if thrown.', ar: 'ابدأ الإنعاش إذا لزم وثبّت الرقبة والظهر.' } }
    ],
    whatNotToDo: {
      en: [
        'Do NOT approach a high-voltage scene — even wooden sticks or rubber boots do NOT protect against high voltage.',
        'Do NOT move the victim unless power is confirmed off.',
        ...BURNS_BASE_WHAT_NOT.en
      ],
      ar: [
        'لا تقترب من موقع الجهد العالي — العصي الخشبية والأحذية المطاطية لا تحمي من الضغط العالي.',
        'لا تحرك المصاب قبل تأكيد فصل التيار.',
        ...BURNS_BASE_WHAT_NOT.ar
      ]
    },
    whenToCall: {
      en: ['Call Emergency Services and Civil Protection immediately before approaching.'],
      ar: ['اتصل بالإسعاف والحماية المدنية فوراً قبل الاقتراب.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-clothing-fire',
    categoryId: 'A',
    title: { en: 'Clothing Caught on Fire', ar: 'اشتعال الملابس بالنار' },
    summary: {
      en: 'Emergency response when someone’s clothing is actively burning.',
      ar: 'التصرف الفوري عند اشتعال النار في ملابس شخص ما.'
    },
    severity: 'critical',
    keywords: ['clothes on fire', 'clothing caught fire', 'stop drop roll', 'ملابس تحترق', 'اشتعال ملابس'],
    warningSigns: {
      en: ['Active flames on clothing', 'Panic and running (which fans flames)', 'Risk of severe burns and smoke inhalation'],
      ar: ['لهب مشتعل على الملابس', 'ذعر وجري المصاب (مما يزيد اللهب)', 'خطر حروق شديدة واستنشاق دخان']
    },
    doThisNow: {
      en: 'STOP, DROP, and ROLL: Stop the person from running, drop them to the ground, cover with a heavy wool/cotton blanket or coat, and roll to smother flames.',
      ar: 'توقّف، انبطح، وتدحرج: امنع المصاب من الجري، أسقطه أرضاً، غطِّه ببطانية ثقيلة أو معطف، ودحرجه لإخماد اللهب.'
    },
    steps: [
      { action: { en: 'STOP — prevent running', ar: 'توقف — امنع الجري' }, detail: { en: 'Running feeds oxygen to the flames and pushes fire toward the face.', ar: 'الجري يغذي النار بالأكسجين ويدفع اللهب نحو الوجه.' } },
      { action: { en: 'DROP to the ground', ar: 'انبطح على الأرض' }, detail: { en: 'Get the person flat on the floor with hands covering their face.', ar: 'اجعل المصاب يستلقي على الأرض مع تغطية وجهه بيديه.' } },
      { action: { en: 'ROLL or smother with blanket', ar: 'تدحرج أو اخمد ببطانية' }, detail: { en: 'Smother flames from head toward feet using a wool/cotton blanket or douse with plenty of water.', ar: 'اخمد اللهب من الرأس نحو القدمين ببطانية قطنية/صوفية أو بماء وفير.' } },
      { action: { en: 'Cool burns 20 min & call EMS', ar: 'برّد الحروق 20 دقيقة واتصل بالإسعاف' }, detail: { en: 'Cool with water; do NOT pull off melted clothing.', ar: 'برّد بالماء ولا تنزع الملابس المنصهرة.' }, illustration: 'burn-cool' }
    ],
    whatNotToDo: {
      en: [
        'Do NOT wrap the person in nylon or synthetic blankets (they melt).',
        'Do NOT pull melted clothing off the skin.',
        ...BURNS_BASE_WHAT_NOT.en
      ],
      ar: [
        'لا تستخدم بطانية نايلون أو ألياف صناعية لأنها تنصهر.',
        'لا تنزع الملابس المنصهرة عن الجلد.',
        ...BURNS_BASE_WHAT_NOT.ar
      ]
    },
    whenToCall: {
      en: ['Call Emergency Services immediately for any clothing fire incident.'],
      ar: ['اتصل بالإسعاف فوراً في جميع حوادث اشتعال الملابس.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-clothing-melted',
    categoryId: 'A',
    title: { en: 'Clothing Melted onto the Skin', ar: 'التصاق أو انصهار الملابس بالجلد' },
    summary: {
      en: 'Burn where fabric has fused or adhered directly to burned tissue.',
      ar: 'حرق التصق فيه القماش أو انصهر مباشرة مع أنسجة الجلد المحترقة.'
    },
    severity: 'critical',
    keywords: ['clothing melted', 'shirt melted on arm', 'stuck fabric', 'ملابس ملتصقة', 'قميص منصهر'],
    warningSigns: {
      en: ['Fabric stuck firmly to burned skin', 'Deep partial or full-thickness burn underneath', 'Severe pain or shock'],
      ar: ['قماش ملتصق بشدة بالجلد المحترق', 'حرق عميق تحته', 'ألم شديد أو صدمة']
    },
    doThisNow: {
      en: 'DO NOT PULL MELTED CLOTHING OFF THE SKIN. Cool over and around the stuck fabric with cool running water for 20 minutes and seek urgent medical care.',
      ar: 'لا تسحب الملابس المنصهرة عن الجلد أبداً. برّد فوق القماش الملتصق وحوله بماء جارٍ بارد لمدة 20 دقيقة واطلب الرعاية الطبية العاجلة.'
    },
    steps: [
      { action: { en: 'Cool with running water', ar: 'تبريد بالماء الجاري' }, detail: { en: 'Run cool water directly over the stuck fabric for 20 minutes to stop burning.', ar: 'مرّر الماء البارد فوق القماش الملتصق لمدة 20 دقيقة.' }, illustration: 'burn-cool' },
      { action: { en: 'Leave stuck fabric in place', ar: 'اترك القماش الملتصق مكانه' }, detail: { en: 'You may carefully cut away loose, unattached fabric around the edges only.', ar: 'يمكن قص الأجزاء الحرة غير الملتصقة حول الحواف فقط.' } },
      { action: { en: 'Cover loosely & go to ER', ar: 'غطِّ برفق وتوجه للطوارئ' }, detail: { en: 'Cover with clean cling film or sterile dressing so medical staff can remove it safely.', ar: 'غطِّ المنطقة بغلاف نظيف ليقوم الفريق الطبي بإزالتها بأمان.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Always seek immediate emergency or hospital care when clothing is stuck or melted onto skin.'],
      ar: ['اطلب رعاية الطوارئ فوراً دائماً عند التصاق أو انصهار الملابس بالجلد.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-synthetic-melted',
    categoryId: 'A',
    title: { en: 'Synthetic Fabric Melted onto Skin', ar: 'انصهار الأقمشة الصناعية بالجلد' },
    summary: {
      en: 'Polyester, nylon, or acrylic fabrics melt at high heat and bond deeply to skin.',
      ar: 'الأقمشة الصناعية مثل البوليستر والنايلون تنصهر بالحرارة وتلتصق بعمق بالجلد.'
    },
    severity: 'critical',
    keywords: ['synthetic fabric', 'polyester melted', 'nylon melted', 'نايلون منصهر', 'بوليستر'],
    warningSigns: {
      en: ['Hardened or sticky melted plastic-like fabric on skin', 'Deep burn injury', 'High infection risk'],
      ar: ['نسيج منصهر متصلب أو لزج على الجلد', 'إصابة حرق عميقة', 'خطر عدوى مرتفع']
    },
    doThisNow: {
      en: 'NEVER pull melted synthetic fabric off the skin — tearing it rips away healthy tissue. Cool with running water for 20 minutes and call Emergency Services.',
      ar: 'إياك أن تنزع القماش الصناعي المنصهر — سحبه يمزق الأنسجة. برّد بالماء الجاري 20 دقيقة واتصل بالإسعاف.'
    },
    steps: [
      { action: { en: 'Cool immediately for 20 min', ar: 'برّد فوراً 20 دقيقة' }, detail: { en: 'Flood the melted fabric and surrounding skin with cool running water.', ar: 'اغمر القماش المنصهر والجلد المحيط بماء جارٍ بارد.' }, illustration: 'burn-cool' },
      { action: { en: 'Leave melted material untouched', ar: 'اترك المادة المنصهرة دون لمس' }, detail: { en: 'Hospital burn teams remove melted synthetics under sterile anesthesia.', ar: 'فريق المستشفى يزيلها بأمان تحت تعقيم وتخدير.' } },
      { action: { en: 'Cover loosely with cling film', ar: 'غطِّ بغلاف نظيف' }, detail: { en: 'Protect the area and keep the person warm.', ar: 'احمِ المنطقة وحافظ على دفء المصاب.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Mandatory urgent medical/ER care for all melted synthetic fabric burns.'],
      ar: ['الرعاية الطارئة في المستشفى إلزامية لجميع حروق الأقمشة الصناعية المنصهرة.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-face',
    categoryId: 'A',
    title: { en: 'Burns Involving the Face', ar: 'حروق الوجه' },
    summary: {
      en: 'Facial burns carry high risk of airway swelling, eye injury, and permanent scarring.',
      ar: 'تحمل حروق الوجه خطورة عالية لتورم مجرى الهواء وإصابة العين.'
    },
    severity: 'critical',
    keywords: ['face burn', 'facial burn', 'حرق الوجه', 'حرق وجه'],
    warningSigns: {
      en: ['Swelling of lips, eyelids, or nostrils', 'Singed eyebrows/eyelashes or soot', 'Hoarse voice or coughing'],
      ar: ['تورم الشفاه أو الجفون أو الأنف', 'احتراق الحواجب أو الرموش', 'بحة صوت أو سعال']
    },
    doThisNow: {
      en: 'Call Emergency Services immediately. Sit the person upright to ease breathing and cool gently with cool water (do not obstruct breathing).',
      ar: 'اتصل بالإسعاف فوراً. أجلس المصاب منتصباً لتسهيل التنفس وبرّد الوجه برفق بماء بارد دون إعاقة التنفس.'
    },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Facial burns can rapidly swell the airway.', ar: 'حروق الوجه قد تسبب تورماً سريعاً في مجرى الهواء.' } },
      { action: { en: 'Keep upright & cool gently', ar: 'أجلسه منتصباً وبرّد برفق' }, detail: { en: 'Pour or apply cool wet cloths gently; keep nostrils and mouth clear.', ar: 'برّد بماء بارد أو كمادات مبللة نظيفة مع إبقاء الأنف والفم مكشوفين.' } },
      { action: { en: 'Monitor breathing continuously', ar: 'راقب التنفس باستمرار' }, detail: { en: 'Be ready to start CPR if breathing stops.', ar: 'كن مستعداً للإنعاش إذا توقف التنفس.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Always call Emergency Services for burns involving the face or airway.'],
      ar: ['اتصل بالإسعاف دائماً عند إصابة الوجه بالحروق.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-hands-feet',
    categoryId: 'A',
    title: { en: 'Burns Involving Hands & Feet', ar: 'حروق اليدين والقدمين' },
    summary: {
      en: 'Burns on hands, fingers, or feet risk joint stiffness and functional loss if not treated properly.',
      ar: 'حروق اليدين والأصابع والقدمين تهدد حركة المفاصل إذا لم تُعالج طبياً بشكل سليم.'
    },
    severity: 'urgent',
    keywords: ['hand burn', 'foot burn', 'finger burn', 'حرق اليد', 'حرق القدم'],
    warningSigns: {
      en: ['Blistering across fingers or toes', 'Circumferential burns (wrapping all around a finger/wrist)', 'Severe swelling'],
      ar: ['فقاعات على الأصابع', 'حرق دائري يلتف حول الإصبع أو المعصم', 'تورم شديد']
    },
    doThisNow: {
      en: 'Remove rings and watches immediately before swelling traps them, and cool under running water for 20 minutes.',
      ar: 'انزع الخواتم والساعات فوراً قبل أن يشتد التورم، وبرّد تحت ماء جارٍ بارد لمدة 20 دقيقة.'
    },
    steps: [
      { action: { en: 'Remove rings & watches', ar: 'انزع الخواتم والساعات فوراً' }, detail: { en: 'Swelling can cut off circulation to fingers.', ar: 'التورم السريع قد يقطع الدم عن الأصابع.' } },
      { action: { en: 'Cool 20 minutes', ar: 'تبريد 20 دقيقة' }, detail: { en: 'Hold hand/foot under cool running water.', ar: 'ضع اليد أو القدم تحت ماء جارٍ بارد.' }, illustration: 'burn-cool' },
      { action: { en: 'Cover loosely (like a loose bag)', ar: 'غطِّ بكيس نظيف فضفاض' }, detail: { en: 'A clean plastic food bag slipped loosely over the hand protects it without squeezing.', ar: 'يمكن وضع كيس بلاستيكي نظيف بشكل فضفاض على اليد لحمايتها دون ضغط.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['All significant hand or foot burns require professional medical assessment.'],
      ar: ['جميع حروق اليدين والقدمين المهمة تتطلب تقييماً طبياً.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-eyes',
    categoryId: 'A',
    title: { en: 'Burns Involving the Eyes', ar: 'حروق العين' },
    summary: {
      en: 'Thermal or chemical burns to the eyes or eyelids — a sight-threatening emergency.',
      ar: 'حروق حرارية أو كيميائية في العين أو الجفون — حالة طارئة تهدد البصر.'
    },
    severity: 'critical',
    keywords: ['eye burn', 'chemical in eye', 'flash burn', 'حرق العين', 'مادة كيميائية بالعين'],
    warningSigns: {
      en: ['Severe eye pain or inability to open eye', 'Blurred or lost vision', 'Redness and tearing'],
      ar: ['ألم شديد بالعين أو عدم القدرة على فتحها', 'تشوش أو فقدان الرؤية', 'احمرار ودموع شديدة']
    },
    doThisNow: {
      en: 'Flush the eye IMMEDIATELY with clean cool running water for at least 20 minutes, keeping the injured eye lower so water does not wash into the other eye.',
      ar: 'اغسل العين فوراً بماء جارٍ بارد نظيف لمدة 20 دقيقة على الأقل، مع إمالة الرأس بحيث تكون العين المصابة للأسفل.'
    },
    steps: [
      { action: { en: 'Flush continuously for 20+ min', ar: 'اغسل بالماء 20 دقيقة متواصلة' }, detail: { en: 'Hold eyelids gently open under gentle cool water flow.', ar: 'افتح الجفنين برفق تحت تيار ماء هادئ.' } },
      { action: { en: 'Protect the uninjured eye', ar: 'احمِ العين السليمة' }, detail: { en: 'Tilt head so runoff drains away from the nose and healthy eye.', ar: 'أمل الرأس للخارج حتى لا ينتقل الماء للعين السليمة.' } },
      { action: { en: 'Remove contact lenses if easy', ar: 'انزع العدسات اللاصقة إن أمكن' }, detail: { en: 'Do not force stuck lenses.', ar: 'لا تجبر العدسة إذا كانت ملتصقة.' } },
      { action: { en: 'Seek emergency eye care', ar: 'توجه لطوارئ العيون فوراً' }, detail: { en: 'Cover loosely with sterile pad and go to ER.', ar: 'غطِّها برفق وتوجه للطوارئ.' } }
    ],
    whatNotToDo: {
      en: ['Do NOT rub the eye.', 'Do NOT apply eye drops or ointments unless prescribed.', 'Do NOT attempt to neutralize chemicals in the eye.'],
      ar: ['لا تفرك العين أبداً.', 'لا تضع قطرات أو مراهم بدون وصفة طبية.', 'لا تحاول معادلة المواد الكيميائية داخل العين.']
    },
    whenToCall: {
      en: ['Always call emergency services or go directly to an emergency eye department.'],
      ar: ['اتصل بالطوارئ أو توجه فوراً لقسم طوارئ العيون.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-children',
    categoryId: 'A',
    title: { en: 'Burns Involving Children', ar: 'حروق الأطفال' },
    summary: {
      en: 'Children have thinner skin and lose body heat faster; burns become serious more quickly than in adults.',
      ar: 'جلد الأطفال أرق ويفقدون حرارة الجسم أسرع؛ لذا تصبح الحروق خطيرة بشكل أسرع.'
    },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child burn', 'baby burn', 'toddler scald', 'حرق طفل', 'حرق رضيع'],
    warningSigns: {
      en: ['Any burn larger than a small coin on a child', 'Inconsolable crying, lethargy, or pale skin', 'Blisters or white skin'],
      ar: ['أي حرق أكبر من عملة معدنية لدى طفل', 'بكاء مستمر أو خمول أو شحوب', 'فقاعات أو جلد أبيض']
    },
    doThisNow: {
      en: 'Cool the burn under cool running water for 20 minutes while keeping the rest of the child warm with a dry blanket.',
      ar: 'برّد الحرق تحت ماء جارٍ بارد لمدة 20 دقيقة مع تدفئة باقي جسم الطفل ببطانية جافة.'
    },
    steps: [
      { action: { en: 'Cool the burn only for 20 min', ar: 'برّد مكان الحرق فقط 20 دقيقة' }, detail: { en: 'Keep unburned areas warm to prevent hypothermia.', ar: 'حافظ على دفء باقي الجسم لمنع انخفاض الحرارة.' }, illustration: 'burn-cool' },
      { action: { en: 'Remove wet/tight clothes if not stuck', ar: 'انزع الملابس المبللة غير الملتصقة' }, detail: { en: 'Remove diapers if soaked with hot liquid.', ar: 'انزع الحفاض إذا كان مبللاً بسائل ساخن.' } },
      { action: { en: 'Cover with cling film & seek care', ar: 'غطِّ بغلاف نظيف واطلب الرعاية' }, detail: { en: 'Children with burns larger than a postage stamp/coin need medical review.', ar: 'أي حرق ملحوظ لدى الطفل يحتاج فحصاً طبياً.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Seek urgent medical care for almost all burns in infants and young children, especially on face, hands, feet, or >2% body area.'],
      ar: ['اطلب الرعاية الطارئة لمعظم حروق الرضع والأطفال، خاصة بالوجه أو اليدين أو القدمين.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-large-area',
    categoryId: 'A',
    title: { en: 'Burns Involving Large Body Areas', ar: 'حروق المساحات الكبيرة من الجسم' },
    summary: {
      en: 'Extensive burns (>10% body surface or larger than several palms) causing rapid fluid loss and shock.',
      ar: 'حروق واسعة تغطي مساحة كبيرة وتسبب فقدان السوائل السريع والصدمة.'
    },
    severity: 'critical',
    keywords: ['large burn', 'extensive burn', 'body burn', 'حرق واسع', 'مساحة كبيرة'],
    warningSigns: {
      en: ['Burn covers large portion of chest, back, or limbs', 'Dizziness, shivering, rapid pulse, pale clammy skin', 'Breathing distress'],
      ar: ['يغطي جزءاً كبيراً من الصدر أو الظهر أو الأطراف', 'دوخة، ارتعاش، نبض سريع، شحوب', 'ضيق تنفس']
    },
    doThisNow: {
      en: 'Call Emergency Services IMMEDIATELY. Cool briefly if safe without causing hypothermia, cover loosely with clean sheets/cling film, and lay victim flat.',
      ar: 'اتصل بالإسعاف فوراً. برّد بحذر دون التسبب بانخفاض حرارة الجسم، غطِّ بملاءة نظيفة، وأرح المصاب أفقياً.'
    },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Large burns require IV fluids and specialized hospital care.', ar: 'الحروق الواسعة تحتاج سوائل وريدية ورعاية مستشفى متخصصة.' } },
      { action: { en: 'Cool carefully, avoid chilling', ar: 'برّد بحذر وتجنب انخفاض الحرارة' }, detail: { en: 'Do not submerge the whole body in cold water.', ar: 'لا تغمر الجسم كله في ماء بارد.' } },
      { action: { en: 'Cover with clean sheet & treat shock', ar: 'غطِّ بملاءة نظيفة وعالج الصدمة' }, detail: { en: 'Keep victim lying down and warm.', ar: 'أبقِ المصاب مستلقياً ودافئاً.' } }
    ],
    whatNotToDo: BURNS_BASE_WHAT_NOT,
    whenToCall: {
      en: ['Call Emergency Services immediately for any burn larger than the victim’s palm on a child or >5%–10% on an adult.'],
      ar: ['اتصل بالإسعاف فوراً لأي حرق واسع المساحة.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  }),
  makeGuide({
    id: 'burns-smoke-inhalation',
    categoryId: 'A',
    title: { en: 'Smoke Inhalation from Fires', ar: 'استنشاق الدخان الناتج عن الحرائق' },
    summary: {
      en: 'Airway burns and toxic gas (carbon monoxide/cyanide) poisoning from breathing fire smoke.',
      ar: 'حروق مجرى الهواء والتسمم بالغازات السامة مثل أول أكسيد الكربون نتيجة استنشاق دخان الحرائق.'
    },
    severity: 'critical',
    keywords: ['smoke inhalation', 'fire smoke', 'soot', 'coughing smoke', 'استنشاق الدخان', 'دخان حريق'],
    warningSigns: {
      en: ['Soot around nose or mouth', 'Hoarse voice, stridor (noisy breathing), or persistent cough', 'Confusion, headache, or drowsiness'],
      ar: ['سناج حول الأنف أو الفم', 'بحة صوت أو صفير أو سعال مستمر', 'ارتباك أو صداع أو نعاس']
    },
    doThisNow: {
      en: 'Move the person to fresh air immediately ONLY if safe to do so, and call Emergency Services.',
      ar: 'انقل المصاب إلى هواء نقي فوراً فقط إذا كان ذلك آمناً، واتصل بالإسعاف.'
    },
    steps: [
      { action: { en: 'Move to fresh air safely', ar: 'انقل المصاب للهواء النقي بأمان' }, detail: { en: 'Never enter a smoke-filled building without breathing apparatus.', ar: 'لا تدخل مبنى مليئاً بالدخان دون معدات حماية.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Airway swelling can worsen hours after exposure.', ar: 'تورم مجرى الهواء قد يتفاقم بعد ساعات.' } },
      { action: { en: 'Sit upright & loosen tight collars', ar: 'أجلسه منتصباً وفك الملابس الضيقة' }, detail: { en: 'Help breathing; start CPR if unresponsive and not breathing.', ar: 'سهّل التنفس وابدأ الإنعاش إذا توقف التنفس.' } }
    ],
    whatNotToDo: {
      en: ['Do NOT enter a burning or smoke-filled room to rescue someone without firefighter protection.', 'Do NOT assume a person is fine just because they feel okay initially.'],
      ar: ['لا تدخل غرفة مليئة بالدخان دون حماية.', 'لا تفترض أن المصاب بخير لمجرد تحسن مؤقت.']
    },
    whenToCall: {
      en: ['Always call Emergency Services after any significant smoke exposure.'],
      ar: ['اتصل بالإسعاف دائماً بعد أي تعرض مهم للدخان.']
    },
    aftercare: BURNS_STANDARD_AFTERCARE
  })
];
