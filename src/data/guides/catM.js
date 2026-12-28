import { makeGuide } from './guideHelpers';

const OB_AFTERCARE = {
  monitor: { en: 'Monitor maternal consciousness, bleeding volume (pad count), blood pressure/dizziness, and fetal movement (if >24 weeks).', ar: 'راقب وعي الأم، كمية النزيف، الدوخة، وحركة الجنين.' },
  complications: { en: 'Hemorrhagic shock, eclampsia, placental abruption, or newborn hypothermia/hypoxia.', ar: 'الصدمة النزفية، تسمم الحمل، انفصال المشيمة، أو نقص الأكسجين للمولود.' },
  evaluation: { en: 'Immediate obstetric hospital care is mandatory for ALL pregnancy emergencies.', ar: 'الرعاية التوليدية الفورية في المستشفى إلزامية لجميع طوارئ الحمل.' },
  tellResponders: { en: 'Gestational age (weeks pregnant), blood type if known, time bleeding/contractions started, and any pregnancy complications.', ar: 'عمر الحمل بالأسابيع، فصيلة الدم، وقت بدء النزيف أو الطلق، وأي مضاعفات سابقة.' }
};

export const CAT_M_GUIDES = [
  makeGuide({
    id: 'ob-pregnancy-emergencies',
    categoryId: 'M',
    title: { en: 'Pregnancy-Related Emergencies', ar: 'طوارئ الحمل العامة' },
    summary: { en: 'Urgent warning signs in pregnancy requiring immediate obstetric assessment.', ar: 'علامات الخطر العاجلة أثناء الحمل التي تستدعي تقييماً توليدياً فورياً.' },
    severity: 'critical',
    ageGroup: 'pregnancy',
    keywords: ['pregnancy emergency', 'pregnant pain', 'طوارئ الحمل', 'حامل'],
    warningSigns: { en: ['Vaginal bleeding or fluid gush', 'Severe headache, blurred vision, upper abdominal pain', 'Severe abdominal pain or reduced fetal movement'], ar: ['نزيف مهبلي أو نزول ماء', 'صداع شديد وزغللة وألم أعلى البطن', 'ألم بطن حاد أو ضعف حركة الجنين'] },
    doThisNow: { en: 'Have the pregnant woman rest on her LEFT SIDE (improves blood flow to mother and baby) and call Emergency Services / obstetric hospital immediately.', ar: 'أرح الحامل على جانبها الأيسر (لتحسين تدفق الدم للأم والجنين) واتصل بالإسعاف أو مستشفى الولادة فوراً.' },
    steps: [
      { action: { en: 'Position on LEFT side', ar: 'الاستلقاء على الجانب الأيسر' }, detail: { en: 'Relieves pressure on major blood vessels.', ar: 'يخفف الضغط عن الأوعية الدموية الكبرى.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Give nothing by mouth in case emergency delivery/surgery is needed.', ar: 'لا تعطِ طعاماً أو شراباً.' } }
    ],
    whatNotToDo: { en: ['Do NOT lay a late-pregnancy woman flat on her back (compresses vena cava).'], ar: ['لا تجعل الحامل في الأشهر الأخيرة تستلقي على ظهرها بشكل مسطح.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any red-flag pregnancy symptom.'], ar: ['اتصل بالإسعاف فوراً لأي علامة خطر أثناء الحمل.'] },
    aftercare: OB_AFTERCARE
  }),
  makeGuide({
    id: 'ob-severe-bleeding',
    categoryId: 'M',
    title: { en: 'Severe Bleeding During Pregnancy', ar: 'النزيف الحاد أثناء الحمل' },
    summary: { en: 'Heavy vaginal bleeding in any trimester — potential ectopic pregnancy, miscarriage, or placental emergency.', ar: 'نزيف مهبلي غزير في أي مرحلة من الحمل — قد يشير لحمل خارج الرحم أو إجهاض أو مشكلة بالمشيمة.' },
    severity: 'critical',
    ageGroup: 'pregnancy',
    keywords: ['bleeding pregnancy', 'pregnant bleeding', 'نزيف حامل', 'نزيف أثناء الحمل'],
    warningSigns: { en: ['Soaking a pad in <1 hour or passing large clots', 'Dizziness, fainting, pale skin, severe cramping or shoulder pain'], ar: ['تشبع الفوطة خلال أقل من ساعة أو نزول تكتلات', 'دوخة، إغماء، شحوب، تقلصات حادة'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. Have her lie on her LEFT side, place a clean external pad (NEVER insert anything internally), and treat for shock.', ar: 'اتصل بالإسعاف فوراً. أرحها على جانبها الأيسر، ضع فوطة نظيفة خارجياً (لا تدخل شيئاً داخلياً أبداً)، وعالج الصدمة.' },
    steps: [
      { action: { en: 'Call Emergency Services now', ar: 'اتصل بالإسعاف الآن' }, detail: { en: 'Heavy pregnancy bleeding can cause rapid shock.', ar: 'قد يسبب صدمة نزفية سريعة.' } },
      { action: { en: 'Lie on LEFT side & external pad only', ar: 'الجانب الأيسر وفوطة خارجية فقط' }, detail: { en: 'Keep her warm; save any passed tissue for doctors.', ar: 'دفئها واحتفظ بأي أنسجة للفحص.' } }
    ],
    whatNotToDo: { en: ['NEVER insert tampons, gauze, or fingers into the vagina.', 'Do NOT give food or drink.'], ar: ['لا تدخل سدادات قطنية أو شاشاً داخل المهبل أبداً.', 'لا تعطِ طعاماً أو شراباً.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: OB_AFTERCARE
  }),
  makeGuide({
    id: 'ob-miscarriage',
    categoryId: 'M',
    title: { en: 'Suspected Miscarriage', ar: 'الاشتباه بالإجهاض' },
    summary: { en: 'Vaginal bleeding and rhythmic pelvic cramping before 20 weeks of pregnancy.', ar: 'نزيف مهبلي وتقلصات حوضية قبل الأسبوع العشرين من الحمل.' },
    severity: 'urgent',
    ageGroup: 'pregnancy',
    keywords: ['miscarriage', 'pregnancy cramps bleeding', 'إجهاض'],
    warningSigns: { en: ['Cramping, lower back pain, vaginal bleeding or tissue'], ar: ['تقلصات وألم أسفل الظهر ونزيف'] },
    doThisNow: { en: 'Help her lie down comfortably, use an external sanitary pad only, and seek urgent medical/obstetric evaluation.', ar: 'ساعدها على الاستلقاء، استخدم فوطة خارجية فقط، وتوجه للتقييم الطبي العاجل.' },
    steps: [
      { action: { en: 'Rest & external pad', ar: 'راحة وفوطة خارجية' }, detail: { en: 'Monitor bleeding amount and dizziness.', ar: 'راقب كمية النزيف والدوخة.' } },
      { action: { en: 'Seek urgent obstetric care', ar: 'اطلب رعاية نساء وتوليد عاجلة' }, detail: { en: 'Go to ER immediately if bleeding is heavy or fever/fainting occurs.', ar: 'توجه للطوارئ فوراً إذا كان النزيف غزيراً أو مع دوخة أو حمى.' } }
    ],
    whatNotToDo: { en: ['Do NOT use internal tampons.', 'Do NOT ignore dizziness or shoulder pain (ectopic risk).'], ar: ['لا تستخدم سدادات داخلية.', 'لا تهمل الدوخة أو ألم الكتف.'] },
    whenToCall: { en: ['Soaking >1 pad/hour, fainting, severe one-sided pain, or fever.'], ar: ['نزيف غزير، إغماء، ألم حاد بجانب واحد، أو حمى.'] },
    aftercare: OB_AFTERCARE
  }),
  makeGuide({
    id: 'ob-seizures',
    categoryId: 'M',
    title: { en: 'Seizures During Pregnancy (Eclampsia)', ar: 'التشنجات أثناء الحمل (تسمم الحمل)' },
    summary: { en: 'Life-threatening obstetric emergency requiring immediate hospital delivery/medication.', ar: 'طوارئ توليدية خطيرة تهدد حياة الأم والجنين وتستدعي الإسعاف الفوري.' },
    severity: 'critical',
    ageGroup: 'pregnancy',
    keywords: ['pregnancy seizure', 'eclampsia', 'تشنج حامل', 'تسمم حمل'],
    warningSigns: { en: ['Convulsion in a pregnant woman', 'Preceded by severe headache, vision spots, or high blood pressure'], ar: ['تشنج لدى امرأة حامل', 'قد يسبقه صداع شديد أو زغللة أو ارتفاع ضغط'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. Turn her onto her LEFT side, cushion her head, and do NOT put anything in her mouth.', ar: 'اتصل بالإسعاف فوراً. اقلبها على جانبها الأيسر، احمِ رأسها بوسادة، ولا تضع شيئاً في فمها.' },
    steps: [
      { action: { en: 'Call Emergency Services now', ar: 'اتصل بالإسعاف الآن' }, detail: { en: 'State "Pregnant woman having a seizure".', ar: 'أبلغ عن "حامل في نوبة تشنج".' } },
      { action: { en: 'Left-side position & cushion head', ar: 'وضع الجانب الأيسر وحماية الرأس' }, detail: { en: 'Protects airway and blood flow to baby.', ar: 'يحمي مجرى الهواء وتدفق الدم للجنين.' } }
    ],
    whatNotToDo: { en: ['NEVER put objects in mouth or restrain movements.'], ar: ['لا تضع شيئاً في الفم ولا تقيد حركتها.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: OB_AFTERCARE
  }),
  makeGuide({
    id: 'ob-fainting',
    categoryId: 'M',
    title: { en: 'Fainting During Pregnancy', ar: 'الإغماء أثناء الحمل' },
    summary: { en: 'Lightheadedness or brief fainting in pregnancy — always lay on the LEFT side, not flat on the back.', ar: 'دوخة أو إغماء أثناء الحمل — يجب دائماً الاستلقاء على الجانب الأيسر وليس على الظهر.' },
    severity: 'urgent',
    ageGroup: 'pregnancy',
    keywords: ['pregnant fainting', 'dizzy pregnant', 'إغماء حامل'],
    warningSigns: { en: ['Dizziness, pale skin, brief loss of consciousness'], ar: ['دوخة، شحوب، فقدان وعي قصير'] },
    doThisNow: { en: 'Help her lie down on her LEFT side (never flat on her back in mid/late pregnancy) and loosen tight clothing.', ar: 'ساعدها على الاستلقاء على جانبها الأيسر (وليس على ظهرها) وفك الملابس الضيقة.' },
    steps: [
      { action: { en: 'Lie on LEFT side', ar: 'الاستلقاء على الجانب الأيسر' }, detail: { en: 'Restores blood return to heart and uterus.', ar: 'يعيد تدفق الدم للقلب والرحم.' } },
      { action: { en: 'Check breathing & seek review', ar: 'افحص التنفس واطلب تقييماً طبياً' }, detail: { en: 'Call EMS if she does not wake within 1–2 min or has bleeding/pain.', ar: 'اتصل بالإسعاف إذا لم تفق خلال دقيقتين أو مع نزيف.' } }
    ],
    whatNotToDo: { en: ['Do NOT lay a pregnant woman flat on her back.'], ar: ['لا تجعل الحامل تستلقي مسطحة على ظهرها.'] },
    whenToCall: { en: ['Unresponsive >1–2 min, chest pain, bleeding, or abdominal pain.'], ar: ['عدم الإفاقة > دقيقتين، ألم صدر، نزيف، أو ألم بطن.'] },
    aftercare: OB_AFTERCARE
  }),
  makeGuide({
    id: 'ob-emergency-childbirth',
    categoryId: 'M',
    title: { en: 'Emergency Childbirth (Imminent Delivery)', ar: 'الولادة الطارئة المفاجئة' },
    summary: { en: 'When birth is imminent (head crowning, intense urge to push) and hospital cannot be reached in time.', ar: 'عند وشوك الولادة (ظهور رأس الجنين) وتعذر الوصول للمستشفى في الوقت المناسب.' },
    severity: 'critical',
    ageGroup: 'pregnancy',
    keywords: ['emergency birth', 'baby coming', 'crowning', 'ولادة طارئة'],
    warningSigns: { en: ['Contractions <2 min apart', 'Baby’s head visible at opening', 'Uncontrollable urge to push'], ar: ['طلق كل أقل من دقيقتين', 'ظهور رأس الطفل', 'رغبة لا تُقاوم بالدفع'] },
    doThisNow: { en: 'Call Emergency Services on speakerphone. Have mother lie back with knees bent, wash your hands, support (do NOT pull) the baby’s head as it emerges, then dry and keep baby warm skin-to-skin on mother’s chest.', ar: 'اتصل بالإسعاف عبر مكبر الصوت. تستلقي الأم مع ثني الركبتين، اغسل يديك، اسند رأس الطفل برفق دون شده، ثم جفف المولود وضعه دافئاً على صدر الأم.' },
    steps: [
      { action: { en: 'Call Emergency Services on speaker', ar: 'اتصل بالإسعاف على مكبر الصوت' }, detail: { en: 'Dispatchers will guide you live.', ar: 'سيرشدك موظف الطوارئ خطوة بخطوة.' } },
      { action: { en: 'Support baby gently — NEVER pull', ar: 'اسند الطفل برفق — لا تسحبه أبداً' }, detail: { en: 'Let mother push naturally; support head and shoulders.', ar: 'دع الأم تدفع طبيعياً واسند الرأس والكتفين.' } },
      { action: { en: 'Dry baby, keep warm & clear nose/mouth', ar: 'جفف المولود ودفئه وامسح فمه وأنفه' }, detail: { en: 'Place skin-to-skin on mother’s chest and cover both. Wait for EMS to clamp/cut cord.', ar: 'ضعه على صدر الأم وغطِّهما معاً وانتظر الإسعاف لقطع الحبل السري.' } }
    ],
    whatNotToDo: { en: ['NEVER pull on the baby or umbilical cord.', 'NEVER cut the cord with unsterile scissors unless EMS instructs.', 'Do NOT hold legs closed.'], ar: ['لا تسحب الطفل أو الحبل السري أبداً.', 'لا تقطع الحبل السري بأدوات غير معقمة.', 'لا تضم ساقي الأم لمنع الولادة.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: OB_AFTERCARE
  }),
  makeGuide({
    id: 'ob-postpartum-hemorrhage',
    categoryId: 'M',
    title: { en: 'Postpartum Hemorrhage', ar: 'نزيف ما بعد الولادة' },
    summary: { en: 'Excessive vaginal bleeding after childbirth — a leading maternal emergency.', ar: 'نزيف مهبلي مفرط بعد الولادة — حالة طارئة خطيرة للأم.' },
    severity: 'critical',
    ageGroup: 'pregnancy',
    keywords: ['postpartum bleeding', 'bleeding after birth', 'نزيف بعد الولادة'],
    warningSigns: { en: ['Soaking >1 pad per hour, large clots', 'Dizziness, rapid pulse, pale clammy skin'], ar: ['تشبع أكثر من فوطة بالساعة، تكتلات كبيرة', 'دوخة، نبض سريع، شحوب'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. Lay mother flat, place clean pads externally, keep her warm, and massage the firm round uterus just below the navel if trained.', ar: 'اتصل بالإسعاف فوراً. أرح الأم أفقياً، ضع فوطاً خارجية نظيفة، دفئها، ودلّك أسفل السرة بلطف إن كنت مدرباً.' },
    steps: [
      { action: { en: 'Call Emergency Services now', ar: 'اتصل بالإسعاف الآن' }, detail: { en: 'Urgent hospital IV medications/blood are needed.', ar: 'يلزم علاج وريدي عاجل بالمستشفى.' } },
      { action: { en: 'Lay flat & treat shock', ar: 'الاستلقاء وعلاج الصدمة' }, detail: { en: 'Breastfeeding/skin-to-skin also helps uterus contract.', ar: 'الرضاعة الطبيعية تساعد على انقباض الرحم.' } }
    ],
    whatNotToDo: { en: ['Do NOT pack anything inside the vagina.'], ar: ['لا تضع أي حشو داخل المهبل.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: OB_AFTERCARE
  }),
  makeGuide({
    id: 'ob-falls-pregnancy',
    categoryId: 'M',
    title: { en: 'Falls During Pregnancy', ar: 'السقوط أثناء الحمل' },
    summary: { en: 'Any fall or abdominal impact during pregnancy requires checking both mother and baby.', ar: 'أي سقوط أو صدمة بالبطن أثناء الحمل تستدعي فحص الأم والجنين.' },
    severity: 'urgent',
    ageGroup: 'pregnancy',
    keywords: ['pregnant fall', 'fell while pregnant', 'سقوط حامل'],
    warningSigns: { en: ['Abdominal pain, contractions, vaginal bleeding, fluid leak', 'Decreased baby movement'], ar: ['ألم بالبطن، تقلصات، نزيف أو نزول ماء', 'قلة حركة الجنين'] },
    doThisNow: { en: 'Help her rest on her LEFT side, check for injuries/bleeding, and contact her obstetrician or go to ER for fetal monitoring.', ar: 'ساعدها على الاستلقاء على جانبها الأيسر، افحص أي إصابات أو نزيف، وتوجه للطوارئ لفحص الجنين.' },
    steps: [
      { action: { en: 'Lie on LEFT side & check injuries', ar: 'الجانب الأيسر وفحص الإصابات' }, detail: { en: 'Immobilize if severe back/limb trauma.', ar: 'ثبّت إذا كانت هناك إصابة عظام.' } },
      { action: { en: 'Seek obstetric evaluation', ar: 'فحص نساء وتوليد' }, detail: { en: 'Mandatory after any direct belly impact.', ar: 'إلزامي بعد أي صدمة للبطن.' } }
    ],
    whatNotToDo: { en: ['Do NOT assume everything is fine after a belly impact without fetal monitoring.'], ar: ['لا تفترض سلامة الجنين بعد صدمة البطن دون فحص طبي.'] },
    whenToCall: { en: ['Abdominal pain, bleeding, fluid leak, contractions, or reduced fetal movement.'], ar: ['ألم بطن، نزيف، نزول ماء، طلق، أو ضعف حركة الجنين.'] },
    aftercare: OB_AFTERCARE
  })
];
