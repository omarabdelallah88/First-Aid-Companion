import { makeGuide } from './guideHelpers';

const ENV_AFTERCARE = {
  monitor: { en: 'Monitor breathing, body temperature, heart rhythm, and mental alertness for 24 hours.', ar: 'راقب التنفس وحرارة الجسم والوعي لمدة 24 ساعة.' },
  complications: { en: 'Delayed pulmonary edema (after near-drowning), cardiac arrhythmias (after electric shock), or organ failure (after heatstroke).', ar: 'وذمة رئوية متأخرة (بعد الغرق)، اضطراب نبض القلب (بعد الصعق)، أو فشل عضوي (بعد ضربة الشمس).' },
  evaluation: { en: 'Hospital observation is mandatory after electric shock, lightning, drowning/near-drowning, CO poisoning, and heatstroke.', ar: 'المتابعة في المستشفى إلزامية بعد الصعق الكهربائي والصواعق والغرق والتسمم بأول أكسيد الكربون وضربة الشمس.' },
  tellResponders: { en: 'Type of hazard (voltage, water temperature, gas source, heat duration), and whether CPR was performed.', ar: 'نوع الخطر (الجهد الكهربائي، حرارة الماء، مصدر الغاز، مدة الحر) وهل أُجري إنعاش.' }
};

export const CAT_G_GUIDES = [
  makeGuide({
    id: 'env-domestic-electric-shock',
    categoryId: 'G',
    title: { en: 'Domestic Electrical Shock', ar: 'الصعق الكهربائي المنزلي' },
    summary: { en: 'Contact with household 110V–240V appliances or wiring; can stop the heart or cause deep burns.', ar: 'ملامسة أجهزة أو أسلاك منزلية (110–240 فولت)؛ قد يوقف القلب أو يسبب حروقاً عميقة.' },
    severity: 'critical',
    keywords: ['electric shock', 'electrical shock', 'appliance shock', 'electricity touched someone', 'صعق كهربائي', 'كهرباء'],
    warningSigns: { en: ['Victim still gripping wire or collapsed nearby', 'Unresponsiveness or abnormal breathing', 'Entry/exit burn marks'], ar: ['المصاب لا يزال ممسكاً بالسلك أو ساقطاً بجانبه', 'فقدان وعي أو توقف تنفس', 'آثار حروق دخول وخروج'] },
    doThisNow: { en: 'DO NOT TOUCH THE VICTIM until you turn OFF the power at the mains breaker or unplug the appliance.', ar: 'لا تلمس المصاب أبداً قبل فصل الكهرباء من القاطع الرئيسي أو نزع القابس.' },
    steps: [
      { action: { en: 'Turn OFF power source first', ar: 'افصل مصدر الكهرباء أولاً' }, detail: { en: 'Switch off the circuit breaker. If impossible, stand on dry non-conductive material and push the wire away with a dry wooden/plastic broom.', ar: 'افصل القاطع الرئيسي. إذا تعذر، قف على سطح جاف عازل وأبعد السلك بعصا خشبية جافة.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Every electric shock needs cardiac check.', ar: 'كل صعق كهربائي يحتاج فحصاً للقلب.' } },
      { action: { en: 'Check breathing → CPR if needed', ar: 'افحص التنفس ← إنعاش إذا لزم' }, detail: { en: 'Start CPR immediately if unresponsive and not breathing normally.', ar: 'ابدأ الإنعاش القلبي فوراً إذا توقف التنفس.' }, illustration: 'cpr' },
      { action: { en: 'Cool & cover burns', ar: 'برّد وغطِّ الحروق' }, detail: { en: 'Cool burn marks with running water for 20 min and cover cleanly.', ar: 'برّد الحروق بالماء 20 دقيقة وغطِّها.' } }
    ],
    whatNotToDo: { en: ['NEVER touch a person who is still connected to live electricity.', 'NEVER use wet wood or metal to move a live wire.'], ar: ['لا تلمس المصاب والكهرباء لا تزال متصلة أبداً.', 'لا تستخدم خشباً مبللاً أو معدناً لإبعاد السلك.'] },
    whenToCall: { en: ['Call Emergency Services for all electrical shocks, even if the person seems fine afterward.'], ar: ['اتصل بالإسعاف لجميع حالات الصعق الكهربائي حتى لو بدا المصاب بخير.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-high-voltage-accident',
    categoryId: 'G',
    title: { en: 'High-Voltage Electrical Accidents', ar: 'حوادث الجهد الكهربائي العالي' },
    summary: { en: 'Power lines, substations, or railway cables (>1000V) — electricity can arc across air and wet ground.', ar: 'خطوط الضغط العالي أو المحولات (>1000 فولت) — التيار قد يقفز عبر الهواء والأرض.' },
    severity: 'critical',
    keywords: ['high voltage', 'power line down', 'substation', 'ضغط عالي', 'سلك كهرباء مقطوع'],
    warningSigns: { en: ['Downed power lines, sparks, humming sound', 'Thrown victim with severe burns or cardiac arrest'], ar: ['أسلاك ساقطة أو شرارات', 'مصاب ملقى بحروق شديدة أو توقف قلب'] },
    doThisNow: { en: 'STAY AT LEAST 20 METERS AWAY. Do NOT approach. Call Emergency Services and power utility immediately.', ar: 'ابتعد 20 متراً على الأقل. لا تقترب نهائياً. اتصل بالإسعاف وطوارئ الكهرباء فوراً.' },
    steps: [
      { action: { en: 'Keep 20+ meters clear', ar: 'ابتعد 20 متراً على الأقل' }, detail: { en: 'Warn bystanders away.', ar: 'حذّر المارة من الاقتراب.' } },
      { action: { en: 'Wait for utility isolation', ar: 'انتظر تأكيد فصل التيار رسمياً' }, detail: { en: 'Only approach when authorities confirm power is off.', ar: 'لا تقترب إلا بعد تأكيد الجهات المختصة.' } }
    ],
    whatNotToDo: { en: ['NEVER attempt rescue near live high-voltage lines — rubber shoes and dry wood do NOT protect you.'], ar: ['لا تحاول الإنقاذ قرب خطوط الضغط العالي — الأحذية المطاطية والخشب لا يحميانك.'] },
    whenToCall: { en: ['Call Emergency Services & Civil Protection immediately.'], ar: ['اتصل بالإسعاف والحماية المدنية فوراً.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-lightning-strikes',
    categoryId: 'G',
    title: { en: 'Lightning Strikes', ar: 'الصواعق البرقية' },
    summary: { en: 'Direct or nearby lightning strike causing cardiac arrest, burns, or neurological trauma.', ar: 'إصابة بصاعقة برق تسبب توقف القلب أو حروقاً أو صدمة عصبية.' },
    severity: 'critical',
    keywords: ['lightning strike', 'struck by lightning', 'صاعقة', 'برق'],
    warningSigns: { en: ['Cardiac/respiratory arrest', 'Confusion, hearing loss, fern-like skin marks'], ar: ['توقف القلب والتنفس', 'ارتباك أو فقدان سمع أو علامات جلدية'] },
    doThisNow: { en: 'Lightning victims do NOT carry residual electrical charge — it is safe to touch them. Call Emergency Services and start CPR immediately if not breathing.', ar: 'المصاب بالصاعقة لا يحمل شحنة كهربائية — لمسه آمن. اتصل بالإسعاف وابدأ الإنعاش القلبي فوراً إذا لم يتنفس.' },
    steps: [
      { action: { en: 'Move to shelter if storm continues', ar: 'انتقل لمكان آمن إذا استمرت العاصفة' }, detail: { en: 'Protect yourself from secondary strikes.', ar: 'احمِ نفسك من صاعقة أخرى.' } },
      { action: { en: 'Start CPR immediately if unresponsive', ar: 'ابدأ الإنعاش فوراً إذا لم يستجب' }, detail: { en: 'Reverse triage: treat those who appear "lifeless" first with CPR.', ar: 'ابدأ بإنعاش من توقف تنفسه أولاً.' }, illustration: 'cpr' }
    ],
    whatNotToDo: { en: ['Do NOT hesitate to touch a lightning victim (they are not electrified).'], ar: ['لا تتردد في لمس مصاب الصاعقة (جسمه غير مشحون بالكهرباء).'] },
    whenToCall: { en: ['Call Emergency Services immediately for any lightning strike.'], ar: ['اتصل بالإسعاف فوراً لأي إصابة بصاعقة.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-electrical-burns',
    categoryId: 'G',
    title: { en: 'Electrical Burns (Environmental)', ar: 'الحروق الكهربائية' },
    summary: { en: 'Thermal and deep internal tissue burns from electrical current.', ar: 'حروق حرارية وداخلية عميقة نتيجة مرور التيار الكهربائي.' },
    severity: 'critical',
    keywords: ['electrical burns', 'arc burn', 'حرق كهرباء'],
    warningSigns: { en: ['Charred entry and exit wounds', 'Muscle cramps or irregular heartbeat'], ar: ['جروح دخول وخروج متفحمة', 'تشنج عضلي أو اضطراب نبض'] },
    doThisNow: { en: 'Ensure power is OFF, call Emergency Services, check breathing, and cool/cover entry & exit wounds.', ar: 'تأكد من فصل الكهرباء، اتصل بالإسعاف، افحص التنفس، وبرّد وغطِّ حروق الدخول والخروج.' },
    steps: [
      { action: { en: 'Confirm power is OFF', ar: 'تأكد من فصل الكهرباء' }, detail: { en: 'Never touch a live circuit.', ar: 'لا تلمس دائرة حية.' } },
      { action: { en: 'Cool & cover sterilely', ar: 'برّد وغطِّ بضمادة معقمة' }, detail: { en: 'Cool 20 min and cover loosely.', ar: 'برّد 20 دقيقة وغطِّ برفق.' } }
    ],
    whatNotToDo: { en: ['Do NOT apply ointments or ice.'], ar: ['لا تضع مراهم أو ثلجاً.'] },
    whenToCall: { en: ['Hospital evaluation is required for all electrical burns.'], ar: ['التقييم بالمستشفى مطلوب لجميع الحروق الكهربائية.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-chemical-exposure',
    categoryId: 'G',
    title: { en: 'Environmental Chemical Exposure', ar: 'التعرض البيئي للمواد الكيميائية' },
    summary: { en: 'Spills, industrial leaks, or agricultural chemical contact.', ar: 'انسكابات أو تسربات صناعية أو مبيدات زراعية.' },
    severity: 'critical',
    keywords: ['chemical spill', 'chemical leak', 'hazmat', 'تسرب كيميائي'],
    warningSigns: { en: ['Burning skin/eyes, coughing, dizziness, chemical smell'], ar: ['حرقة بالجلد أو العين، سعال، دوخة، رائحة كيميائية'] },
    doThisNow: { en: 'Move upwind to fresh air, remove contaminated clothing, and flush skin/eyes with running water for 20+ minutes.', ar: 'ابتعد عكس اتجاه الريح لهواء نقي، انزع الملابس الملوثة، واغسل الجلد والعين بماء جارٍ 20+ دقيقة.' },
    steps: [
      { action: { en: 'Evacuate upwind', ar: 'أخلِ المكان عكس الريح' }, detail: { en: 'Stay out of visible vapor clouds.', ar: 'ابتعد عن سحب الأبخرة.' } },
      { action: { en: 'Decontaminate with water', ar: 'اغسل بالماء الجاري' }, detail: { en: 'Brush dry powder off first, then flush 20–30 min.', ar: 'انفض البودرة الجافة أولاً ثم اغسل 20–30 دقيقة.' } }
    ],
    whatNotToDo: { en: ['Do NOT enter a chemical spill zone without protective gear.'], ar: ['لا تدخل منطقة تسرب كيميائي دون حماية.'] },
    whenToCall: { en: ['Call Emergency Services & Civil Protection immediately.'], ar: ['اتصل بالإسعاف والحماية المدنية فوراً.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-toxic-fumes',
    categoryId: 'G',
    title: { en: 'Toxic Fumes Exposure', ar: 'التعرض للأبخرة والغازات السامة' },
    summary: { en: 'Inhaling chlorine/ammonia mixtures (bleach + acid/vinegar), solvents, or industrial vapors.', ar: 'استنشاق أبخرة الكلور والأمونيا (خلط المبيض مع الأحماض) أو المذيبات.' },
    severity: 'critical',
    keywords: ['toxic fumes', 'bleach and vinegar', 'chlorine gas', 'أبخرة سامة', 'كلور'],
    warningSigns: { en: ['Coughing, choking, burning throat/eyes', 'Wheezing, chest tightness, dizziness'], ar: ['سعال، اختناق، حرقة بالحلق والعين', 'أزيز وضيق صدر ودوخة'] },
    doThisNow: { en: 'Get everyone out into fresh air immediately and open windows/doors from outside if safe. Call Emergency Services.', ar: 'أخرج الجميع إلى الهواء الطلق فوراً، وافتح النوافذ بأمان، واتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Move to fresh air immediately', ar: 'انتقل للهواء النقي فوراً' }, detail: { en: 'Do not linger to clean up the spill.', ar: 'لا تبقَ لتنظيف الانسكاب.' } },
      { action: { en: 'Sit upright & loosen collars', ar: 'اجلس منتصباً وفك الملابس' }, detail: { en: 'Monitor breathing; start CPR if breathing stops.', ar: 'راقب التنفس.' } }
    ],
    whatNotToDo: { en: ['NEVER mix bleach with ammonia, vinegar, or toilet bowl cleaners.'], ar: ['لا تخلط الكلور/المبيض مع الفلاش أو الخل أو الأمونيا أبداً.'] },
    whenToCall: { en: ['Any breathing difficulty, persistent cough, or dizziness after fume inhalation.'], ar: ['أي صعوبة تنفس أو سعال مستمر أو دوخة بعد استنشاق الأبخرة.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-carbon-monoxide',
    categoryId: 'G',
    title: { en: 'Carbon Monoxide (CO) Poisoning', ar: 'التسمم بأول أكسيد الكربون' },
    summary: { en: 'Colorless, odorless lethal gas from faulty gas water heaters, generators, charcoal grills, or car exhaust.', ar: 'غاز قاتل بلا لون أو رائحة ينتج عن سخانات الغاز المعيبة أو الفحم أو المولدات أو عوادم السيارات.' },
    severity: 'critical',
    keywords: ['carbon monoxide', 'co poisoning', 'gas heater', 'charcoal indoor', 'أول أكسيد الكربون', 'سخان غاز', 'اختناق بالغاز'],
    warningSigns: { en: ['Multiple people feeling ill at once', 'Headache, dizziness, nausea, confusion, weakness', 'Collapse'], ar: ['إصابة عدة أشخاص معاً في نفس المكان', 'صداع ودوخة وغثيان وارتباك وضعف', 'إغماء'] },
    doThisNow: { en: 'Evacuate EVERYONE outside into fresh air IMMEDIATELY. Open doors/windows if safe, and call Emergency Services.', ar: 'أخرج الجميع فوراً إلى الهواء الطلق! افتح الأبواب والنوافذ بأمان واتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Evacuate to fresh air immediately', ar: 'أخلِ المكان للهواء الطلق فوراً' }, detail: { en: 'Do not re-enter to turn off appliances if unsafe.', ar: 'لا تعد للداخل إذا شعرت بدوار.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'High-flow oxygen in hospital is the treatment.', ar: 'الأكسجين عالي التركيز في المستشفى هو العلاج.' } },
      { action: { en: 'Check breathing → CPR if needed', ar: 'افحص التنفس ← إنعاش إذا لزم' }, detail: { en: 'Start CPR if unresponsive and not breathing.', ar: 'ابدأ الإنعاش إذا توقف التنفس.' } }
    ],
    whatNotToDo: { en: ['Do NOT stay inside to "sleep off" a headache when a gas heater or indoor charcoal is running.', 'Do NOT re-enter until authorities clear the building.'], ar: ['لا تبقَ بالداخل وتنام عند الشعور بصداع مع تشغيل سخان غاز أو فحم.', 'لا تعد للمبنى قبل فحصه.'] },
    whenToCall: { en: ['Call Emergency Services immediately for suspected CO poisoning.'], ar: ['اتصل بالإسعاف فوراً عند الاشتباه بالتسمم بأول أكسيد الكربون.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-fire-smoke',
    categoryId: 'G',
    title: { en: 'Fire & Smoke Exposure', ar: 'التعرض للحرائق والدخان' },
    summary: { en: 'Emergency escape and airway/burn care during building or outdoor fires.', ar: 'الإخلاء الآمن وإسعاف مجرى الهواء والحروق أثناء الحرائق.' },
    severity: 'critical',
    keywords: ['fire exposure', 'house fire', 'smoke', 'حريق', 'دخان'],
    warningSigns: { en: ['Thick smoke, heat, coughing, soot around mouth'], ar: ['دخان كثيف، حرارة، سعال، سناج حول الفم'] },
    doThisNow: { en: 'Stay low under smoke, evacuate immediately, call Fire/Civil Protection (180 in Egypt) and Ambulance (123). Never re-enter a burning building.', ar: 'انخفض تحت الدخان، أخلِ المكان فوراً، اتصل بالإطفاء (180) والإسعاف (123). لا تعد لمبنى محترق.' },
    steps: [
      { action: { en: 'Crawl low & evacuate', ar: 'ازحف منخفضاً وأخلِ المكان' }, detail: { en: 'Cleaner air is near the floor.', ar: 'الهواء الأنقى يكون قرب الأرض.' } },
      { action: { en: 'Call Fire & Ambulance', ar: 'اتصل بالإطفاء والإسعاف' }, detail: { en: 'Meet responders outside.', ar: 'انتظر فرق الإنقاذ في الخارج.' } }
    ],
    whatNotToDo: { en: ['NEVER use elevators during a fire.', 'NEVER go back inside for belongings.'], ar: ['لا تستخدم المصاعد أثناء الحريق أبداً.', 'لا تعد للداخل لإحضار أغراض.'] },
    whenToCall: { en: ['Call Fire & Ambulance immediately.'], ar: ['اتصل بالإطفاء والإسعاف فوراً.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-drowning',
    categoryId: 'G',
    title: { en: 'Drowning (Unresponsive in Water)', ar: 'الغرق' },
    summary: { en: 'Submersion causing airway hypoxia — rescue breathing + chest compressions are critical.', ar: 'غمر بالماء يسبب نقصاً حاداً بالأكسجين — أنفاس الإنقاذ وضغطات الصدر حاسمة.' },
    severity: 'critical',
    keywords: ['drowning', 'pulled from pool', 'swimming pool', 'غرق', 'مسبح', 'حمام سباحة'],
    warningSigns: { en: ['Unresponsive after removal from water', 'Not breathing or only gasping', 'Blue lips/face'], ar: ['عدم استجابة بعد الخروج من الماء', 'عدم التنفس أو لهاث فقط', 'ازرقاق الشفاه والوجه'] },
    doThisNow: { en: 'Ensure your own safety first ("Reach, Throw, Don’t Go"). Once out of water: call Emergency Services, give 5 initial rescue breaths if trained, then start CPR (30 compressions : 2 breaths).', ar: 'احمِ نفسك أولاً. فور إخراج المصاب: اتصل بالإسعاف، أعطِ 5 أنفاس إنقاذ أولية إن أمكن، ثم ابدأ الإنعاش القلبي (30 ضغطة : نفسين).' },
    steps: [
      { action: { en: 'Safe water rescue', ar: 'إنقاذ آمن من الماء' }, detail: { en: 'Reach with a pole/towel or throw a float; do not jump in unless trained.', ar: 'مد عصا أو طوق نجاة؛ لا تقفز إلا إذا كنت سباحاً منقذاً.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Request an ambulance and AED.', ar: 'اطلب إسعافاً وجهاز صدمات.' } },
      { action: { en: 'Give rescue breaths & CPR 30:2', ar: 'أنفاس الإنقاذ والإنعاش 30:2' }, detail: { en: 'Drowning is primarily oxygen deprivation — rescue breaths are vital alongside chest compressions.', ar: 'الغرق سببه نقص الأكسجين؛ لذا أنفاس الإنقاذ مع الضغطات حيوية.' }, illustration: 'cpr' },
      { action: { en: 'Dry chest before AED', ar: 'جفف الصدر قبل جهاز الصدمات' }, detail: { en: 'Wipe chest dry before sticking AED pads.', ar: 'جفف الصدر قبل لصق أقطاب الجهاز.' } }
    ],
    whatNotToDo: { en: ['NEVER waste time trying to "pump water out of the stomach" or turning the victim upside down.', 'NEVER jump into rough water if untrained.'], ar: ['لا تضيع الوقت في محاولة إخراج الماء من البطن أو قلب المصاب أبداً.', 'لا تقفز في مياه خطرة دون تدريب.'] },
    whenToCall: { en: ['Call Emergency Services immediately for every drowning or submersion incident.'], ar: ['اتصل بالإسعاف فوراً في كل حوادث الغرق.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-near-drowning',
    categoryId: 'G',
    title: { en: 'Near Drowning (Conscious After Submersion)', ar: 'شبه الغرق (الإفاقة بعد الابتلاع)' },
    summary: { en: 'Person rescued alive and breathing after water submersion — still at risk of delayed lung injury.', ar: 'شخص أُنقذ حياً ويتنفس بعد الغرق — لا يزال معرضاً لمضاعفات رئوية متأخرة.' },
    severity: 'urgent',
    keywords: ['near drowning', 'swallowed pool water', 'coughing after pool', 'شبه غرق'],
    warningSigns: { en: ['Persistent coughing, chest pain, or rapid breathing', 'Vomiting water, extreme fatigue, or confusion'], ar: ['سعال مستمر أو ألم صدر أو تنفس سريع', 'قيء أو إرهاق شديد أو ارتباك'] },
    doThisNow: { en: 'Remove wet clothes, warm the person with dry blankets, place in recovery position if drowsy, and seek hospital evaluation.', ar: 'انزع الملابس المبللة، دفّئ المصاب بأغطية جافة، وتوجه للمستشفى للفحص.' },
    steps: [
      { action: { en: 'Warm & dry the person', ar: 'تدفئة وتجفيف المصاب' }, detail: { en: 'Prevent hypothermia.', ar: 'امنع انخفاض الحرارة.' } },
      { action: { en: 'Monitor breathing 24 hours', ar: 'راقب التنفس 24 ساعة' }, detail: { en: 'Even small amounts of inhaled water can cause delayed lung inflammation.', ar: 'حتى كمية قليلة من الماء بالرئة قد تسبب التهاباً متأخراً.' } }
    ],
    whatNotToDo: { en: ['Do NOT assume someone who coughed up water is completely out of danger without medical check.'], ar: ['لا تفترض زوال الخطر دون فحص طبي.'] },
    whenToCall: { en: ['Any persistent cough, fast breathing, chest pain, blue lips, or drowsiness.'], ar: ['أي سعال مستمر أو تنفس سريع أو ألم صدر أو نعاس.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-heat-exhaustion',
    categoryId: 'G',
    title: { en: 'Heat Exhaustion', ar: 'الإجهاد الحراري' },
    summary: { en: 'Warning stage before heatstroke: heavy sweating, weakness, nausea, and dizziness in hot environments.', ar: 'مرحلة تحذيرية تسبق ضربة الشمس: تعرق غزير، ضعف، غثيان، ودوخة في الجو الحار.' },
    severity: 'urgent',
    keywords: ['heat exhaustion', 'overheated', 'hot weather', 'إجهاد حراري'],
    warningSigns: { en: ['Profuse sweating, pale clammy skin', 'Muscle cramps, headache, nausea, dizziness', 'Body temperature <40°C and still alert'], ar: ['تعرق غزير، جلد شاحب رطب', 'تقلصات عضلية، صداع، غثيان', 'الشخص لا يزال واعياً'] },
    doThisNow: { en: 'Move to shade or air conditioning, loosen clothing, cool skin with wet cloths/fanning, and give cool water/ORS to sip slowly if fully alert.', ar: 'انقل المصاب للظل أو التكييف، خفف الملابس، برّد الجلد بكمادات مبللة وتهوية، وأعطه ماءً بارداً ببطء إذا كان واعياً.' },
    steps: [
      { action: { en: 'Move to cool area & lie down', ar: 'انقله لمكان بارد واستلقِ' }, detail: { en: 'Raise legs slightly.', ar: 'ارفع الساقين قليلاً.' } },
      { action: { en: 'Cool skin actively', ar: 'برّد الجلد' }, detail: { en: 'Wet towels on neck, armpits, groin + fan.', ar: 'كمادات مبللة على الرقبة والإبطين مع تهوية.' } },
      { action: { en: 'Rehydrate slowly', ar: 'تعويض السوائل ببطء' }, detail: { en: 'Sip cool water or oral rehydration solution.', ar: 'رشفات ماء أو محلول معالجة جفاف.' } }
    ],
    whatNotToDo: { en: ['Do NOT give caffeinated or alcoholic drinks.', 'Do NOT give fluids if vomiting or confused.'], ar: ['لا تعطِ منبهات أو كافيين.', 'لا تعطِ سوائل إذا كان يتقيأ أو مرتبكاً.'] },
    whenToCall: { en: ['Symptoms worsen, vomiting prevents drinking, or confusion/heatstroke develops.'], ar: ['تفاقم الأعراض، قيء مستمر، أو ظهور ارتباك (ضربة شمس).'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-heatstroke',
    categoryId: 'G',
    title: { en: 'Heatstroke', ar: 'ضربة الشمس' },
    summary: { en: 'Life-threatening medical emergency where body temperature exceeds 40°C and the brain malfunctions.', ar: 'حالة طارئة تهدد الحياة تتجاوز فيها حرارة الجسم 40°م مع اضطراب وظائف الدماغ.' },
    severity: 'critical',
    keywords: ['heatstroke', 'sunstroke', 'high fever heat', 'ضربة شمس'],
    warningSigns: { en: ['Confusion, slurred speech, agitation, seizures, or unconsciousness', 'Hot skin (dry or sweaty)', 'Body temp ≥40°C'], ar: ['ارتباك، تلعثم، هياج، تشنجات، أو فقدان وعي', 'جلد ساخن جداً', 'حرارة ≥40°م'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY and COOL FIRST: immerse in cold water if possible, or douse continuously with cold water + ice packs at neck, armpits, and groin.', ar: 'اتصل بالإسعاف فوراً وابدأ التبريد السريع فوراً: غمر في ماء بارد إن أمكن أو سكب ماء بارد باستمرار مع كمادات ثلج على الرقبة والإبطين.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Heatstroke can be fatal without rapid cooling.', ar: 'ضربة الشمس قاتلة دون تبريد سريع.' } },
      { action: { en: 'Rapid aggressive cooling', ar: 'تبريد سريع ومكثف' }, detail: { en: 'Use cold water immersion, wet sheets + fan, and wrapped ice packs on neck/armpits/groin.', ar: 'ملاءات مبللة باردة مع مروحة وكمادات ثلج ملفوفة على الرقبة والإبطين.' } }
    ],
    whatNotToDo: { en: ['NEVER force fluids into a confused or drowsy heatstroke victim.', 'Do NOT give fever pills (paracetamol/ibuprofen do not work for heatstroke).'], ar: ['لا تجبر المصاب المرتبك على الشرب.', 'لا تعطِ خافضات الحرارة لأنها لا تفيد في ضربة الشمس.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any suspected heatstroke.'], ar: ['اتصل بالإسعاف فوراً عند الاشتباه بضربة شمس.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-hypothermia',
    categoryId: 'G',
    title: { en: 'Hypothermia', ar: 'انخفاض حرارة الجسم' },
    summary: { en: 'Core body temperature drops below 35°C from cold air, wind, or cold water.', ar: 'انخفاض حرارة الجسم الأساسية لأقل من 35°م بسبب البرد أو الماء البارد.' },
    severity: 'critical',
    keywords: ['hypothermia', 'freezing cold', 'shivering', 'انخفاض حرارة الجسم'],
    warningSigns: { en: ['Shivering, slurred speech, confusion, drowsiness', 'Slow breathing and pulse'], ar: ['ارتعاش، تلعثم، ارتباك، نعاس', 'بطء التنفس والنبض'] },
    doThisNow: { en: 'Move gently to shelter, remove wet clothes, insulate with dry blankets, and warm the chest/neck/groin gradually. Call Emergency Services.', ar: 'انقله برفق لمكان دافئ، انزع الملابس المبللة، غطِّه بأغطية جافة، ودفّئ الجذع تدريجياً. اتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Shelter & dry insulation', ar: 'مأوى وعزل جاف' }, detail: { en: 'Cover head too; place barrier under them from cold ground.', ar: 'غطِّ الرأس واعزل الجسم عن الأرض الباردة.' } },
      { action: { en: 'Warm core gently', ar: 'دفّئ الجذع برفق' }, detail: { en: 'Warm drinks only if fully alert and able to swallow.', ar: 'مشروبات دافئة فقط إذا كان واعياً تماماً.' } }
    ],
    whatNotToDo: { en: ['Do NOT rub limbs or use hot water/direct fires.', 'Do NOT give alcohol.'], ar: ['لا تدلك الأطراف ولا تستخدم ماءً ساخناً.', 'لا تعطِ كحولاً.'] },
    whenToCall: { en: ['Confusion, stopped shivering, drowsiness, or slow breathing.'], ar: ['ارتباك، توقف الارتعاش، نعاس، أو بطء تنفس.'] },
    aftercare: ENV_AFTERCARE
  }),
  makeGuide({
    id: 'env-frostbite',
    categoryId: 'G',
    title: { en: 'Frostbite', ar: 'عضة الصقيع' },
    summary: { en: 'Freezing of skin and underlying tissue (fingers, toes, nose, ears).', ar: 'تجمد الجلد والأنسجة في الأصابع أو الأنف أو الأذنين.' },
    severity: 'urgent',
    keywords: ['frostbite', 'frozen fingers', 'عضة الصقيع'],
    warningSigns: { en: ['Numb, hard, waxy white or grayish-yellow skin'], ar: ['جلد مخدر صلب شمعي أبيض أو رمادي'] },
    doThisNow: { en: 'Move to warmth. Rewarm gently in warm (37–39°C) water ONLY if there is zero chance of refreezing.', ar: 'انتقل لمكان دافئ. دفّئ برفق في ماء دافئ (37–39°م) فقط إذا لم يكن هناك خطر إعادة التجمد.' },
    steps: [
      { action: { en: 'Remove wet gloves/boots & jewelry', ar: 'انزع القفازات والأحذية المبللة' }, detail: { en: 'Handle frozen tissue very gently.', ar: 'تعامل مع الأنسجة برفق شديد.' } },
      { action: { en: 'Warm water bath (37–39°C)', ar: 'حمام ماء دافئ (37–39°م)' }, detail: { en: 'Soak 20–30 min until pink/pliable; loosely pad between fingers/toes with sterile gauze.', ar: 'انقع 20–30 دقيقة وضع شاشاً معقماً بين الأصابع.' } }
    ],
    whatNotToDo: { en: ['NEVER rub frostbitten skin with snow or hands.', 'NEVER use direct dry heat (heaters/fires).', 'NEVER thaw if it might refreeze.'], ar: ['لا تفرك الجلد بالثلج أو اليدين أبداً.', 'لا تستخدم دفايات مباشرة.', 'لا تذب التجمد إذا كان سيتجمد مجدداً.'] },
    whenToCall: { en: ['Any deep frostbite, blisters, or gray/black skin.'], ar: ['أي عضة صقيع عميقة أو فقاعات أو تغير لون داكن.'] },
    aftercare: ENV_AFTERCARE
  })
];
