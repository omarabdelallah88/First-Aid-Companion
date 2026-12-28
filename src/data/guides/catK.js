import { makeGuide } from './guideHelpers';

const PEDS_AFTERCARE = {
  monitor: { en: 'Monitor alertness, feeding/drinking, wet diapers/urine output, breathing rate, and temperature.', ar: 'راقب الوعي، الرضاعة/الشرب، عدد الحفاضات المبللة، سرعة التنفس، والحرارة.' },
  complications: { en: 'Rapid dehydration, airway swelling, or secondary infection in children.', ar: 'الجفاف السريع، تورم مجرى الهواء، أو العدوى لدى الأطفال.' },
  evaluation: { en: 'Infants (<1 year) and young children deteriorate faster than adults — err on the side of prompt pediatric medical evaluation.', ar: 'الرضع والأطفال الصغار تتدهور حالتهم أسرع من البالغين — بادر بالتقييم الطبي عند أي شك.' },
  tellResponders: { en: 'Child’s exact age and approximate weight, onset time, and all first-aid steps already performed.', ar: 'عمر الطفل الدقيق ووزنه التقريبي، وقت بدء الحالة، وخطوات الإسعاف المنفذة.' }
};

export const CAT_K_GUIDES = [
  makeGuide({
    id: 'peds-infant-choking',
    categoryId: 'K',
    title: { en: 'Infant Choking (<1 Year)', ar: 'اختناق الرضع (أقل من سنة)' },
    summary: { en: 'Age-specific airway clearance for babies under 1 year: 5 back slaps + 5 two-finger chest thrusts.', ar: 'إزالة انسداد مجرى الهواء للرضع أقل من سنة: 5 ضربات ظهر + 5 ضغطات صدرية بإصبعين.' },
    severity: 'critical',
    ageGroup: 'infant',
    keywords: ['infant choking', 'baby choking', 'رضيع يختنق'],
    warningSigns: { en: ['Unable to cry or cough', 'Blue lips, wide-eyed panic, limpness'], ar: ['عجز عن البكاء أو السعال', 'ازرقاق الشفاه، ارتخاء'] },
    doThisNow: { en: 'Give 5 back slaps face-down on your forearm, then 5 two-finger chest thrusts face-up. NEVER do abdominal thrusts on an infant.', ar: '5 ضربات على الظهر والرضيع على بطنه على ساعدك، ثم 5 ضغطات صدرية بإصبعين وهو على ظهره. يُمنع الضغط البطني تماماً.' },
    steps: [
      { action: { en: '5 Back Slaps (head lower)', ar: '5 ضربات ظهر (الرأس للأسفل)' }, detail: { en: 'Support jaw, face-down along forearm.', ar: 'اسند الفك والرضيع على ساعدك.' }, illustration: 'choking-infant' },
      { action: { en: '5 Chest Thrusts (2 fingers)', ar: '5 ضغطات صدرية (بإصبعين)' }, detail: { en: 'Center of chest just below nipple line.', ar: 'منتصف الصدر أسفل خط الحلمتين.' } },
      { action: { en: 'If unconscious: Infant CPR', ar: 'إذا فقد الوعي: إنعاش الرضع' }, detail: { en: 'Call EMS and start 30:2 Infant CPR.', ar: 'اتصل بالإسعاف وابدأ الإنعاش 30:2.' } }
    ],
    whatNotToDo: { en: ['NEVER perform abdominal thrusts (Heimlich) on an infant.', 'NEVER sweep blindly in the mouth.'], ar: ['لا تقم بالضغط البطني للرضيع أبداً.', 'لا تفتش في فمه بأصابعك عشوائياً.'] },
    whenToCall: { en: ['Call Emergency Services immediately if airway does not clear on first cycle.'], ar: ['اتصل بالإسعاف فوراً إذا لم يفتح مجرى الهواء.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-child-choking',
    categoryId: 'K',
    title: { en: 'Child Choking (1–8 Years)', ar: 'اختناق الأطفال (1–8 سنوات)' },
    summary: { en: 'Age-adapted 5 back blows and 5 abdominal thrusts for children 1–8 years.', ar: '5 ضربات ظهر و5 ضغطات بطنية مناسبة لحجم الطفل من سنة إلى 8 سنوات.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child choking', 'kid choking', 'اختناق طفل'],
    warningSigns: { en: ['Silent cough, unable to speak/cry, clutching throat'], ar: ['سعال صامت، عجز عن الكلام أو البكاء'] },
    doThisNow: { en: 'Kneel to child’s height and alternate 5 back blows with 5 child-sized abdominal thrusts.', ar: 'اركع بمستوى الطفل وبدّل بين 5 ضربات ظهر و5 ضغطات بطنية تناسب حجمه.' },
    steps: [
      { action: { en: '5 Back Blows', ar: '5 ضربات على الظهر' }, detail: { en: 'Lean child forward over your knee/arm.', ar: 'أمل الطفل للأمام.' }, illustration: 'choking-back' },
      { action: { en: '5 Abdominal Thrusts', ar: '5 ضغطات بطنية' }, detail: { en: 'Fist above navel, inward and upward.', ar: 'قبضة فوق السرة للداخل وللأعلى.' } }
    ],
    whatNotToDo: { en: ['Do NOT use adult-level force.', 'Do NOT hit back if coughing strongly.'], ar: ['لا تستخدم قوة تناسب البالغين.', 'لا تضرب الظهر إذا كان يسعل بقوة.'] },
    whenToCall: { en: ['Call Emergency Services immediately if severe choking persists.'], ar: ['اتصل بالإسعاف فوراً إذا استمر الاختناق.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-infant-cpr',
    categoryId: 'K',
    title: { en: 'Infant CPR (<1 Year)', ar: 'الإنعاش القلبي للرضع (أقل من سنة)' },
    summary: { en: 'Life-saving CPR tailored for babies under 1 year: gentle breaths and 2-finger/2-thumb chest compressions.', ar: 'إنعاش قلبي مخصص للرضع أقل من سنة: أنفاس لطيفة وضغطات بإصبعين.' },
    severity: 'critical',
    ageGroup: 'infant',
    keywords: ['infant cpr', 'baby cpr', 'baby not breathing', 'إنعاش رضيع'],
    warningSigns: { en: ['Baby unresponsive to foot tap', 'Not breathing or only gasping'], ar: ['عدم استجابة عند النقر على القدم', 'لا يتنفس أو يلهث فقط'] },
    doThisNow: { en: 'Call Emergency Services. Give 30 gentle chest compressions (2 fingers, 4 cm deep) : 2 gentle puffs covering baby’s mouth AND nose.', ar: 'اتصل بالإسعاف. نفّذ 30 ضغطة صدرية لطيفة (بإصبعين بعمق 4 سم) : نفسين لطيفين بتغطية فم وأنف الرضيع معاً.' },
    steps: [
      { action: { en: 'Check response (tap foot) & breathing', ar: 'افحص الاستجابة (انقر القدم) والتنفس' }, detail: { en: 'Neutral head position ("sniffing" position — do NOT over-tilt).', ar: 'وضع رأس محايد دون إمالة مفرطة للخلف.' } },
      { action: { en: '30 Compressions (2 fingers, ~4 cm deep)', ar: '30 ضغطة (بإصبعين بعمق 4 سم)' }, detail: { en: 'Just below nipple line, 100–120/min.', ar: 'أسفل خط الحلمتين، 100–120/دقيقة.' }, illustration: 'cpr-infant' },
      { action: { en: '2 Gentle Rescue Breaths', ar: 'نفسان لطيفان للإنقاذ' }, detail: { en: 'Seal your mouth over baby’s mouth AND nose; puff just enough to see chest rise.', ar: 'غطِّ فم وأنف الرضيع وانفخ برفق ليرتفع الصدر.' } }
    ],
    whatNotToDo: { en: ['NEVER tilt an infant’s head far back (closes their soft airway).', 'NEVER blow full adult lung breaths into a baby.'], ar: ['لا تمل رأس الرضيع للخلف بشدة.', 'لا تنفخ بقوة البالغين في رئة الرضيع.'] },
    whenToCall: { en: ['Call Emergency Services immediately (after 1–2 min of CPR if completely alone without a phone).'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-child-cpr',
    categoryId: 'K',
    title: { en: 'Child CPR (1–8 Years)', ar: 'الإنعاش القلبي للأطفال (1–8 سنوات)' },
    summary: { en: 'CPR for children aged 1 to 8 years using one-hand (or two-hand) compressions ~5 cm deep.', ar: 'الإنعاش القلبي للأطفال من 1–8 سنوات بيد واحدة أو يدين بعمق نحو 5 سم.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child cpr', 'kid not breathing', 'إنعاش طفل'],
    warningSigns: { en: ['Unresponsive child, no normal breathing'], ar: ['طفل فاقد للوعي ولا يتنفس طبيعياً'] },
    doThisNow: { en: 'Call Emergency Services & get AED (pediatric pads if available). Give 30 compressions (1 or 2 hands, ~5 cm deep) : 2 rescue breaths.', ar: 'اتصل بالإسعاف واطلب جهاز الصدمات. أعطِ 30 ضغطة (بيد واحدة أو يدين بعمق ~5 سم) : نفسين.' },
    steps: [
      { action: { en: 'Check response & breathing', ar: 'افحص الاستجابة والتنفس' }, detail: { en: '10 seconds max.', ar: '10 ثوانٍ كحد أقصى.' } },
      { action: { en: '30 Chest Compressions (~5 cm)', ar: '30 ضغطة صدرية (~5 سم)' }, detail: { en: 'Heel of 1 hand (or 2 for larger child) on lower half of breastbone.', ar: 'كعب يد واحدة (أو اثنتين) على منتصف الصدر.' }, illustration: 'cpr' },
      { action: { en: '2 Breaths & continue 30:2', ar: 'نفسان وواصل 30:2' }, detail: { en: 'Use AED as soon as available.', ar: 'استخدم جهاز الصدمات فور توفره.' } }
    ],
    whatNotToDo: { en: ['Do NOT delay CPR to look for a pulse.'], ar: ['لا تؤخر الإنعاش للبحث عن النبض.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-burns',
    categoryId: 'K',
    title: { en: 'Childhood Burns & Scalds', ar: 'حروق الأطفال والرضع' },
    summary: { en: 'Hot drinks, bathwater, and stove burns in children — thin skin burns deeper and faster.', ar: 'حروق المشروبات الساخنة وماء الاستحمام لدى الأطفال — جلد الطفل رقيق ويحترق أسرع.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['childhood burns', 'toddler burn', 'baby scald', 'حرق طفل'],
    warningSigns: { en: ['Redness, blisters, crying, pale skin'], ar: ['احمرار، فقاعات، بكاء شديد'] },
    doThisNow: { en: 'Cool ONLY the burn under cool running water for 20 minutes while keeping the rest of the child warm.', ar: 'برّد مكان الحرق فقط تحت ماء جارٍ بارد 20 دقيقة مع تدفئة باقي جسم الطفل.' },
    steps: [
      { action: { en: 'Cool burn 20 min', ar: 'برّد الحرق 20 دقيقة' }, detail: { en: 'Keep child wrapped in dry blanket.', ar: 'لف الطفل ببطانية جافة.' }, illustration: 'burn-cool' },
      { action: { en: 'Cover with cling film & seek care', ar: 'غطِّ بغلاف نظيف وتوجه للطبيب' }, detail: { en: 'Children need medical review for almost all burns.', ar: 'الأطفال يحتاجون فحصاً طبياً لمعظم الحروق.' } }
    ],
    whatNotToDo: { en: ['NEVER use ice, butter, or toothpaste.', 'NEVER pull off stuck clothing.'], ar: ['لا تضع ثلجاً أو زبدة أو معجون أسنان.', 'لا تنزع الملابس الملتصقة.'] },
    whenToCall: { en: ['Any burn larger than a small coin, on face/hands/feet/genitals, or in an infant.'], ar: ['أي حرق أكبر من عملة معدنية أو على الوجه/اليدين/القدمين أو لرضيع.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-poisoning',
    categoryId: 'K',
    title: { en: 'Childhood Poisoning', ar: 'تسمم الأطفال' },
    summary: { en: 'Swallowing household detergents, laundry pods, adult pills, or button batteries.', ar: 'ابتلاع المنظفات أو كبسولات الغسيل أو أدوية الكبار أو البطاريات.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child poisoning', 'baby swallowed', 'laundry pod', 'تسمم طفل', 'طفل شرب'],
    warningSigns: { en: ['Open bottle/pod, chemical smell, drooling, drowsiness, vomiting'], ar: ['عبوة مفتوحة، رائحة كيميائية، سيلان لعاب، نعاس، قيء'] },
    doThisNow: { en: 'Call Poison Control / Emergency Services IMMEDIATELY with the container. Do NOT make the child vomit.', ar: 'اتصل بمركز السموم / الإسعاف فوراً مع إحضار العبوة. لا تجعل الطفل يتقيأ أبداً.' },
    steps: [
      { action: { en: 'Remove any remaining item from mouth', ar: 'أخرج أي بقايا من الفم' }, detail: { en: 'Wipe mouth with damp cloth.', ar: 'امسح الفم بقماش رطب.' } },
      { action: { en: 'Call Poison Control / EMS', ar: 'اتصل بمركز السموم / الإسعاف' }, detail: { en: 'Give child’s weight and exact product.', ar: 'أبلغ عن وزن الطفل واسم المنتج.' } }
    ],
    whatNotToDo: { en: ['NEVER induce vomiting.', 'NEVER give salt water or milk without Poison Control advice.'], ar: ['لا تحفز القيء أبداً.', 'لا تعطِ ماءً بملح أو حليباً دون استشارة.'] },
    whenToCall: { en: ['Call immediately for any suspected child poisoning or button battery ingestion.'], ar: ['اتصل فوراً لأي اشتباه بتسمم طفل أو بلع بطارية.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-febrile-seizures',
    categoryId: 'K',
    title: { en: 'Febrile Seizures (Fever Convulsions)', ar: 'التشنجات الحرارية عند الأطفال' },
    summary: { en: 'Seizures triggered by rapid fever rise in children aged 6 months to 5 years; usually brief (<5 min).', ar: 'تشنجات ناتجة عن ارتفاع الحرارة السريع لدى الأطفال (6 أشهر–5 سنوات)؛ غالباً قصيرة (<5 دقائق).' },
    severity: 'urgent',
    ageGroup: 'child',
    keywords: ['febrile seizure', 'fever seizure', 'تشنج حراري'],
    warningSigns: { en: ['High fever + shaking/stiffening of arms and legs', 'Rolling eyes, brief unresponsiveness'], ar: ['حرارة عالية مع تشنج وتيبس الأطراف', 'فقدان وعي مؤقت'] },
    doThisNow: { en: 'Place the child on their side on a safe soft surface, time the seizure, and do NOT put anything in their mouth or put them in a cold bath.', ar: 'ضع الطفل على جانبه على سطح آمن ناعم، احسب المدة، ولا تضع شيئاً في فمه ولا تضعه في ماء بارد.' },
    steps: [
      { action: { en: 'Lay on side & time seizure', ar: 'ضعه على جانبه واحسب المدة' }, detail: { en: 'Loosen tight clothing.', ar: 'خفف الملابس.' }, illustration: 'recovery-position' },
      { action: { en: 'Call EMS if >5 minutes', ar: 'اتصل بالإسعاف إذا تجاوز 5 دقائق' }, detail: { en: 'Otherwise see a doctor promptly to evaluate the fever.', ar: 'وإلا راجع الطبيب لفحص سبب الحرارة.' } }
    ],
    whatNotToDo: { en: ['Do NOT use cold baths, ice, or alcohol rubs.', 'Do NOT put anything in the mouth.'], ar: ['لا تستخدم حمام ماء بارد أو ثلج أو كحول.', 'لا تضع شيئاً في الفم.'] },
    whenToCall: { en: ['Seizure >5 min, first febrile seizure, breathing trouble, or stiff neck/bulging soft spot.'], ar: ['تشنج > 5 دقائق، أول تشنج حراري، صعوبة تنفس، أو تيبس الرقبة.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-falls-head',
    categoryId: 'K',
    title: { en: 'Child Falls & Head Injuries', ar: 'سقوط الأطفال وإصابات الرأس' },
    summary: { en: 'Falls from beds, cribs, stairs, or playground equipment in babies and children.', ar: 'سقوط الرضع والأطفال من السرير أو السلالم أو الألعاب.' },
    severity: 'urgent',
    ageGroup: 'child',
    keywords: ['baby fell', 'child head injury', 'fell off bed', 'سقوط طفل', 'وقع على رأسه'],
    warningSigns: { en: ['Vomiting >1–2 times', 'Inconsolable crying, unusual sleepiness, bulging soft spot', 'Loss of consciousness'], ar: ['قيء متكرر', 'بكاء مستمر أو نعاس غير معتاد أو انتفاخ اليافوخ', 'فقدان وعي'] },
    doThisNow: { en: 'Keep the child still if fall was from height (>1 meter) or onto a hard surface. Apply wrapped cold pack to bump and watch closely for 24–48 hours.', ar: 'أبقِ الطفل ساكناً إذا سقط من ارتفاع (> متر). ضع كمادة باردة ملفوفة على الورم وراقبه 24–48 ساعة.' },
    steps: [
      { action: { en: 'Check consciousness & neck', ar: 'افحص الوعي والرقبة' }, detail: { en: 'If unconscious or high fall, do not move and call EMS.', ar: 'إذا فقد الوعي أو سقط من ارتفاع، لا تحركه واتصل بالإسعاف.' } },
      { action: { en: 'Comfort & observe 24–48h', ar: 'طمئنه وراقبه 24–48 ساعة' }, detail: { en: 'Seek ER immediately for vomiting, drowsiness, or odd behavior.', ar: 'توجه للطوارئ فوراً عند القيء أو الخمول.' } }
    ],
    whatNotToDo: { en: ['Do NOT give aspirin.', 'Do NOT ignore repeated vomiting or unusual drowsiness.'], ar: ['لا تعطِ أسبرين.', 'لا تتجاهل القيء المتكرر أو الخمول.'] },
    whenToCall: { en: ['Infant <1 year with any significant head impact, unconsciousness, vomiting, or bleeding from ear/nose.'], ar: ['رضيع < سنة مع ضربة رأس قوية، فقدان وعي، قيء، أو نزيف من الأذن/الأنف.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-dehydration',
    categoryId: 'K',
    title: { en: 'Childhood Dehydration', ar: 'الجفاف عند الأطفال' },
    summary: { en: 'Rapid fluid loss from vomiting, diarrhea, or fever — babies dehydrate dangerously fast.', ar: 'فقدان سريع للسوائل بسبب القيء أو الإسهال أو الحرارة — يصاب الرضع بالجفاف سريعاً.' },
    severity: 'urgent',
    ageGroup: 'child',
    keywords: ['child dehydration', 'no wet diapers', 'diarrhea baby', 'جفاف طفل', 'إسهال رضيع'],
    warningSigns: { en: ['No wet diapers for 6+ hours (infant) or 8+ hours (child)', 'Crying without tears, dry mouth, sunken eyes/soft spot, lethargy'], ar: ['عدم تبليل الحفاض 6+ ساعات', 'بكاء بلا دموع، جفاف الفم، غور العينين، خمول'] },
    doThisNow: { en: 'Give frequent small sips (every 5 minutes) of Oral Rehydration Solution (ORS) or continue breastfeeding.', ar: 'أعطِ رشفات صغيرة متكررة (كل 5 دقائق) من محلول معالجة الجفاف أو استمر بالرضاعة الطبيعية.' },
    steps: [
      { action: { en: 'Give ORS in tiny frequent sips', ar: 'محلول معالجة الجفاف برشفات صغيرة' }, detail: { en: '5–10 ml every 5 minutes prevents triggering more vomiting.', ar: '5–10 مل كل 5 دقائق يمنع تحفيز القيء.' } },
      { action: { en: 'Seek urgent care if unable to keep fluids down', ar: 'توجه للطوارئ إذا استمر القيء' }, detail: { en: 'IV fluids may be needed.', ar: 'قد تلزم سوائل وريدية.' } }
    ],
    whatNotToDo: { en: ['Do NOT give sugary sodas, undiluted juice, or plain water alone to a dehydrated infant.'], ar: ['لا تعطِ مشروبات غازية أو عصائر محلاة أو ماءً فقط لرضيع مصاب بالجفاف.'] },
    whenToCall: { en: ['Lethargy, sunken eyes, no urine >6–8 hours, bloody stool, or green vomit.'], ar: ['خمول شديد، غور العينين، انقطاع البول، أو براز دموي.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-allergic-reactions',
    categoryId: 'K',
    title: { en: 'Childhood Allergic Reactions', ar: 'الحساسية عند الأطفال' },
    summary: { en: 'Food, sting, or medication allergies in infants and children.', ar: 'حساسية الطعام أو اللدغات أو الأدوية لدى الرضع والأطفال.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child allergy', 'baby hives', 'pediatric anaphylaxis', 'حساسية طفل'],
    warningSigns: { en: ['Hives, facial/lip swelling, wheezing, repetitive vomiting, sudden pale/limp behavior'], ar: ['طفح، تورم الوجه/الشفاه، أزيز، قيء متكرر، شحوب مفاجئ'] },
    doThisNow: { en: 'If breathing difficulty, swelling, or limpness is present: inject child’s prescribed pediatric adrenaline auto-injector into outer thigh and call Emergency Services.', ar: 'عند صعوبة التنفس أو التورم أو الارتخاء: احقن قلم الإبينفرين المخصص للطفل في الفخذ الخارجي واتصل بالإسعاف فوراً.' },
    steps: [
      { action: { en: 'Use pediatric EpiPen if prescribed & severe', ar: 'استخدم قلم إبينفرين الأطفال للحالات الشديدة' }, detail: { en: 'Outer mid-thigh.', ar: 'في منتصف الفخذ الخارجي.' }, illustration: 'epipen' },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Keep child lying flat or in caregiver’s arms.', ar: 'أبقِ الطفل مستلقياً.' } }
    ],
    whatNotToDo: { en: ['Do NOT give adult-dose allergy medicine.'], ar: ['لا تعطِ جرعة أدوية خاصة بالبالغين.'] },
    whenToCall: { en: ['Any breathing, throat, swelling, or lethargy signs.'], ar: ['أي أعراض بالتنفس أو الحلق أو التورم أو الخمول.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-swallowed-objects',
    categoryId: 'K',
    title: { en: 'Swallowed Foreign Objects (Children)', ar: 'ابتلاع الأجسام الغريبة عند الأطفال' },
    summary: { en: 'Coins, toys, magnets, or button batteries swallowed by children.', ar: 'ابتلاع العملات المعدنية أو الألعاب أو المغناطيس أو البطاريات.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child swallowed coin', 'button battery', 'swallowed magnet', 'طفل بلع', 'بطارية'],
    warningSigns: { en: ['Drooling, gagging, chest/throat pain, refusing food', 'Button battery or multiple magnets (EMERGENCY)'], ar: ['سيلان لعاب، شرقة، ألم بالحلق/الصدر', 'بلع بطارية دائرية أو مغناطيس (طوارئ قصوى)'] },
    doThisNow: { en: 'If breathing is blocked: do age-appropriate choking rescue. If a BUTTON BATTERY or MAGNETS were swallowed: go to ER IMMEDIATELY.', ar: 'إذا انسد التنفس: ابدأ إسعاف الاختناق. إذا ابتلع بطارية دائرية أو مغناطيس: توجه للطوارئ فوراً.' },
    steps: [
      { action: { en: 'Check breathing & swallowing', ar: 'افحص التنفس والبلع' }, detail: { en: 'If choking, perform back blows/thrusts.', ar: 'إذا اختنق، نفّذ إسعاف الاختناق.' } },
      { action: { en: 'Button battery = immediate ER', ar: 'البطارية الدائرية = طوارئ فورية' }, detail: { en: 'Burns esophagus within 2 hours. Do not wait for symptoms.', ar: 'تحرق المريء خلال ساعتين.' } }
    ],
    whatNotToDo: { en: ['NEVER induce vomiting.', 'Do NOT give food to push down a battery/sharp object.'], ar: ['لا تحفز القيء أبداً.', 'لا تعطِ طعاماً لدفع بطارية أو جسم حاد.'] },
    whenToCall: { en: ['Button battery, magnet, sharp object, drooling, or chest pain.'], ar: ['بطارية، مغناطيس، جسم حاد، سيلان لعاب، أو ألم صدر.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-drowning',
    categoryId: 'K',
    title: { en: 'Child & Infant Drowning', ar: 'غرق الأطفال والرضع' },
    summary: { en: 'Water submersion in pools, bathtubs, or buckets — toddlers can drown silently in seconds.', ar: 'الغرق في المسابح أو أحواض الاستحمام أو الدلاء — قد يغرق الطفل بصمت في ثوانٍ.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child drowning', 'baby bathtub drowning', 'غرق طفل', 'غرق رضيع'],
    warningSigns: { en: ['Unresponsive after water removal', 'Not breathing or blue'], ar: ['فاقد للوعي بعد الخروج من الماء', 'لا يتنفس أو مزرق'] },
    doThisNow: { en: 'Pull child out safely, call Emergency Services, give 5 initial rescue breaths, then start age-appropriate CPR (30:2).', ar: 'أخرج الطفل بأمان، اتصل بالإسعاف، أعطِ 5 أنفاس إنقاذ أولية، ثم ابدأ الإنعاش القلبي المناسب لعمره (30:2).' },
    steps: [
      { action: { en: 'Remove from water & call EMS', ar: 'أخرجه من الماء واتصل بالإسعاف' }, detail: { en: 'Place on firm flat surface.', ar: 'ضعه على سطح مستوٍ صلب.' } },
      { action: { en: '5 Rescue Breaths → CPR 30:2', ar: '5 أنفاس إنقاذ ← إنعاش 30:2' }, detail: { en: 'Oxygen is critical in pediatric drowning.', ar: 'الأكسجين حاسم في غرق الأطفال.' }, illustration: 'cpr-infant' }
    ],
    whatNotToDo: { en: ['NEVER hang a child upside down to drain water.'], ar: ['لا تقلب الطفل رأساً على عقب لإخراج الماء أبداً.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any child submersion.'], ar: ['اتصل بالإسعاف فوراً لأي حادث غرق طفل.'] },
    aftercare: PEDS_AFTERCARE
  }),
  makeGuide({
    id: 'peds-breathing-difficulties',
    categoryId: 'K',
    title: { en: 'Childhood Breathing Difficulties', ar: 'صعوبة التنفس عند الأطفال' },
    summary: { en: 'Asthma flare, croup (barking cough), bronchiolitis, or severe chest infections in children.', ar: 'نوبة ربو، خناق حنجري (سعال نباحي)، أو التهاب شعيبات لدى الأطفال.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child cant breathe', 'baby breathing fast', 'croup', 'صعوبة تنفس طفل'],
    warningSigns: { en: ['Skin sucking in at ribs/neck (retractions)', 'Flaring nostrils, grunting, fast breathing', 'Blue lips or exhaustion'], ar: ['انخماص الجلد بين الأضلاع أو الرقبة', 'اتساع فتحتي الأنف، أنين، تنفس سريع', 'ازرقاق الشفاه أو إرهاق'] },
    doThisNow: { en: 'Keep the child upright and calm (crying worsens breathing). Help with their prescribed asthma inhaler if applicable, and call Emergency Services for retractions or blue lips.', ar: 'أبقِ الطفل جالساً منتصباً وهادئاً. ساعده في بخاخ الربو الموصوف إن وُجد، واتصل بالإسعاف عند انخماص الأضلاع أو الازرقاق.' },
    steps: [
      { action: { en: 'Keep upright & calm', ar: 'أبقه منتصباً وهادئاً' }, detail: { en: 'Hold a young child upright against your chest.', ar: 'احمل الطفل الصغير بوضع عمودي.' } },
      { action: { en: 'Call Emergency Services if red flags', ar: 'اتصل بالإسعاف عند علامات الخطر' }, detail: { en: 'Retractions, grunting, or blue lips need immediate oxygen.', ar: 'انخماص الأضلاع أو الازرقاق يحتاج أكسجين فوري.' } }
    ],
    whatNotToDo: { en: ['Do NOT lay a breathless child flat on their back.'], ar: ['لا تجعل الطفل الذي يعاني من ضيق تنفس يستلقي على ظهره.'] },
    whenToCall: { en: ['Rib/neck retractions, grunting, blue/pale lips, or inability to speak/cry.'], ar: ['انخماص الأضلاع، أنين، ازرقاق الشفاه، أو عجز عن البكاء والكلام.'] },
    aftercare: PEDS_AFTERCARE
  })
];
