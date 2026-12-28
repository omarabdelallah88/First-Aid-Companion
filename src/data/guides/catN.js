import { makeGuide } from './guideHelpers';

const OTHER_AFTERCARE = {
  monitor: { en: 'Monitor breathing, blood sugar (if diabetic), hydration, and symptom progression.', ar: 'راقب التنفس، سكر الدم (لمريض السكري)، الترطيب، وتطور الأعراض.' },
  complications: { en: 'Hypoglycemic coma, diabetic ketoacidosis, respiratory failure, or acute surgical abdomen.', ar: 'غيبوبة هبوط السكر، الحماض الكيتوني، فشل التنفس، أو بطن جراحي حاد.' },
  evaluation: { en: 'Prompt medical follow-up is needed for any severe or recurrent episode.', ar: 'المتابعة الطبية السريعة ضرورية لأي نوبة شديدة أو متكررة.' },
  tellResponders: { en: 'Known chronic conditions (asthma, diabetes), medications/insulin taken, and onset time.', ar: 'الأمراض المزمنة (ربو، سكري)، الأدوية/الأنسولين، ووقت بدء الأعراض.' }
};

export const CAT_N_GUIDES = [
  makeGuide({
    id: 'other-abdominal-pain',
    categoryId: 'N',
    title: { en: 'Severe Abdominal Pain', ar: 'ألم البطن الشديد' },
    summary: { en: 'Sudden or worsening belly pain (appendicitis, kidney stone, obstruction, ectopic pregnancy).', ar: 'ألم بطن مفاجئ أو متفاقم (زائدة دودية، حصوة، انسداد معوي).' },
    severity: 'urgent',
    keywords: ['severe stomach pain', 'abdominal pain', 'appendicitis', 'ألم بطن شديد', 'مغص حاد'],
    warningSigns: { en: ['Hard, rigid, board-like belly', 'Fever, persistent vomiting, blood in stool/vomit, fainting'], ar: ['بطن صلب ومتيبس', 'حمى، قيء مستمر، دم بالقيء أو البراز، إغماء'] },
    doThisNow: { en: 'Have the person rest in a comfortable position (often knees bent), give NOTHING to eat or drink, and seek urgent medical care.', ar: 'أرح المصاب في وضع مريح (غالباً مع ثني الركبتين)، لا تعطه طعاماً أو شراباً، وتوجه للطوارئ.' },
    steps: [
      { action: { en: 'Rest with knees bent', ar: 'راحة مع ثني الركبتين' }, detail: { en: 'Relieves abdominal tension.', ar: 'يخفف شد البطن.' } },
      { action: { en: 'Nothing by mouth & seek ER', ar: 'امتنع عن الأكل والشرب وتوجه للطوارئ' }, detail: { en: 'In case emergency surgery is required.', ar: 'تحسباً للحاجة لجراحة عاجلة.' } }
    ],
    whatNotToDo: { en: ['Do NOT give strong painkillers or laxatives before a doctor examines them.', 'Do NOT apply heat pads to suspected appendicitis.'], ar: ['لا تعطِ مسكنات قوية أو ملينات قبل الفحص الطبي.', 'لا تضع كمادات ساخنة.'] },
    whenToCall: { en: ['Rigid abdomen, fainting, high fever, blood in vomit/stool, or pregnancy.'], ar: ['تصلب البطن، إغماء، حمى شديدة، دم بالقيء/البراز، أو حمل.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-vomiting-diarrhea',
    categoryId: 'N',
    title: { en: 'Severe Vomiting & Diarrhea', ar: 'القيء والإسهال الشديد' },
    summary: { en: 'Acute gastroenteritis or food poisoning risking rapid dehydration.', ar: 'نزلة معوية أو تسمم غذائي يهدد بجفاف سريع.' },
    severity: 'moderate',
    keywords: ['vomiting', 'diarrhea', 'food poisoning', 'stomach flu', 'قيء', 'إسهال', 'تسمم غذائي'],
    warningSigns: { en: ['Unable to keep any fluids down for 12–24 hours', 'Bloody stool/vomit, high fever, severe dizziness'], ar: ['عجز عن الاحتفاظ بالسوائل 12–24 ساعة', 'دم بالبراز أو القيء، حمى، دوخة شديدة'] },
    doThisNow: { en: 'Take tiny, frequent sips of Oral Rehydration Solution (ORS) or water every 5–10 minutes.', ar: 'تناول رشفات صغيرة متكررة من محلول معالجة الجفاف أو الماء كل 5–10 دقائق.' },
    steps: [
      { action: { en: 'Sip ORS frequently', ar: 'رشفات محلول معالجة الجفاف' }, detail: { en: 'Avoid gulping large glasses at once.', ar: 'تجنب شرب كوب كامل دفعة واحدة.' } },
      { action: { en: 'Rest & watch hydration', ar: 'راحة ومراقبة الترطيب' }, detail: { en: 'Seek care if urine stops or dizziness develops.', ar: 'راجع الطبيب إذا انقطع البول أو ظهرت دوخة.' } }
    ],
    whatNotToDo: { en: ['Do NOT force heavy meals or sugary/caffeinated drinks.'], ar: ['لا تجبر المصاب على أطعمة ثقيلة أو مشروبات غازية.'] },
    whenToCall: { en: ['Bloody diarrhea, green/bloody vomit, severe dehydration, or infant/elderly victim.'], ar: ['إسهال دموي، قيء دموي، جفاف شديد، أو إذا كان رضيعاً أو مسناً.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-dehydration',
    categoryId: 'N',
    title: { en: 'Dehydration', ar: 'الجفاف' },
    summary: { en: 'Body fluid and electrolyte depletion from heat, illness, or inadequate intake.', ar: 'نقص سوائل وأملاح الجسم بسبب الحر أو المرض.' },
    severity: 'urgent',
    keywords: ['dehydration', 'dry mouth', 'dark urine', 'جفاف'],
    warningSigns: { en: ['Extreme thirst, dark/no urine, dizziness on standing, confusion'], ar: ['عطش شديد، بول داكن أو منعدم، دوخة عند الوقوف، ارتباك'] },
    doThisNow: { en: 'Move to a cool place and sip Oral Rehydration Solution (ORS) slowly if conscious and able to swallow.', ar: 'انتقل لمكان بارد واشرب محلول معالجة الجفاف ببطء إذا كنت واعياً.' },
    steps: [
      { action: { en: 'Sip ORS or water slowly', ar: 'اشرب محلول الجفاف ببطء' }, detail: { en: 'Small sips every few minutes.', ar: 'رشفات صغيرة متكررة.' } },
      { action: { en: 'Seek IV fluids if confused/vomiting', ar: 'سوائل وريدية عند الارتباك أو القيء' }, detail: { en: 'Go to ER if unable to drink.', ar: 'توجه للطوارئ عند العجز عن الشرب.' } }
    ],
    whatNotToDo: { en: ['Do NOT give fluids to someone who is drowsy or unconscious.'], ar: ['لا تعطِ سوائل لشخص نعسان أو فاقد للوعي.'] },
    whenToCall: { en: ['Confusion, fainting, rapid heartbeat, or inability to keep fluids down.'], ar: ['ارتباك، إغماء، تسارع نبض، أو عجز عن الشرب.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-severe-nosebleeds',
    categoryId: 'N',
    title: { en: 'Severe Nosebleeds', ar: 'نزيف الأنف الشديد' },
    summary: { en: 'Heavy or prolonged epistaxis, especially in older adults, high blood pressure, or blood-thinner users.', ar: 'رعاف غزير أو مطول، خاصة لدى كبار السن أو مرضى الضغط أو مستخدمي مسيلات الدم.' },
    severity: 'urgent',
    keywords: ['severe nosebleed', 'wont stop nosebleed', 'نزيف أنف شديد'],
    warningSigns: { en: ['Bleeding >20 minutes', 'Swallowing large amounts of blood, dizziness'], ar: ['نزيف > 20 دقيقة', 'بلع كمية كبيرة من الدم، دوخة'] },
    doThisNow: { en: 'Sit upright leaning FORWARD and pinch the soft lower nose continuously for 15 minutes. Go to ER if it persists beyond 20 minutes.', ar: 'اجلس مائلاً للأمام واضغط على الجزء اللين من الأنف 15 دقيقة متواصلة. توجه للطوارئ إذا استمر أكثر من 20 دقيقة.' },
    steps: [
      { action: { en: 'Lean forward & pinch 15 min', ar: 'أمل للأمام واضغط 15 دقيقة' }, detail: { en: 'Spit out blood rather than swallowing.', ar: 'ابصق الدم ولا تبتلعه.' } },
      { action: { en: 'Go to ER if >20 min', ar: 'توجه للطوارئ إذا تجاوز 20 دقيقة' }, detail: { en: 'Nasal packing or cautery may be needed.', ar: 'قد يلزم حشو طبي.' } }
    ],
    whatNotToDo: { en: ['Do NOT tilt head back or stuff tissues inside nose.'], ar: ['لا ترجع الرأس للخلف ولا تحشُ الأنف بالمناديل.'] },
    whenToCall: { en: ['Lasts >20 min, dizziness/fainting, or on anticoagulants.'], ar: ['أكثر من 20 دقيقة، دوخة، أو تناول مسيلات الدم.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-diabetic-emergencies',
    categoryId: 'N',
    title: { en: 'Diabetic Emergencies Overview', ar: 'طوارئ مرض السكري' },
    summary: { en: 'Distinguishing rapid, dangerous low blood sugar (hypoglycemia) from severe high blood sugar (hyperglycemia).', ar: 'التمييز بين الهبوط السريع الخطر للسكر والارتفاع الشديد للسكر.' },
    severity: 'critical',
    keywords: ['diabetic emergency', 'diabetes', 'insulin', 'طوارئ السكري', 'غيبوبة سكر'],
    warningSigns: { en: ['Shakiness, sweating, confusion, slurred speech (Low)', 'Extreme thirst, fruity breath, fast deep breathing (High)'], ar: ['رعشة، تعرق، ارتباك، تلعثم (هبوط)', 'عطش شديد، رائحة أسيتون، تنفس سريع عميق (ارتفاع)'] },
    doThisNow: { en: 'If unsure whether sugar is high or low and the person is CONSCIOUS & able to swallow: give fast-acting sugar (juice/glucose) — low sugar kills faster and a small sugar dose will not harm high sugar.', ar: 'إذا لم تتأكد هل السكر منخفض أم مرتفع وكان المصاب واعياً وقادراً على البلع: أعطه سكراً سريع الامتصاص (عصير/جلوكوز) لأن هبوط السكر أخطر وأسرع.' },
    steps: [
      { action: { en: 'Check blood glucose if meter available', ar: 'قس السكر بالجهاز إن توفر' }, detail: { en: '<70 mg/dL = Low; >250–300 with symptoms = High.', ar: '<70 = هبوط؛ >250–300 مع أعراض = ارتفاع.' } },
      { action: { en: 'If unconscious: Recovery Position & EMS', ar: 'إذا فقد الوعي: وضع الإفاقة والإسعاف' }, detail: { en: 'Never put food/liquid in an unconscious mouth.', ar: 'لا تضع طعاماً أو شراباً في فم فاقد الوعي.' } }
    ],
    whatNotToDo: { en: ['NEVER give insulin unless you are sure sugar is high and instructed.', 'NEVER force sugar water into an unconscious person.'], ar: ['لا تعطِ أنسولين أبداً دون التأكد.', 'لا تجبر فاقد الوعي على الشرب.'] },
    whenToCall: { en: ['Unconsciousness, seizure, no improvement 15 min after sugar, or vomiting/fruity breath.'], ar: ['فقدان وعي، تشنج، عدم تحسن خلال 15 دقيقة، أو قيء ورائحة أسيتون.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-low-blood-sugar',
    categoryId: 'N',
    title: { en: 'Low Blood Sugar (Hypoglycemia)', ar: 'هبوط السكر في الدم' },
    summary: { en: 'Blood glucose <70 mg/dL (<3.9 mmol/L) — brain starves of fuel within minutes.', ar: 'انخفاض سكر الدم لأقل من 70 ملغ/ديسيلتر — يحرم الدماغ من الطاقة سريعاً.' },
    severity: 'critical',
    keywords: ['low blood sugar', 'hypoglycemia', 'insulin shock', 'هبوط السكر', 'انخفاض السكر'],
    warningSigns: { en: ['Trembling, cold sweat, hunger, irritability, confusion, slurred speech'], ar: ['رعشة، عرق بارد، جوع، عصبية، ارتباك، تلعثم'] },
    doThisNow: { en: 'If CONSCIOUS and able to swallow: give 15–20g fast-acting sugar immediately (half glass of regular fruit juice, 3–4 glucose tablets, or 1 tbsp honey/sugar in water).', ar: 'إذا كان واعياً وقادراً على البلع: أعطه فوراً 15–20 غرام سكر سريع (نصف كوب عصير محلى أو ملعقة كبيرة عسل أو سكر مذاب).' },
    steps: [
      { action: { en: 'Give 15–20g fast sugar (Rule of 15)', ar: 'أعطِ 15–20 غرام سكر سريع' }, detail: { en: 'Wait 15 minutes and recheck.', ar: 'انتظر 15 دقيقة وأعد الفحص.' } },
      { action: { en: 'If unconscious: Recovery Position + Call EMS', ar: 'إذا فقد الوعي: وضع الإفاقة + اتصل بالإسعاف' }, detail: { en: 'Give prescribed glucagon kit if available and trained.', ar: 'أعطِ حقنة الجلوكاجون إن توفرت.' } }
    ],
    whatNotToDo: { en: ['Do NOT give diet/sugar-free drinks.', 'Do NOT put food/drink into an unconscious person’s mouth.'], ar: ['لا تعطِ مشروبات دايت خالية من السكر.', 'لا تعطِ طعاماً لفاقد الوعي.'] },
    whenToCall: { en: ['Unresponsive, seizure, or still <70 mg/dL after two sugar doses.'], ar: ['فقدان وعي، تشنج، أو استمرار الهبوط بعد جرعتين.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-high-blood-sugar',
    categoryId: 'N',
    title: { en: 'High Blood Sugar with Severe Symptoms', ar: 'ارتفاع السكر الشديد مع أعراض خطيرة' },
    summary: { en: 'Diabetic ketoacidosis (DKA) or hyperosmolar crisis — life-threatening fluid and acid imbalance.', ar: 'الحماض الكيتوني السكري أو الارتفاع المفرط — اضطراب خطير بالسوائل والأحماض.' },
    severity: 'critical',
    keywords: ['high blood sugar', 'dka', 'ketoacidosis', 'ارتفاع السكر'],
    warningSigns: { en: ['Extreme thirst, frequent urination, nausea/vomiting', 'Fruity/acetone breath, rapid deep breathing, confusion'], ar: ['عطش شديد، تبول متكرر، قيء', 'رائحة أسيتون بالفم، تنفس سريع عميق، ارتباك'] },
    doThisNow: { en: 'Call Emergency Services immediately. Give sips of plain water if alert and not vomiting, and seek urgent hospital IV fluids & insulin.', ar: 'اتصل بالإسعاف فوراً. أعطِ رشفات ماء عادي إذا كان واعياً ولا يتقيأ، وتوجه للمستشفى فوراً.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'DKA requires hospital IV fluids and insulin.', ar: 'يحتاج سوائل وريدية وأنسولين بالمستشفى.' } },
      { action: { en: 'Keep hydrated with plain water if alert', ar: 'ماء عادي إذا كان واعياً' }, detail: { en: 'Place in recovery position if drowsy.', ar: 'وضع الإفاقة إذا كان نعساناً.' } }
    ],
    whatNotToDo: { en: ['Do NOT give sugary drinks.', 'Do NOT delay hospital care.'], ar: ['لا تعطِ مشروبات سكرية.', 'لا تؤخر الذهاب للمستشفى.'] },
    whenToCall: { en: ['Vomiting, fruity breath, fast deep breathing, or drowsiness/confusion.'], ar: ['قيء، رائحة أسيتون، تنفس سريع، أو نعاس وارتباك.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-asthma-attacks',
    categoryId: 'N',
    title: { en: 'Asthma Attacks', ar: 'نوبات الربو الحادة' },
    summary: { en: 'Sudden airway narrowing causing wheezing, chest tightness, and shortness of breath.', ar: 'ضيق مفاجئ في الشعب الهوائية يسبب أزيزاً وضيقاً بالصدر وصعوبة بالتنفس.' },
    severity: 'critical',
    keywords: ['asthma attack', 'inhaler', 'wheezing', 'نوبة ربو', 'بخاخ الربو'],
    warningSigns: { en: ['Wheezing, coughing, tight chest', 'Unable to speak full sentences', 'Blue lips or inhaler not helping'], ar: ['أزيز وسعال وضيق صدر', 'عجز عن إكمال جملة', 'ازرقاق الشفاه أو عدم استجابة للبخاخ'] },
    doThisNow: { en: 'Sit the person UPRIGHT and calm. Help them take 1 puff of their reliever (blue/salbutamol) inhaler every 30–60 seconds (up to 10 puffs, ideally with a spacer).', ar: 'أجلس المصاب منتصباً وهادئاً. ساعده على أخذ بخة واحدة من بخاخ الإغاثة (الفنتولين/الأزرق) كل 30–60 ثانية (حتى 10 بخات).' },
    steps: [
      { action: { en: 'Sit upright & stay calm', ar: 'اجلس منتصباً واهدأ' }, detail: { en: 'Never lay an asthma victim flat.', ar: 'لا تجعل مريض الربو يستلقي أبداً.' } },
      { action: { en: 'Give reliever inhaler (1 puff / 30–60s)', ar: 'أعطِ بخاخ الإغاثة (بخة كل 30–60 ثانية)' }, detail: { en: 'Use a spacer if available; up to 10 puffs.', ar: 'استخدم أنبوب الاستنشاق إن توفر.' } },
      { action: { en: 'Call EMS if no relief or severe', ar: 'اتصل بالإسعاف إذا لم يتحسن' }, detail: { en: 'Repeat 10 puffs every 15 min while waiting if needed.', ar: 'أعد الجرعة أثناء انتظار الإسعاف.' } }
    ],
    whatNotToDo: { en: ['Do NOT lay the person flat.', 'Do NOT leave them alone.'], ar: ['لا تجعل المصاب يستلقي على ظهره.', 'لا تتركه وحده.'] },
    whenToCall: { en: ['Inhaler gives no relief, too breathless to speak, blue lips, or exhaustion.'], ar: ['عدم التحسن بالبخاخ، عجز عن الكلام، ازرقاق الشفاه، أو إرهاق شديد.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-severe-breathing',
    categoryId: 'N',
    title: { en: 'Severe Breathing Difficulties', ar: 'صعوبة التنفس الشديدة' },
    summary: { en: 'Acute shortness of breath from asthma, heart failure, pneumonia, clot, or allergic swelling.', ar: 'ضيق تنفس حاد بسبب الربو أو القلب أو الالتهاب الرئوي أو الحساسية.' },
    severity: 'critical',
    keywords: ['cant breathe', 'shortness of breath', 'breathing problem', 'ضيق تنفس', 'صعوبة تنفس'],
    warningSigns: { en: ['Gasping, blue lips/nails, chest pain, unable to speak'], ar: ['لهث، ازرقاق الشفاه، ألم صدر، عجز عن الكلام'] },
    doThisNow: { en: 'Call Emergency Services immediately. Sit the person upright leaning slightly forward, loosen tight clothes, and assist with their prescribed inhaler if they have asthma.', ar: 'اتصل بالإسعاف فوراً. أجلس المصاب منتصباً مائلاً للأمام قليلاً، فك الملابس الضيقة، وساعده في بخاخه الموصوف إذا كان مريض ربو.' },
    steps: [
      { action: { en: 'Sit upright & loosen collars', ar: 'اجلس منتصباً وفك الملابس' }, detail: { en: 'Maximizes lung expansion.', ar: 'يساعد على تمدد الرئتين.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Be ready for CPR if breathing stops.', ar: 'استعد للإنعاش إذا توقف التنفس.' } }
    ],
    whatNotToDo: { en: ['Do NOT lay them flat.', 'Do NOT give food or water.'], ar: ['لا تجعله يستلقي أفقياً.', 'لا تعطِ طعاماً أو ماءً.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any severe breathing difficulty.'], ar: ['اتصل بالإسعاف فوراً لأي صعوبة تنفس شديدة.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-panic-attacks',
    categoryId: 'N',
    title: { en: 'Panic Attacks (After Screening Physical Red Flags)', ar: 'نوبات الهلع (بعد استبعاد الأعراض الجسدية الخطيرة)' },
    summary: { en: 'Intense surge of fear causing rapid heartbeat and hyperventilation — ONLY manage as panic after ruling out heart attack, asthma, or anaphylaxis.', ar: 'نوبة خوف مفاجئة تسبب خفقاناً وسرعة تنفس — يتم التعامل معها كهلع فقط بعد استبعاد النوبة القلبية والربو والحساسية.' },
    severity: 'moderate',
    keywords: ['panic attack', 'hyperventilating', 'anxiety attack', 'نوبة هلع', 'قلق حاد'],
    warningSigns: { en: ['FIRST screen for red flags: crushing chest pain, arm/jaw pain, wheezing, lip swelling, fever', 'If no physical red flags: racing heart, tingling fingers, fear'], ar: ['أولاً استبعد علامات الخطر: ألم صدر، أزيز، تورم شفاه', 'بدون علامات خطر: خفقان، تنميل أصابع، خوف شديد'] },
    doThisNow: { en: 'First check for chest pain, asthma, or allergy red flags. If safe: move to a quiet place, reassure calmly, and guide slow breathing (4 sec in, 6 sec out).', ar: 'استبعد أولاً ألم الصدر أو الربو أو الحساسية. إذا كان آمناً: انتقل لمكان هادئ، طمئنه، ووجّهه لتنفس بطيء (شهيق 4 ثوانٍ، زفير 6 ثوانٍ).' },
    steps: [
      { action: { en: 'Screen out physical emergencies first', ar: 'استبعد الطوارئ الجسدية أولاً' }, detail: { en: 'If chest pain, blue lips, or wheezing exist, call EMS.', ar: 'عند وجود ألم صدر أو أزيز اتصل بالإسعاف.' } },
      { action: { en: 'Guide slow paced breathing', ar: 'توجيه التنفس البطيء' }, detail: { en: 'Breathe in gently for 4 seconds, out slowly for 6 seconds. Do NOT use a paper bag.', ar: 'شهيق 4 ثوانٍ وزفير بطيء 6 ثوانٍ. لا تستخدم كيساً ورقياً.' } }
    ],
    whatNotToDo: { en: ['NEVER tell someone to breathe into a paper bag (can dangerously lower oxygen if cause is medical).', 'NEVER dismiss chest pain as "just anxiety" without medical screening.'], ar: ['لا تستخدم كيساً ورقياً للتنفس أبداً.', 'لا تقلل من شأن ألم الصدر باعتباره قلقاً دون فحص طبي.'] },
    whenToCall: { en: ['First-ever episode, chest pain, fainting, or no improvement after 20 minutes.'], ar: ['أول نوبة، ألم صدر، إغماء، أو عدم تحسن بعد 20 دقيقة.'] },
    aftercare: OTHER_AFTERCARE
  }),
  makeGuide({
    id: 'other-temp-emergencies',
    categoryId: 'N',
    title: { en: 'Hypothermia & Heat-Related Emergencies', ar: 'طوارئ انخفاض الحرارة وارتفاعها' },
    summary: { en: 'Quick-reference comparison for extreme cold (hypothermia) vs. extreme heat (heatstroke).', ar: 'مرجع سريع للمقارنة بين انخفاض الحرارة الشديد وضربة الشمس.' },
    severity: 'critical',
    keywords: ['temperature emergency', 'heat and cold', 'طوارئ الحرارة والبرودة'],
    warningSigns: { en: ['Cold: shivering, confusion, slurred speech', 'Heat: confusion, hot skin, temp ≥40°C'], ar: ['البرد: ارتعاش، ارتباك، تلعثم', 'الحر: ارتباك، جلد ساخن، حرارة ≥40°م'] },
    doThisNow: { en: 'For Heatstroke: call EMS and cool aggressively with cold water immediately. For Hypothermia: call EMS, dry and insulate, and warm core gradually.', ar: 'لضربة الشمس: اتصل بالإسعاف وبرّد سريعاً بالماء البارد. لانخفاض الحرارة: اتصل بالإسعاف وجفف المصاب ودفّئ الجذع تدريجياً.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Both extremes are life-threatening when confusion occurs.', ar: 'كلا الحالتين تهددان الحياة عند ظهور الارتباك.' } },
      { action: { en: 'Apply temperature-appropriate first aid', ar: 'نفّذ الإسعاف المناسب للحالة' }, detail: { en: 'Cool rapidly for heatstroke; warm gently for hypothermia.', ar: 'تبريد سريع لضربة الشمس؛ تدفئة لطيفة لانخفاض الحرارة.' } }
    ],
    whatNotToDo: { en: ['Do NOT give fluids to a confused person.', 'Do NOT rub frostbitten or hypothermic limbs.'], ar: ['لا تعطِ سوائل لمصاب مرتبك.', 'لا تدلك أطراف المصاب بانخفاض الحرارة.'] },
    whenToCall: { en: ['Call Emergency Services immediately for confusion, collapse, or temp ≥40°C / ≤35°C.'], ar: ['اتصل بالإسعاف فوراً عند الارتباك أو الإغماء.'] },
    aftercare: OTHER_AFTERCARE
  })
];
