import { makeGuide } from './guideHelpers';

const POISON_AFTERCARE = {
  monitor: { en: 'Monitor breathing, consciousness, vomiting, and mouth/throat swelling continuously.', ar: 'راقب التنفس والوعي والقيء وتورم الفم والحلق باستمرار.' },
  complications: { en: 'Esophageal burns (corrosives), respiratory depression (medications), organ toxicity, or aspiration.', ar: 'حروق المريء (المواد الكاوية)، تثبيط التنفس (الأدوية)، أو تسمم الأعضاء.' },
  evaluation: { en: 'Contact Poison Control or Emergency Services immediately with the exact product container/label.', ar: 'تواصل مع مركز السموم أو الإسعاف فوراً مع إحضار عبوة المادة.' },
  tellResponders: { en: 'Exact substance name, estimated amount, time of exposure, person’s age/weight, and route (swallowed, inhaled, skin, eye).', ar: 'اسم المادة الدقيق، الكمية التقريبية، وقت التعرض، عمر ووزن المصاب، وطريقة التعرض.' }
};

const POISON_WHAT_NOT = {
  en: [
    'NEVER induce vomiting (do NOT give salt water, ipecac, or stick fingers down throat) — corrosives burn the throat twice.',
    'NEVER try to neutralize acids with alkalis or vice versa.',
    'NEVER give milk, oil, or raw eggs unless explicitly instructed by Poison Control.'
  ],
  ar: [
    'لا تحفز القيء أبداً (لا تعطِ ماءً بملح ولا تضع أصابعك بالحلق) — المواد الكاوية تحرق المريء مرتين.',
    'لا تحاول معادلة الأحماض بالقلويات أو العكس أبداً.',
    'لا تعطِ حليباً أو زيتاً أو بيضاً نيئاً إلا بتعليمات صريحة من مركز السموم.'
  ]
};

export const CAT_H_GUIDES = [
  makeGuide({
    id: 'poison-household-cleaners',
    categoryId: 'H',
    title: { en: 'Household Cleaning Products', ar: 'منظفات المنزل الكيميائية' },
    summary: { en: 'Accidental ingestion or contact with detergents, drain/oven cleaners, or degreasers.', ar: 'ابتلاع أو ملامسة المنظفات المنزلية أو مسلكات البالوعات أو مزيلات الدهون.' },
    severity: 'critical',
    keywords: ['cleaning chemical', 'detergent', 'drain cleaner', 'swallowed cleaner', 'منظف منزلي', 'شرب منظف', 'فلاش'],
    warningSigns: { en: ['Burns around lips/mouth, drooling', 'Throat/stomach pain, vomiting, breathing trouble'], ar: ['حروق حول الشفاه أو الفم، سيلان لعاب', 'ألم بالحلق أو البطن، قيء، صعوبة تنفس'] },
    doThisNow: { en: 'Call Emergency Services / Poison Control IMMEDIATELY. Do NOT induce vomiting. Keep the container to show medical staff.', ar: 'اتصل بالإسعاف أو مركز السموم فوراً. لا تحفز القيء أبداً. احتفظ بالعبوة لعرضها على الطبيب.' },
    steps: [
      { action: { en: 'Call Poison Control / EMS', ar: 'اتصل بمركز السموم / الإسعاف' }, detail: { en: 'Read the exact ingredients from the bottle.', ar: 'اقرأ المكونات الدقيقة من العبوة.' } },
      { action: { en: 'Rinse mouth gently (if awake)', ar: 'مضمضة لطيفة بالماء (إذا كان واعياً)' }, detail: { en: 'Wipe away residue; do not force large drinks.', ar: 'امسح البقايا ولا تجبره على شرب كمية كبيرة.' } },
      { action: { en: 'Monitor airway & place on side if drowsy', ar: 'راقب التنفس وضعه على جانبه إذا نعس' }, detail: { en: 'Be ready for CPR if breathing stops.', ar: 'استعد للإنعاش إذا توقف التنفس.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Call Emergency Services / Poison Control immediately for all cleaning product ingestions.'], ar: ['اتصل بالإسعاف أو مركز السموم فوراً لأي ابتلاع منظفات.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-bleach',
    categoryId: 'H',
    title: { en: 'Bleach Exposure', ar: 'التعرض للكلور (المبيض)' },
    summary: { en: 'Swallowing, inhaling, or skin/eye contact with sodium hypochlorite bleach.', ar: 'ابتلاع أو استنشاق أو ملامسة الكلور المنزلي للجلد أو العين.' },
    severity: 'critical',
    keywords: ['bleach', 'clorox', 'hypochlorite', 'كلور', 'مبيض'],
    warningSigns: { en: ['Throat irritation, coughing, nausea', 'Eye/skin burning', 'Severe fumes if mixed with acid/ammonia'], ar: ['تهيج الحلق، سعال، غثيان', 'حرقة بالعين أو الجلد', 'أبخرة خانقة إذا خُلط بحمض'] },
    doThisNow: { en: 'Call Poison Control/EMS. Do NOT induce vomiting. For skin/eyes: flush 20 min with running water. For fumes: move to fresh air.', ar: 'اتصل بمركز السموم/الإسعاف. لا تحفز القيء. للجلد والعين: اغسل 20 دقيقة بالماء الجاري. للأبخرة: انتقل للهواء النقي.' },
    steps: [
      { action: { en: 'Identify route of exposure', ar: 'حدد طريقة التعرض' }, detail: { en: 'Ingestion, inhalation, skin, or eye.', ar: 'ابتلاع أو استنشاق أو جلد أو عين.' } },
      { action: { en: 'Flush skin/eyes or move to fresh air', ar: 'اغسل الجلد/العين أو انتقل للهواء' }, detail: { en: 'Rinse mouth gently if swallowed and alert.', ar: 'مضمضة لطيفة إذا ابتلع وكان واعياً.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Any ingestion, eye splash, or breathing difficulty.'], ar: ['أي ابتلاع أو إصابة بالعين أو صعوبة تنفس.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-acid',
    categoryId: 'H',
    title: { en: 'Acid Exposure', ar: 'التعرض للأحماض الكاوية' },
    summary: { en: 'Corrosive injury from toilet cleaners, battery acid, rust removers, or hydrochloric acid (Flash).', ar: 'إصابة كاوية من منظفات الحمامات القوية (الفلاش) أو حمض البطاريات.' },
    severity: 'critical',
    keywords: ['acid', 'battery acid', 'flash cleaner', 'hydrochloric', 'حمض', 'فلاش', 'ماء نار'],
    warningSigns: { en: ['Immediate severe burning pain', 'Whitened or charred tissue', 'Airway swelling'], ar: ['ألم حارق فوري شديد', 'تبييض أو تفحم الأنسجة', 'تورم مجرى الهواء'] },
    doThisNow: { en: 'Call Emergency Services. NEVER neutralize with baking soda or alkali. If on skin/eyes: flush 20–30 min with running water.', ar: 'اتصل بالإسعاف فوراً. لا تعادل الحمض ببيكربونات أو قلويات أبداً. على الجلد/العين: اغسل بماء جارٍ 20–30 دقيقة.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Corrosive ingestion requires urgent endoscopy/ER care.', ar: 'ابتلاع الأحماض يحتاج طوارئ فورية.' } },
      { action: { en: 'Flush external areas 20–30 min', ar: 'اغسل المناطق الخارجية 20–30 دقيقة' }, detail: { en: 'Remove contaminated clothes carefully.', ar: 'انزع الملابس الملوثة بحذر.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Call Emergency Services immediately for all acid exposures.'], ar: ['اتصل بالإسعاف فوراً لجميع حالات التعرض للأحماض.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-alkali',
    categoryId: 'H',
    title: { en: 'Alkali Exposure', ar: 'التعرض للقلويات الكاوية' },
    summary: { en: 'Deep liquefactive burns from lye, caustic soda (potash), drain openers, or ammonia.', ar: 'حروق عميقة من الصودا الكاوية (البطاس) أو مسلكات الصرف أو الأمونيا.' },
    severity: 'critical',
    keywords: ['alkali', 'caustic soda', 'lye', 'potash', 'ammonia', 'صودا كاوية', 'بطاس'],
    warningSigns: { en: ['Soapy/slippery feel on skin', 'Deep painless-looking or severe tissue damage', 'Drooling/hoarseness'], ar: ['ملمس صابوني على الجلد', 'تلف عميق بالأنسجة', 'سيلان لعاب وبحة صوت'] },
    doThisNow: { en: 'Call Emergency Services. Do NOT induce vomiting or give vinegar/lemon. Flush skin/eyes with running water for at least 30 minutes.', ar: 'اتصل بالإسعاف فوراً. لا تحفز القيء ولا تعطِ خلاً أو ليموناً. اغسل الجلد/العين بالماء الجاري 30 دقيقة على الأقل.' },
    steps: [
      { action: { en: 'Call Emergency Services / Poison Control', ar: 'اتصل بالإسعاف / مركز السموم' }, detail: { en: 'Alkalis penetrate deeper than acids.', ar: 'القلويات تخترق الأنسجة بعمق أكبر.' } },
      { action: { en: 'Flush continuously 30+ min', ar: 'اغسل باستمرار 30+ دقيقة' }, detail: { en: 'Keep flushing skin/eyes until slippery feel is gone.', ar: 'واصل الغسل حتى يزول الملمس الصابوني.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Call Emergency Services immediately for any alkali exposure.'], ar: ['اتصل بالإسعاف فوراً لأي تعرض للقلويات.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-medication-overdose',
    categoryId: 'H',
    title: { en: 'Medication Overdose', ar: 'الجرعة الزائدة من الأدوية' },
    summary: { en: 'Taking dangerous amounts of painkillers, sedatives, heart/blood pressure pills, or opioids.', ar: 'تناول كميات خطيرة من المسكنات أو المهدئات أو أدوية القلب والضغط.' },
    severity: 'critical',
    keywords: ['overdose', 'too many pills', 'paracetamol overdose', 'opioid', 'جرعة زائدة', 'أقراص'],
    warningSigns: { en: ['Extreme drowsiness, slow shallow breathing, pinpoint pupils', 'Nausea/vomiting, seizures, or collapse'], ar: ['نعاس شديد، تنفس بطيء سطحي', 'غثيان أو تشنجات أو إغماء'] },
    doThisNow: { en: 'Call Emergency Services / Poison Control immediately. Keep all pill bottles. If unresponsive and breathing: place in Recovery Position.', ar: 'اتصل بالإسعاف أو مركز السموم فوراً. احتفظ بعلب الدواء. إذا فقد الوعي ويتنفس: ضعه في وضع الإفاقة.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Note exact medication name, strength, and number of pills missing.', ar: 'سجّل اسم الدواء والتركيز وعدد الأقراص.' } },
      { action: { en: 'Recovery position or CPR', ar: 'وضع الإفاقة أو الإنعاش' }, detail: { en: 'Give naloxone if opioid overdose is suspected and available.', ar: 'راقب التنفس وابدأ الإنعاش إذا توقف.' }, illustration: 'recovery-position' }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Call Emergency Services immediately for any suspected overdose.'], ar: ['اتصل بالإسعاف فوراً لأي جرعة زائدة مشتبه بها.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-accidental-med',
    categoryId: 'H',
    title: { en: 'Accidental Medication Ingestion', ar: 'ابتلاع دواء بالخطأ' },
    summary: { en: 'Unintentional ingestion of someone else’s prescription or adult medication (especially in children/elderly).', ar: 'ابتلاع غير مقصود لدواء شخص آخر أو دواء بالغين (خاصة لدى الأطفال وكبار السن).' },
    severity: 'urgent',
    keywords: ['accidental pill', 'wrong medicine', 'swallowed medicine', 'ابتلاع دواء بالخطأ'],
    warningSigns: { en: ['Missing pills, open bottle', 'Drowsiness, dizziness, vomiting, or slow heart rate'], ar: ['أقراص مفقودة وعبوة مفتوحة', 'نعاس، دوخة، قيء، أو بطء نبض'] },
    doThisNow: { en: 'Call Poison Control or Emergency Services immediately with the medication bottle in hand — do NOT wait for symptoms.', ar: 'اتصل بمركز السموم أو الإسعاف فوراً والعبوة بيدك — لا تنتظر ظهور الأعراض.' },
    steps: [
      { action: { en: 'Remove remaining pills from mouth', ar: 'أخرج أي أقراص متبقية من الفم' }, detail: { en: 'Do not induce vomiting.', ar: 'لا تحفز القيء.' } },
      { action: { en: 'Call Poison Control immediately', ar: 'اتصل بمركز السموم فوراً' }, detail: { en: 'Even 1–2 adult heart/diabetes pills can be lethal to a toddler.', ar: 'حتى قرص أو قرصان من أدوية القلب أو السكري قد يكون خطيراً على الطفل.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Call immediately even if the person currently looks fine.'], ar: ['اتصل فوراً حتى لو بدا الشخص طبيعياً حالياً.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-pesticides',
    categoryId: 'H',
    title: { en: 'Pesticides Poisoning', ar: 'التسمم بالمبيدات الحشرية والزراعية' },
    summary: { en: 'Organophosphates, rodenticides, or agricultural sprays absorbed via swallowing, breathing, or skin.', ar: 'مبيدات زراعية أو سموم قوارض تُمتص بالبلع أو الاستنشاق أو الجلد.' },
    severity: 'critical',
    keywords: ['pesticide', 'rat poison', 'organophosphate', 'مبيد زراعي', 'سم فئران'],
    warningSigns: { en: ['Excessive sweating, salivation, tearing, pinpoint pupils', 'Vomiting, muscle twitching, breathing trouble'], ar: ['تعرق وسيلان لعاب ودموع غزيرة', 'قيء، ارتعاش عضلي، صعوبة تنفس'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. Wear gloves before removing contaminated clothes, wash skin with soap and water, and avoid self-contamination.', ar: 'اتصل بالإسعاف فوراً. ارتدِ قفازات قبل نزع الملابس الملوثة واغسل الجلد بالماء والصابون وتجنب تلوثك.' },
    steps: [
      { action: { en: 'Protect rescuer & remove clothes', ar: 'احمِ نفسك وانزع الملابس الملوثة' }, detail: { en: 'Wash skin thoroughly with soap and water.', ar: 'اغسل الجلد بالماء والصابون.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Bring label/container safely in a sealed bag.', ar: 'أحضر العبوة في كيس محكم.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Call Emergency Services immediately for all pesticide exposures.'], ar: ['اتصل بالإسعاف فوراً لجميع حالات التسمم بالمبيدات.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-insecticides',
    categoryId: 'H',
    title: { en: 'Household Insecticides', ar: 'المبيدات الحشرية المنزلية' },
    summary: { en: 'Exposure to ant/cockroach sprays, mosquito coils/liquids, or aerosol insecticides.', ar: 'التعرض لبخاخات الحشرات أو سوائل الناموس أو البودرة الحشرية.' },
    severity: 'urgent',
    keywords: ['insecticide', 'bug spray', 'mosquito liquid', 'مبيد حشري', 'بيروسول'],
    warningSigns: { en: ['Coughing, wheezing, headache, nausea', 'Eye/skin irritation'], ar: ['سعال وأزيز وصداع وغثيان', 'تهيج العين أو الجلد'] },
    doThisNow: { en: 'Move to fresh air, wash exposed skin/eyes with water for 15–20 minutes, and call Poison Control if swallowed.', ar: 'انتقل للهواء النقي، اغسل الجلد/العين بالماء 15–20 دقيقة، واتصل بمركز السموم إذا ابتُلع.' },
    steps: [
      { action: { en: 'Fresh air & wash skin/eyes', ar: 'هواء نقي وغسل الجلد والعين' }, detail: { en: 'Remove sprayed clothing.', ar: 'انزع الملابس الملوثة.' } },
      { action: { en: 'Call Poison Control if ingested', ar: 'اتصل بمركز السموم عند البلع' }, detail: { en: 'Do not induce vomiting (petroleum solvents can enter lungs).', ar: 'لا تحفز القيء.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Any ingestion (especially by children), breathing distress, or seizures.'], ar: ['أي ابتلاع (خاصة للأطفال) أو ضيق تنفس أو تشنجات.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-carbon-monoxide',
    categoryId: 'H',
    title: { en: 'Carbon Monoxide (Poisoning Pathway)', ar: 'التسمم بغاز أول أكسيد الكربون' },
    summary: { en: 'Silent, odorless toxic gas preventing blood from carrying oxygen.', ar: 'غاز سام بلا رائحة يمنع الدم من حمل الأكسجين.' },
    severity: 'critical',
    keywords: ['carbon monoxide', 'co gas', 'heater gas', 'أول أكسيد الكربون'],
    warningSigns: { en: ['Headache, nausea, dizziness, confusion', 'Multiple people sick in same room'], ar: ['صداع، غثيان، دوخة، ارتباك', 'إصابة أكثر من شخص معاً'] },
    doThisNow: { en: 'Evacuate everyone to fresh air immediately and call Emergency Services.', ar: 'أخرج الجميع للهواء الطلق فوراً واتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Get to fresh air immediately', ar: 'انتقل للهواء الطلق فوراً' }, detail: { en: 'Leave doors/windows open.', ar: 'اترك الأبواب والنوافذ مفتوحة.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Start CPR if unresponsive and not breathing.', ar: 'ابدأ الإنعاش إذا توقف التنفس.' } }
    ],
    whatNotToDo: { en: ['Do NOT stay indoors or go back inside without firefighters.'], ar: ['لا تبقَ بالداخل ولا تعد قبل فحص المكان.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-toxic-plants',
    categoryId: 'H',
    title: { en: 'Toxic Plants & Berries', ar: 'النباتات السامة' },
    summary: { en: 'Ingestion or skin sap contact with oleander, dieffenbachia, mushrooms, or unknown berries.', ar: 'ابتلاع أو ملامسة عصارة نباتات سامة كالدفلة أو الفطر البري.' },
    severity: 'urgent',
    keywords: ['toxic plant', 'poisonous berries', 'mushroom', 'oleander', 'نبات سام', 'فطر سام'],
    warningSigns: { en: ['Mouth swelling/burning, drooling', 'Vomiting, diarrhea, irregular heartbeat'], ar: ['تورم وحرقة بالفم، سيلان لعاب', 'قيء، إسهال، اضطراب نبض'] },
    doThisNow: { en: 'Remove any plant pieces from mouth, rinse gently with water, save a sample/photo of the plant, and call Poison Control.', ar: 'أخرج بقايا النبات من الفم، اشطف برفق بالماء، احتفظ بعينة أو صورة للنبات، واتصل بمركز السموم.' },
    steps: [
      { action: { en: 'Clear mouth & rinse', ar: 'نظف الفم واشطفه' }, detail: { en: 'Do not induce vomiting.', ar: 'لا تحفز القيء.' } },
      { action: { en: 'Identify plant & call Poison Control', ar: 'حدد النبات واتصل بمركز السموم' }, detail: { en: 'Take a photo of leaves, stem, and berries.', ar: 'صوّر الأوراق والثمار.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Swallowing unknown mushrooms/plants, mouth/throat swelling, or vomiting.'], ar: ['ابتلاع فطر أو نبات غير معروف، تورم الفم، أو قيء.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-chemical-ingestion',
    categoryId: 'H',
    title: { en: 'Chemical Ingestion Pathway', ar: 'مسار الإسعاف عند ابتلاع الكيماويات' },
    summary: { en: 'Dedicated protocol when any liquid or solid chemical has been swallowed.', ar: 'البروتوكول المخصص عند ابتلاع أي مادة كيميائية سائلة أو صلبة.' },
    severity: 'critical',
    keywords: ['swallowed chemical', 'chemical ingestion', 'ابتلاع مادة كيميائية'],
    warningSigns: { en: ['Lip/mouth burns, severe pain, vomiting, drowsiness'], ar: ['حروق الشفاه، ألم شديد، قيء، نعاس'] },
    doThisNow: { en: 'Call Emergency Services & Poison Control immediately. Do NOT induce vomiting and do NOT neutralize.', ar: 'اتصل بالإسعاف ومركز السموم فوراً. لا تحفز القيء ولا تحاول معادلة المادة.' },
    steps: [
      { action: { en: 'Keep container & call Poison Control', ar: 'احتفظ بالعبوة واتصل بمركز السموم' }, detail: { en: 'Follow their exact instructions.', ar: 'اتبع تعليماتهم بدقة.' } },
      { action: { en: 'Place in recovery position if drowsy', ar: 'وضع الإفاقة إذا كان نعساناً' }, detail: { en: 'Prevents choking on vomit.', ar: 'يمنع الاختناق بالقيء.' }, illustration: 'recovery-position' }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Call Emergency Services immediately for all chemical ingestions.'], ar: ['اتصل بالإسعاف فوراً لأي ابتلاع كيميائي.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-chemical-skin',
    categoryId: 'H',
    title: { en: 'Chemical Skin Exposure Pathway', ar: 'مسار الإسعاف عند ملامسة الكيماويات للجلد' },
    summary: { en: 'Dedicated decontamination protocol when chemicals splash onto skin or clothing.', ar: 'بروتوكول التطهير المخصص عند انسكاب الكيماويات على الجلد أو الملابس.' },
    severity: 'urgent',
    keywords: ['chemical on skin', 'splash skin', 'مادة كيميائية على الجلد'],
    warningSigns: { en: ['Stinging, redness, blistering, or slippery/soapy skin'], ar: ['لسعة، احمرار، فقاعات، أو ملمس صابوني'] },
    doThisNow: { en: 'Brush off dry powder first, remove contaminated clothes, and flush with cool running water for 20–30 minutes.', ar: 'انفض البودرة الجافة أولاً، انزع الملابس الملوثة، واغسل بماء جارٍ بارد 20–30 دقيقة.' },
    steps: [
      { action: { en: 'Brush dry powder, then flush 20–30 min', ar: 'انفض البودرة ثم اغسل 20–30 دقيقة' }, detail: { en: 'Keep runoff away from healthy skin and eyes.', ar: 'وجّه الماء بعيداً عن الجلد السليم والعين.' } },
      { action: { en: 'Remove clothes & jewelry', ar: 'انزع الملابس والمجوهرات' }, detail: { en: 'Cut clothes off if pulling over head risks face/eye splash.', ar: 'قص الملابس إذا كان خلعها يهدد الوجه.' } }
    ],
    whatNotToDo: POISON_WHAT_NOT,
    whenToCall: { en: ['Large area, corrosive acid/alkali, blistering, or systemic symptoms.'], ar: ['مساحة كبيرة، أحماض أو قلويات، فقاعات، أو أعراض عامة.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-chemical-eye',
    categoryId: 'H',
    title: { en: 'Chemical Eye Exposure Pathway', ar: 'مسار الإسعاف عند دخول الكيماويات للعين' },
    summary: { en: 'Time-critical eye irrigation to prevent permanent corneal damage and blindness.', ar: 'غسل فوري للعين لمنع تلف القرنية الدائم وفقدان البصر.' },
    severity: 'critical',
    keywords: ['chemical in eye', 'bleach in eye', 'spray in eye', 'كيماويات في العين'],
    warningSigns: { en: ['Intense eye pain, spasm of eyelids, blurred vision'], ar: ['ألم شديد بالعين، تشنج الجفون، تشوش الرؤية'] },
    doThisNow: { en: 'Flush eye IMMEDIATELY with clean running water for 20–30 minutes, tilting head so injured eye is lowest.', ar: 'اغسل العين فوراً بماء جارٍ نظيف 20–30 دقيقة مع إمالة الرأس للجهة المصابة.' },
    steps: [
      { action: { en: 'Hold eyelids open & flush 20–30 min', ar: 'افتح الجفنين واغسل 20–30 دقيقة' }, detail: { en: 'Start within seconds — every second counts.', ar: 'ابدأ خلال ثوانٍ — كل ثانية مهمة.' } },
      { action: { en: 'Go directly to ER / Eye Emergency', ar: 'توجه فوراً لطوارئ العيون' }, detail: { en: 'Bring chemical container.', ar: 'أحضر عبوة المادة.' } }
    ],
    whatNotToDo: { en: ['Do NOT rub the eye.', 'Do NOT use neutralizing drops.'], ar: ['لا تفرك العين.', 'لا تستخدم قطرات معادلة.'] },
    whenToCall: { en: ['Call Emergency Services / go to ER immediately for all chemical eye splashes.'], ar: ['توجه للطوارئ فوراً لجميع إصابات العين الكيميائية.'] },
    aftercare: POISON_AFTERCARE
  }),
  makeGuide({
    id: 'poison-fumes-inhalation',
    categoryId: 'H',
    title: { en: 'Fumes & Inhalation Exposure Pathway', ar: 'مسار الإسعاف عند استنشاق الأبخرة' },
    summary: { en: 'Dedicated airway & evacuation protocol for toxic gas, smoke, or chemical vapor inhalation.', ar: 'بروتوكول الإخلاء ومجرى الهواء عند استنشاق الغازات أو الأبخرة السامة.' },
    severity: 'critical',
    keywords: ['inhaled fumes', 'gas inhalation', 'استنشاق أبخرة'],
    warningSigns: { en: ['Coughing, choking, dizziness, headache, wheezing'], ar: ['سعال، اختناق، دوخة، صداع، أزيز'] },
    doThisNow: { en: 'Move to fresh air immediately without putting yourself at risk, loosen tight clothing, and call Emergency Services.', ar: 'انتقل للهواء النقي فوراً دون تعريض نفسك للخطر، فك الملابس الضيقة، واتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Evacuate to fresh air', ar: 'أخلِ إلى هواء نقي' }, detail: { en: 'Ventilate area only if safe from outside.', ar: 'هوِّ المكان بأمان من الخارج.' } },
      { action: { en: 'Monitor breathing & call EMS', ar: 'راقب التنفس واتصل بالإسعاف' }, detail: { en: 'Start CPR if breathing stops.', ar: 'ابدأ الإنعاش إذا توقف التنفس.' } }
    ],
    whatNotToDo: { en: ['Do NOT enter confined spaces (wells, tanks, closed bathrooms) without breathing gear.'], ar: ['لا تدخل أماكن مغلقة مليئة بالغازات دون حماية تنفسية.'] },
    whenToCall: { en: ['Call Emergency Services for any breathing symptoms, dizziness, or loss of consciousness.'], ar: ['اتصل بالإسعاف لأي أعراض تنفسية أو دوخة أو فقدان وعي.'] },
    aftercare: POISON_AFTERCARE
  })
];
