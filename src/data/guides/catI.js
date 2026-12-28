import { makeGuide } from './guideHelpers';

const ALLERGY_AFTERCARE = {
  monitor: { en: 'Watch for biphasic (second-wave) allergic symptoms returning 4–12 hours after initial recovery.', ar: 'راقب عودة أعراض الحساسية (الموجة الثانية) خلال 4–12 ساعة بعد التحسن الأولي.' },
  complications: { en: 'Airway closure, anaphylactic shock, or cardiac arrest.', ar: 'انسداد مجرى الهواء، الصدمة التحسسية، أو توقف القلب.' },
  evaluation: { en: 'EVERY person who experiences severe allergy or uses an adrenaline auto-injector MUST go to the hospital for observation.', ar: 'كل من يصاب بحساسية شديدة أو يستخدم قلم الإبينفرين يجب نقله للمستشفى للمراقبة.' },
  tellResponders: { en: 'Suspected trigger (food, sting, medication), time of onset, and exact time any adrenaline auto-injector was given.', ar: 'المحفز المشتبه به (طعام، لدغة، دواء)، وقت بدء الأعراض، ووقت إعطاء قلم الإبينفرين.' }
};

export const CAT_I_GUIDES = [
  makeGuide({
    id: 'allergy-mild',
    categoryId: 'I',
    title: { en: 'Mild Allergic Reactions', ar: 'ردود الفعل التحسسية الخفيفة' },
    summary: { en: 'Localized hives, itching, mild rash, or sneezing without breathing or swallowing symptoms.', ar: 'طفح جلدي موضعي أو حكة أو عطس خفيف دون أي أعراض بالتنفس أو البلع.' },
    severity: 'moderate',
    keywords: ['mild allergy', 'hives', 'itchy rash', 'حساسية خفيفة', 'طفح جلدي'],
    warningSigns: { en: ['Localized itchy red bumps (hives)', 'Mild runny nose or sneezing', 'NO lip/tongue swelling and NO breathing trouble'], ar: ['طفح جلدي أحمر مثير للحكة', 'رشح أو عطس خفيف', 'عدم وجود تورم بالشفاه أو صعوبة بالتنفس'] },
    doThisNow: { en: 'Remove the trigger if possible, apply a cool compress to itchy skin, and monitor closely for any signs of progression to anaphylaxis.', ar: 'أبعد المحفز إن أمكن، ضع كمادة باردة على الجلد، وراقب عن كثب أي تطور لأعراض خطيرة.' },
    steps: [
      { action: { en: 'Stop exposure to trigger', ar: 'أوقف التعرض للمحفز' }, detail: { en: 'Stop eating the food or remove the stinger.', ar: 'توقف عن تناول الطعام أو أزل إبرة اللدغة.' } },
      { action: { en: 'Cool compress & prescribed antihistamine', ar: 'كمادة باردة ومضاد هيستامين موصوف' }, detail: { en: 'Use only an antihistamine previously approved for the person.', ar: 'استخدم فقط مضاد هيستامين موصوف مسبقاً.' } },
      { action: { en: 'Watch for red flags', ar: 'راقب علامات الخطر' }, detail: { en: 'If wheezing, swelling, or dizziness starts, treat as anaphylaxis immediately.', ar: 'إذا ظهر أزيز أو تورم أو دوخة، تعامل كحساسية مفرطة فوراً.' } }
    ],
    whatNotToDo: { en: ['Do NOT assume mild allergy cannot escalate quickly.', 'Do NOT give unprescribed medications to children.'], ar: ['لا تفترض أن الحساسية الخفيفة لن تتطور سريعاً.', 'لا تعطِ أدوية غير موصوفة للأطفال.'] },
    whenToCall: { en: ['Any lip/tongue/throat swelling, hoarseness, wheezing, vomiting, or dizziness.'], ar: ['أي تورم بالشفاه أو اللسان أو الحلق أو بحة صوت أو أزيز أو دوخة.'] },
    aftercare: ALLERGY_AFTERCARE
  }),
  makeGuide({
    id: 'allergy-severe',
    categoryId: 'I',
    title: { en: 'Severe Allergic Reactions', ar: 'الحساسية الشديدة' },
    summary: { en: 'Rapidly spreading systemic allergic response involving breathing, swelling, or blood pressure drop.', ar: 'تفاعل تحسسي شديد سريع الانتشار يؤثر على التنفس أو التورم أو ضغط الدم.' },
    severity: 'critical',
    keywords: ['severe allergy', 'swelling allergy', 'wheezing allergy', 'حساسية شديدة'],
    warningSigns: { en: ['Swollen face, lips, or eyelids', 'Difficulty breathing, wheezing, or persistent cough', 'Dizziness or widespread hives'], ar: ['تورم الوجه أو الشفاه أو الجفون', 'صعوبة تنفس أو أزيز أو سعال مستمر', 'دوخة أو طفح منتشر'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY and use the person’s prescribed adrenaline auto-injector (EpiPen) into the outer mid-thigh if available.', ar: 'اتصل بالإسعاف فوراً واستخدم قلم الإبينفرين الموصوف في عضلة الفخذ الخارجية إذا توفر.' },
    steps: [
      { action: { en: 'Use prescribed adrenaline auto-injector', ar: 'استخدم قلم الإبينفرين الموصوف' }, detail: { en: 'Inject into outer mid-thigh (even through clothing), hold 3–10 seconds per device instructions.', ar: 'احقن في منتصف الفخذ الخارجي وثبّت 3–10 ثوانٍ.' }, illustration: 'epipen' },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Even if symptoms improve after injection.', ar: 'حتى لو تحسنت الأعراض بعد الحقنة.' } },
      { action: { en: 'Position safely', ar: 'الوضعية الآمنة' }, detail: { en: 'Sit upright if breathing is hard; lay flat with legs raised if dizzy/faint. Do NOT stand them up.', ar: 'اجلس منتصباً لصعوبة التنفس، أو استلقِ أفقياً إذا كان دائخاً.' } }
    ],
    whatNotToDo: { en: ['NEVER make an anaphylaxis victim stand or walk.', 'Do NOT rely on antihistamines alone for severe reactions.'], ar: ['لا تجعل مصاب الحساسية الشديدة يقف أو يمشي أبداً.', 'لا تعتمد على مضادات الهيستامين وحدها.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: ALLERGY_AFTERCARE
  }),
  makeGuide({
    id: 'allergy-anaphylaxis',
    categoryId: 'I',
    title: { en: 'Anaphylaxis (Life-Threatening Shock)', ar: 'الصدمة التحسسية (التأق)' },
    summary: { en: 'Sudden, fatal allergic emergency causing airway swelling and severe blood pressure collapse.', ar: 'طوارئ تحسسية مفاجئة وقاتلة تسبب تورم مجرى الهواء وهبوطاً حاداً في الضغط.' },
    severity: 'critical',
    keywords: ['anaphylaxis', 'epipen', 'anaphylactic shock', 'throat closing', 'صدمة تحسسية', 'إبينفرين'],
    warningSigns: { en: ['Airway: throat tightness, hoarse voice, stridor', 'Breathing: wheezing, shortness of breath', 'Circulation: pale/clammy, dizzy, fainting, collapse'], ar: ['مجرى الهواء: ضيق الحلق، بحة الصوت', 'التنفس: أزيز وضيق نفس', 'الدورة الدموية: شحوب، دوخة، إغماء'] },
    doThisNow: { en: '1. Inject prescribed Adrenaline (EpiPen) into outer mid-thigh NOW. 2. Call Emergency Services. 3. Lay flat (or sit up if breathing is harder).', ar: '1. احقن قلم الإبينفرين في الفخذ الخارجي الآن. 2. اتصل بالإسعاف فوراً. 3. أرح المصاب مستلقياً (أو جالساً إذا صعب التنفس).' },
    steps: [
      { action: { en: 'Inject Adrenaline (EpiPen) into outer thigh', ar: 'احقن الإبينفرين في الفخذ الخارجي' }, detail: { en: 'Blue to the sky, orange/needle to the thigh. Hold firmly for 3–10 sec.', ar: 'اضغط بقوة في منتصف الفخذ الخارجي وثبّت 3–10 ثوانٍ.' }, illustration: 'epipen' },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'State "Anaphylaxis".', ar: 'أبلغ عن "صدمة تحسسية".' } },
      { action: { en: 'Second dose if no improvement in 5–15 min', ar: 'جرعة ثانية إذا لم يتحسن خلال 5–15 دقيقة' }, detail: { en: 'Use a second auto-injector in the other thigh if symptoms persist.', ar: 'استخدم قلماً ثانياً في الفخذ الآخر إذا استمرت الأعراض.' } }
    ],
    whatNotToDo: { en: ['Do NOT stand the person up (can cause sudden cardiac arrest).', 'Do NOT delay adrenaline to try oral antihistamines.'], ar: ['لا توقف المصاب على قدميه أبداً.', 'لا تؤخر الإبينفرين لتجربة أقراص الحساسية.'] },
    whenToCall: { en: ['Call Emergency Services immediately for every case of anaphylaxis.'], ar: ['اتصل بالإسعاف فوراً في جميع حالات الصدمة التحسسية.'] },
    aftercare: ALLERGY_AFTERCARE
  }),
  makeGuide({
    id: 'allergy-insect-stings',
    categoryId: 'I',
    title: { en: 'Allergic Reaction to Insect Stings', ar: 'الحساسية من لدغات الحشرات' },
    summary: { en: 'Bee, wasp, or hornet stings triggering mild local swelling or dangerous systemic anaphylaxis.', ar: 'لدغات النحل أو الدبابير التي تسبب تورماً موضعياً أو صدمة تحسسية خطيرة.' },
    severity: 'urgent',
    keywords: ['bee sting allergy', 'wasp sting', 'stinger', 'حساسية لدغة نحلة', 'دبور'],
    warningSigns: { en: ['Local pain, redness, swelling', 'Systemic: hives elsewhere, facial/throat swelling, wheezing'], ar: ['ألم واحمرار موضعي', 'أعراض عامة: طفح منتشر، تورم الوجه/الحلق، أزيز'] },
    doThisNow: { en: 'Scrape out any visible stinger sideways with a card edge (do not squeeze venom sac), wash, apply cold pack, and watch for anaphylaxis.', ar: 'اكشط إبرة النحلة جانبياً ببطاقة صلبة (دون عصر كيس السم)، اغسل المكان، ضع كمادة باردة، وراقب علامات التحسس الشديد.' },
    steps: [
      { action: { en: 'Scrape stinger out sideways', ar: 'اكشط الإبرة جانبياً' }, detail: { en: 'Use a fingernail or credit card edge.', ar: 'بطرف بطاقة أو ظفر دون عصرها.' } },
      { action: { en: 'Wash & apply wrapped cold pack', ar: 'اغسل وضع كمادة باردة' }, detail: { en: 'Reduces pain and swelling.', ar: 'لتخفيف الألم والتورم.' } },
      { action: { en: 'Use EpiPen & call EMS if systemic', ar: 'استخدم الإبينفرين واتصل بالإسعاف عند الأعراض العامة' }, detail: { en: 'If breathing or swelling beyond sting site occurs.', ar: 'إذا ظهر ضيق تنفس أو تورم بالوجه.' } }
    ],
    whatNotToDo: { en: ['Do NOT squeeze a bee stinger with tweezers (pushes more venom in).'], ar: ['لا تعصر إبرة النحلة بالملقاط لأن ذلك يضخ المزيد من السم.'] },
    whenToCall: { en: ['Sting inside mouth/throat, or any sign of anaphylaxis.'], ar: ['لدغة داخل الفم أو الحلق، أو أي علامة لصدمة تحسسية.'] },
    aftercare: ALLERGY_AFTERCARE
  }),
  makeGuide({
    id: 'allergy-food',
    categoryId: 'I',
    title: { en: 'Food Allergies', ar: 'حساسية الطعام' },
    summary: { en: 'Allergic reaction after eating peanuts, tree nuts, shellfish, milk, eggs, or sesame.', ar: 'تفاعل تحسسي بعد تناول الفول السوداني أو المكسرات أو المأكولات البحرية أو الألبان أو البيض.' },
    severity: 'critical',
    keywords: ['food allergy', 'peanut allergy', 'shellfish', 'حساسية طعام', 'فول سوداني'],
    warningSigns: { en: ['Tingling mouth, lip swelling, hives', 'Vomiting, abdominal cramps, wheezing, throat tightness'], ar: ['وخز بالفم، تورم الشفاه، طفح', 'قيء، مغص، أزيز، ضيق بالحلق'] },
    doThisNow: { en: 'Stop eating immediately. If any breathing, throat, or dizziness symptoms appear: inject prescribed EpiPen and call Emergency Services.', ar: 'توقف عن الأكل فوراً. عند ظهور أي ضيق تنفس أو تورم حلق أو دوخة: احقن الإبينفرين واتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Stop eating & rinse mouth', ar: 'توقف عن الأكل واشطف الفم' }, detail: { en: 'Do not swallow remaining food.', ar: 'لا تبتلع ما تبقى بالفم.' } },
      { action: { en: 'Use EpiPen immediately if severe', ar: 'استخدم الإبينفرين فوراً للحالات الشديدة' }, detail: { en: 'Inject into outer mid-thigh.', ar: 'في منتصف الفخذ الخارجي.' }, illustration: 'epipen' }
    ],
    whatNotToDo: { en: ['Do NOT induce vomiting.', 'Do NOT ignore throat tightness or hoarseness.'], ar: ['لا تحفز القيء.', 'لا تتجاهل ضيق الحلق أو بحة الصوت.'] },
    whenToCall: { en: ['Any throat, breathing, facial swelling, or dizziness symptoms.'], ar: ['أي أعراض بالحلق أو التنفس أو تورم الوجه أو الدوخة.'] },
    aftercare: ALLERGY_AFTERCARE
  }),
  makeGuide({
    id: 'allergy-medication',
    categoryId: 'I',
    title: { en: 'Medication Allergic Reactions', ar: 'الحساسية الدوائية' },
    summary: { en: 'Allergic reactions to antibiotics (e.g., penicillin), painkillers, or contrast/injections.', ar: 'تفاعلات تحسسية تجاه المضادات الحيوية أو المسكنات أو الحقن.' },
    severity: 'critical',
    keywords: ['drug allergy', 'penicillin allergy', 'medication rash', 'حساسية دواء'],
    warningSigns: { en: ['Rash/hives after taking medicine', 'Swelling of face/throat, wheezing, dizziness'], ar: ['طفح جلدي بعد تناول الدواء', 'تورم الوجه/الحلق، أزيز، دوخة'] },
    doThisNow: { en: 'Stop the medication immediately. If severe symptoms appear, use prescribed adrenaline and call Emergency Services. Keep the drug packaging.', ar: 'أوقف الدواء فوراً. إذا ظهرت أعراض شديدة استخدم الإبينفرين واتصل بالإسعاف. احتفظ بعلبة الدواء.' },
    steps: [
      { action: { en: 'Stop the medication', ar: 'أوقف الدواء فوراً' }, detail: { en: 'Do not take another dose.', ar: 'لا تأخذ جرعة أخرى.' } },
      { action: { en: 'Treat severe signs with EpiPen + EMS', ar: 'عالج الأعراض الشديدة بالإبينفرين والإسعاف' }, detail: { en: 'Bring medication name to doctors.', ar: 'أبلغ الأطباء باسم الدواء.' } }
    ],
    whatNotToDo: { en: ['Do NOT take another dose to "test" it.'], ar: ['لا تأخذ جرعة أخرى لتجربتها.'] },
    whenToCall: { en: ['Breathing difficulty, facial/throat swelling, blistering rash, or fainting.'], ar: ['صعوبة تنفس، تورم وجه/حلق، طفح متقرح، أو إغماء.'] },
    aftercare: ALLERGY_AFTERCARE
  }),
  makeGuide({
    id: 'allergy-facial-swelling',
    categoryId: 'I',
    title: { en: 'Allergic Facial Swelling (Angioedema)', ar: 'تورم الوجه التحسسي' },
    summary: { en: 'Rapid swelling of eyelids, lips, cheeks, or face — high risk of spreading to the airway.', ar: 'تورم سريع في الجفون أو الشفاه أو الوجه — خطر مرتفع لامتداده لمجرى الهواء.' },
    severity: 'critical',
    keywords: ['facial swelling', 'swollen lips', 'angioedema', 'تورم الوجه', 'تورم الشفاه'],
    warningSigns: { en: ['Puffy eyes/lips developing rapidly', 'Any change in voice or swallowing'], ar: ['انتفاخ سريع بالعينين أو الشفاه', 'أي تغير في الصوت أو البلع'] },
    doThisNow: { en: 'Call Emergency Services immediately if swelling is rapid or accompanied by throat/breathing symptoms. Use prescribed EpiPen if available.', ar: 'اتصل بالإسعاف فوراً إذا كان التورم سريعاً أو صاحبه أعراض بالحلق/التنفس، واستخدم الإبينفرين الموصوف.' },
    steps: [
      { action: { en: 'Check voice & breathing', ar: 'افحص الصوت والتنفس' }, detail: { en: 'Hoarseness or trouble swallowing means airway involvement.', ar: 'البحة أو صعوبة البلع تعني تأثر مجرى الهواء.' } },
      { action: { en: 'Call EMS & use EpiPen if prescribed', ar: 'اتصل بالإسعاف واستخدم الإبينفرين' }, detail: { en: 'Sit upright if breathing is affected.', ar: 'اجلس منتصباً إذا تأثر التنفس.' } }
    ],
    whatNotToDo: { en: ['Do NOT go to sleep hoping rapid facial swelling will go down.'], ar: ['لا تنم متوقعاً زوال تورم الوجه السريع.'] },
    whenToCall: { en: ['Call Emergency Services immediately for rapid facial/lip swelling.'], ar: ['اتصل بالإسعاف فوراً لتورم الوجه أو الشفاه السريع.'] },
    aftercare: ALLERGY_AFTERCARE
  }),
  makeGuide({
    id: 'allergy-tongue-throat',
    categoryId: 'I',
    title: { en: 'Tongue & Throat Swelling', ar: 'تورم اللسان والحلق' },
    summary: { en: 'IMMEDIATE AIRWAY EMERGENCY — swelling of tongue or throat can block breathing within minutes.', ar: 'طوارئ فورية لمجرى الهواء — تورم اللسان أو الحلق قد يسد التنفس خلال دقائق.' },
    severity: 'critical',
    keywords: ['tongue swelling', 'throat swelling', 'cant swallow', 'تورم اللسان', 'تورم الحلق', 'اختناق حساسية'],
    warningSigns: { en: ['Tongue feels thick or visibly swollen', 'Hoarse voice, stridor, drooling, trouble breathing'], ar: ['تضخم اللسان', 'بحة صوت، صفير، سيلان لعاب، صعوبة تنفس'] },
    doThisNow: { en: 'INJECT ADRENALINE (EpiPen) INTO OUTER THIGH AND CALL EMERGENCY SERVICES IMMEDIATELY.', ar: 'احقن قلم الإبينفرين في الفخذ الخارجي واتصل بالإسعاف فوراً!' },
    steps: [
      { action: { en: 'Inject EpiPen immediately', ar: 'احقن الإبينفرين فوراً' }, detail: { en: 'Do not wait — airway can close rapidly.', ar: 'لا تنتظر — مجرى الهواء قد ينسد سريعاً.' }, illustration: 'epipen' },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Keep person sitting upright if conscious and breathing.', ar: 'أبقِ المصاب جالساً منتصباً إذا كان واعياً.' } }
    ],
    whatNotToDo: { en: ['Do NOT give food, water, or oral pills (choking hazard).'], ar: ['لا تعطِ طعاماً أو ماءً أو أقراصاً (خطر اختناق).'] },
    whenToCall: { en: ['Call Emergency Services IMMEDIATELY.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: ALLERGY_AFTERCARE
  })
];
