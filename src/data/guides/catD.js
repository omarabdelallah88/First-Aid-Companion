import { makeGuide } from './guideHelpers';

const CARDIAC_AFTERCARE = {
  monitor: {
    en: 'Stay with the person continuously until EMS arrives. Watch responsiveness, breathing, and skin color.',
    ar: 'ابقَ مع المصاب باستمرار حتى وصول الإسعاف. راقب الوعي والتنفس ولون الجلد.'
  },
  complications: {
    en: 'Sudden cardiac arrest, fatal arrhythmias, brain hypoxia, or cardiogenic shock.',
    ar: 'توقف القلب المفاجئ، اضطراب النظم القاتل، نقص أكسجة الدماغ، أو الصدمة القلبية.'
  },
  evaluation: {
    en: 'Immediate hospital cardiology/emergency evaluation is mandatory for chest pain, collapse, or shock.',
    ar: 'التقييم الطبي الفوري في المستشفى إلزامي لألم الصدر أو السقوط أو الصدمة.'
  },
  tellResponders: {
    en: 'Exact time symptoms/collapse started, whether CPR or AED shocks were given, and known heart conditions or medications.',
    ar: 'الوقت الدقيق لبدء الأعراض أو السقوط، وهل تم إجراء إنعاش أو صدمات كهربائية، والأمراض المزمنة.'
  }
};

export const CAT_D_GUIDES = [
  makeGuide({
    id: 'cardiac-heart-attack',
    categoryId: 'D',
    title: { en: 'Heart Attack', ar: 'النوبة القلبية (الجلطة القلبية)' },
    summary: { en: 'Blocked blood flow to heart muscle — every minute counts.', ar: 'انسداد تدفق الدم إلى عضلة القلب — كل دقيقة لها ثمن.' },
    severity: 'critical',
    keywords: ['heart attack', 'chest pressure', 'left arm pain', 'myocardial infarction', 'نوبة قلبية', 'جلطة قلبية'],
    warningSigns: { en: ['Crushing chest pressure/tightness lasting >5 min', 'Pain spreading to jaw, neck, back, or arms', 'Cold sweat, nausea, shortness of breath'], ar: ['ضغط أو ثقل بالصدر لأكثر من 5 دقائق', 'ألم يمتد للفك أو الرقبة أو الظهر أو الذراعين', 'عرق بارد، غثيان، ضيق تنفس'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. Have the person rest in a half-sitting position. If conscious and not allergic, let them chew ONE 300mg aspirin tablet.', ar: 'اتصل بالإسعاف فوراً. أرح المصاب في وضع نصف جالس. إذا كان واعياً ولا يعاني من حساسية، اجعله يمضغ قرص أسبرين 300 ملغ.' },
    steps: [
      { action: { en: 'Call Emergency Services now', ar: 'اتصل بالإسعاف الآن' }, detail: { en: 'Do NOT drive yourself to the hospital if an ambulance can reach you.', ar: 'لا تقد السيارة بنفسك للمستشفى.' } },
      { action: { en: 'Rest in half-sitting position', ar: 'الراحة بوضع نصف جالس' }, detail: { en: 'Support knees and back; loosen tight collars.', ar: 'اسند الظهر والركبتين وفك الملابس الضيقة.' } },
      { action: { en: 'Chew 300mg Aspirin (if safe)', ar: 'مضغ قرص أسبرين 300 ملغ (إن كان آمناً)' }, detail: { en: 'Only if alert, no aspirin allergy, and no active stomach bleeding.', ar: 'فقط إذا كان واعياً ولا توجد حساسية أو نزيف.' } },
      { action: { en: 'Be ready for CPR / AED', ar: 'استعد للإنعاش القلبي' }, detail: { en: 'If they collapse and stop breathing normally, start CPR immediately.', ar: 'إذا فقد الوعي وتوقف التنفس، ابدأ الإنعاش فوراً.' } }
    ],
    whatNotToDo: { en: ['Do NOT let the person walk around or exert themselves.', 'Do NOT ignore symptoms or wait to see if they pass.', 'Do NOT give aspirin to someone with an allergy or severe bleeding.'], ar: ['لا تجعل المصاب يمشي أو يبذل مجهوداً.', 'لا تتجاهل الأعراض وتنتظر.', 'لا تعطِ الأسبرين لمن لديه حساسية أو نزيف.'] },
    whenToCall: { en: ['Call Emergency Services immediately at the first sign of a suspected heart attack.'], ar: ['اتصل بالإسعاف فوراً عند أول علامة اشتباه بنوبة قلبية.'] },
    aftercare: CARDIAC_AFTERCARE
  }),
  makeGuide({
    id: 'cardiac-arrest',
    categoryId: 'D',
    title: { en: 'Suspected Cardiac Arrest (Adult CPR & AED)', ar: 'توقف القلب المفاجئ (الإنعاش القلبي وجهاز الصدمات)' },
    summary: { en: 'Person is unresponsive and NOT breathing normally (or only gasping).', ar: 'المصاب لا يستجيب ولا يتنفس بشكل طبيعي (أو يلهث فقط).' },
    severity: 'critical',
    ageGroup: 'adult',
    keywords: ['cardiac arrest', 'cpr', 'aed', 'not breathing', 'person not breathing', 'unresponsive', 'توقف القلب', 'إنعاش', 'لا يتنفس'],
    warningSigns: { en: ['No response when tapped and shouted at', 'No breathing or only occasional gasps (agonal breathing)'], ar: ['لا استجابة عند الهز والنداء', 'لا يتنفس أو يلهث بشكل متقطع'] },
    doThisNow: { en: 'Call Emergency Services & get an AED. Push HARD and FAST in the center of the chest: 100–120 compressions/min (5–6 cm deep). Give 30 compressions : 2 breaths (or hands-only compressions if untrained).', ar: 'اتصل بالإسعاف واطلب جهاز الصدمات. اضغط بقوة وبسرعة في منتصف الصدر (100–120 ضغطة/دقيقة بعمق 5–6 سم). 30 ضغطة : نفسين (أو ضغطات الصدر فقط).' },
    steps: [
      { action: { en: 'Check responsiveness & breathing (10 sec max)', ar: 'افحص الوعي والتنفس (10 ثوانٍ كحد أقصى)' }, detail: { en: 'Tap shoulders and shout. Look for normal breathing.', ar: 'اهزز الكتفين ونادِ. لاحظ التنفس الطبيعي.' } },
      { action: { en: 'Call Emergency Services & send for AED', ar: 'اتصل بالإسعاف واطلب جهاز الصدمات' }, detail: { en: 'Put phone on speaker.', ar: 'شغّل مكبر الصوت.' } },
      { action: { en: 'Push hard & fast: 30 compressions', ar: 'اضغط بقوة وسرعة: 30 ضغطة' }, detail: { en: 'Heel of one hand on center of chest, other hand on top, arms straight. Depth 5–6 cm, rate 100–120/min. Let chest recoil fully.', ar: 'كعب اليد في منتصف الصدر والأخرى فوقها، الذراعان مفرودتان، بعمق 5–6 سم وسرعة 100–120/دقيقة.' }, illustration: 'cpr' },
      { action: { en: 'Give 2 rescue breaths (or continue hands-only)', ar: 'أعطِ نفسين (أو واصل الضغط المتواصل)' }, detail: { en: 'If trained, tilt head, lift chin, give 2 breaths (1 sec each). Otherwise continue uninterrupted compressions.', ar: 'إن كنت مدرباً، أمل الرأس وارفع الذقن وأعطِ نفسين، وإلا واصل ضغطات الصدر.' } },
      { action: { en: 'Use AED as soon as it arrives', ar: 'استخدم جهاز الصدمات فور وصوله' }, detail: { en: 'Turn on AED, attach pads, and follow voice prompts; resume CPR immediately after shock.', ar: 'شغّل الجهاز وألصق الأقطاب واتبع التعليمات الصوتية.' } }
    ],
    whatNotToDo: { en: ['Do NOT stop CPR to check for a pulse repeatedly.', 'Do NOT mistake occasional gasping for normal breathing.', 'Do NOT touch the victim while the AED is analyzing or delivering a shock.'], ar: ['لا تتوقف عن الإنعاش لفحص النبض بشكل متكرر.', 'لا تعتبر اللهاث المتقطع تنفساً طبيعياً.', 'لا تلمس المصاب أثناء تحليل أو صدمة جهاز الصدمات.'] },
    whenToCall: { en: ['Call Emergency Services immediately before or as you begin CPR.'], ar: ['اتصل بالإسعاف فوراً عند بدء الإنعاش.'] },
    aftercare: CARDIAC_AFTERCARE
  }),
  makeGuide({
    id: 'cardiac-chest-pain',
    categoryId: 'D',
    title: { en: 'Chest Pain', ar: 'ألم الصدر' },
    summary: { en: 'Any unexplained chest pain, tightness, or pressure must be treated as potentially cardiac until proven otherwise.', ar: 'أي ألم أو ضغط غير مبرر بالصدر يجب التعامل معه كحالة قلبية محتملة حتى يثبت العكس.' },
    severity: 'critical',
    keywords: ['chest pain', 'angina', 'chest tightness', 'ألم الصدر', 'ضيق الصدر'],
    warningSigns: { en: ['Pressure, squeezing, or burning in chest', 'Shortness of breath, sweating, dizziness'], ar: ['ضغط أو عصر أو حرقة بالصدر', 'ضيق تنفس، تعرق، دوخة'] },
    doThisNow: { en: 'Stop all activity, sit the person comfortably, and call Emergency Services if pain lasts >5 minutes or has any red-flag symptoms.', ar: 'أوقف أي مجهود، أجلس المصاب بشكل مريح، واتصل بالإسعاف إذا استمر الألم أكثر من 5 دقائق.' },
    steps: [
      { action: { en: 'Stop & rest upright', ar: 'توقف واسترح جالساً' }, detail: { en: 'Keep calm and loosen tight clothing.', ar: 'اهدأ وفك الملابس الضيقة.' } },
      { action: { en: 'Help with prescribed nitroglycerin if applicable', ar: 'ساعده في أخذ دوائه الموصوف إن وُجد' }, detail: { en: 'Only assist with their own prescribed angina spray/tablet while seated.', ar: 'فقط ساعده في دوائه الشخصي الموصوف وهو جالس.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف' }, detail: { en: 'Do not wait if pain is new, severe, or worsening.', ar: 'لا تنتظر إذا كان الألم جديداً أو شديداً.' } }
    ],
    whatNotToDo: { en: ['Do NOT give someone else’s heart medication.', 'Do NOT let them drive themselves.'], ar: ['لا تعطِ دواء قلب خاصاً بشخص آخر.', 'لا تدعه يقود السيارة بنفسه.'] },
    whenToCall: { en: ['Chest pain lasting >5 minutes, radiating pain, sweating, or breathing trouble.'], ar: ['ألم صدر > 5 دقائق، أو يمتد للذراع/الفك، أو مع تعرق وضيق تنفس.'] },
    aftercare: CARDIAC_AFTERCARE
  }),
  makeGuide({
    id: 'cardiac-sudden-collapse',
    categoryId: 'D',
    title: { en: 'Sudden Collapse', ar: 'السقوط المفاجئ وفقدان الاستجابة' },
    summary: { en: 'Immediate triage for anyone who suddenly collapses: check response, breathing, and start CPR or recovery position.', ar: 'فرز فوري لأي شخص يسقط فجأة: فحص الاستجابة والتنفس والبدء بالإنعاش أو وضع الإفاقة.' },
    severity: 'critical',
    keywords: ['sudden collapse', 'person fell', 'collapsed', 'سقوط مفاجئ', 'انهيار'],
    warningSigns: { en: ['Unresponsive to voice or touch', 'Absent or abnormal breathing'], ar: ['عدم الاستجابة للصوت أو اللمس', 'انعدام أو اضطراب التنفس'] },
    doThisNow: { en: 'Check if scene is safe, tap and shout, check normal breathing for up to 10 seconds. If NOT breathing normally: call Emergency Services and start CPR.', ar: 'تأكد من أمان المكان، اهزز ونادِ، افحص التنفس الطبيعي حتى 10 ثوانٍ. إذا لم يتنفس طبيعياً: اتصل بالإسعاف وابدأ الإنعاش.' },
    steps: [
      { action: { en: 'Check response & breathing', ar: 'افحص الاستجابة والتنفس' }, detail: { en: 'Look at chest for 10 seconds.', ar: 'راقب حركة الصدر 10 ثوانٍ.' } },
      { action: { en: 'If NOT breathing normally → CPR', ar: 'إذا لم يتنفس طبيعياً ← إنعاش قلبي' }, detail: { en: 'Call EMS, get AED, push hard and fast.', ar: 'اتصل بالإسعاف وابدأ ضغطات الصدر.' }, illustration: 'cpr' },
      { action: { en: 'If breathing normally → Recovery Position', ar: 'إذا تنفس طبيعياً ← وضع الإفاقة' }, detail: { en: 'Roll onto side if no spinal injury suspected and monitor closely.', ar: 'اقلبه على جانبه إذا لم يُشتبه بإصابة عمود فقري.' }, illustration: 'recovery-position' }
    ],
    whatNotToDo: { en: ['Do NOT splash water on their face or shake violently.', 'Do NOT give food or drink.'], ar: ['لا ترش الماء على وجهه ولا تهزه بعنف.', 'لا تعطِ طعاماً أو شراباً.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any sudden unexplained collapse.'], ar: ['اتصل بالإسعاف فوراً لأي سقوط مفاجئ غير مبرر.'] },
    aftercare: CARDIAC_AFTERCARE
  }),
  makeGuide({
    id: 'cardiac-shock',
    categoryId: 'D',
    title: { en: 'Severe Bleeding & Circulatory Shock', ar: 'الصدمة النزفية والدورانية' },
    summary: { en: 'Life-threatening drop in blood flow to vital organs from heavy bleeding, trauma, or severe fluid loss.', ar: 'انخفاض خطير في تدفق الدم للأعضاء الحيوية بسبب النزيف الشديد أو الإصابات أو فقدان السوائل.' },
    severity: 'critical',
    keywords: ['shock', 'circulatory shock', 'pale cold clammy', 'صدمة دورانية', 'صدمة نزفية'],
    warningSigns: { en: ['Pale, cold, clammy skin', 'Rapid weak pulse and fast shallow breathing', 'Confusion, restlessness, or fainting'], ar: ['جلد شاحب بارد رطب', 'نبض سريع وضعيف وتنفس سطحي سريع', 'ارتباك أو قلق أو إغماء'] },
    doThisNow: { en: 'Call Emergency Services, control any bleeding immediately, lay the person flat, and keep them warm.', ar: 'اتصل بالإسعاف، أوقف أي نزيف فوراً، أرح المصاب مستلقياً أفقياً، وحافظ على دفئه.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Shock is life-threatening and needs IV fluids/hospital care.', ar: 'الصدمة تهدد الحياة وتحتاج سوائل وريدية.' } },
      { action: { en: 'Stop any bleeding', ar: 'أوقف أي نزيف' }, detail: { en: 'Apply firm direct pressure.', ar: 'اضغط مباشرة بقوة.' } },
      { action: { en: 'Lay flat & keep warm', ar: 'الاستلقاء والتدفئة' }, detail: { en: 'Lay victim flat (raise legs slightly only if no leg/hip/spinal injury) and cover with a blanket.', ar: 'أرحه مستلقياً وغطِّه ببطانية.' } }
    ],
    whatNotToDo: { en: ['Do NOT give anything to eat or drink.', 'Do NOT overheat with hot water bottles.'], ar: ['لا تعطِ المصاب أي طعام أو شراب.', 'لا تسخنه بشدة بقربات ماء ساخن.'] },
    whenToCall: { en: ['Call Emergency Services immediately for all signs of shock.'], ar: ['اتصل بالإسعاف فوراً عند ظهور علامات الصدمة.'] },
    aftercare: CARDIAC_AFTERCARE
  }),
  makeGuide({
    id: 'cardiac-fainting',
    categoryId: 'D',
    title: { en: 'Fainting (Syncope)', ar: 'الإغماء' },
    summary: { en: 'Brief loss of consciousness from a temporary drop in blood flow to the brain; recovery is usually rapid.', ar: 'فقدان وعي مؤقت بسبب انخفاض عابر في تدفق الدم للدماغ؛ غالباً ما يفيق المصاب سريعاً.' },
    severity: 'urgent',
    keywords: ['fainting', 'syncope', 'passed out', 'lightheaded', 'إغماء', 'أغمي عليه'],
    warningSigns: { en: ['Lightheadedness, tunnel vision, nausea, sweating before falling', 'Brief loss of consciousness (<1–2 min)'], ar: ['دوخة وزغللة وغثيان وتعرق قبل السقوط', 'فقدان وعي قصير (أقل من دقيقتين)'] },
    doThisNow: { en: 'Lay the person flat on their back and raise their legs about 30 cm if uninjured. Loosen tight collars and ensure fresh air.', ar: 'أرح المصاب مستلقياً على ظهره وارفع ساقيه نحو 30 سم إذا لم يكن مصاباً. فك الملابس الضيقة ووفّر هواءً نقياً.' },
    steps: [
      { action: { en: 'Lay flat & elevate legs', ar: 'استلقِ وارفع الساقين' }, detail: { en: 'Helps blood return to the brain.', ar: 'يساعد على عودة الدم للدماغ.' } },
      { action: { en: 'Check breathing', ar: 'افحص التنفس' }, detail: { en: 'If not waking up within 1–2 minutes or breathing stops, call EMS.', ar: 'إذا لم يفق خلال دقيقتين أو توقف التنفس، اتصل بالإسعاف.' } },
      { action: { en: 'Recover slowly', ar: 'النهوض تدريجياً' }, detail: { en: 'Keep lying down for 10–15 minutes after waking before sitting up slowly.', ar: 'ابقَ مستلقياً 10–15 دقيقة بعد الإفاقة قبل الجلوس ببطء.' } }
    ],
    whatNotToDo: { en: ['Do NOT sit someone up immediately after fainting.', 'Do NOT slap their face or pour water on them.'], ar: ['لا تجلس المصاب فوراً بعد الإغماء.', 'لا تصفع وجهه ولا تسكب ماءً عليه.'] },
    whenToCall: { en: ['Does not wake within 1–2 minutes', 'Happened during exercise, with chest pain, or in pregnancy', 'Head injury from the fall'], ar: ['لم يفق خلال دقيقتين', 'حدث أثناء مجهود أو مع ألم صدر أو في الحمل', 'إصابة بالرأس أثناء السقوط'] },
    aftercare: CARDIAC_AFTERCARE
  }),
  makeGuide({
    id: 'cardiac-heat-collapse',
    categoryId: 'D',
    title: { en: 'Heat-Related Circulatory Collapse', ar: 'الانهيار الدوراني المرتبط بالحرارة' },
    summary: { en: 'Dizziness, fainting, or collapse from prolonged heat exposure and dehydration.', ar: 'دوخة أو إغماء أو انهيار بسبب التعرض الطويل للحرارة والجفاف.' },
    severity: 'urgent',
    keywords: ['heat collapse', 'heat syncope', 'hot weather fainting', 'انهيار حراري', 'إغماء الحر'],
    warningSigns: { en: ['Heavy sweating, dizziness, weakness, fainting in heat', 'Rapid pulse'], ar: ['تعرق غزير، دوخة، ضعف، إغماء في الحر', 'نبض سريع'] },
    doThisNow: { en: 'Move the person to a cool shaded place, lay them flat with legs elevated, and cool their skin with wet cloths and fanning.', ar: 'انقل المصاب لمكان بارد مظلل، أرحه مستلقياً مع رفع الساقين، وبرّد جلده بكمادات مبللة وتهوية.' },
    steps: [
      { action: { en: 'Move to shade/AC & lay flat', ar: 'انقله للظل وأرحه أفقياً' }, detail: { en: 'Loosen excess clothing.', ar: 'خفف الملابس الزائدة.' } },
      { action: { en: 'Cool skin actively', ar: 'برّد الجلد' }, detail: { en: 'Apply cool damp cloths to neck, armpits, and groin.', ar: 'ضع كمادات باردة على الرقبة وتحت الإبطين.' } },
      { action: { en: 'Sip cool water if fully alert', ar: 'اشرب ماءً بارداً ببطء إذا كان واعياً تماماً' }, detail: { en: 'Oral rehydration or water only if fully conscious.', ar: 'فقط إذا كان واعياً ولا يتقيأ.' } }
    ],
    whatNotToDo: { en: ['Do NOT give fluids if drowsy or confused.', 'Do NOT leave in direct sun.'], ar: ['لا تعطِ سوائل إذا كان نعساناً أو مرتبكاً.', 'لا تتركه تحت الشمس.'] },
    whenToCall: { en: ['Confusion, hot dry skin, temperature >40°C (heatstroke), or failure to recover within 15–20 minutes.'], ar: ['ارتباك، جلد ساخن جاف (ضربة شمس)، أو عدم التحسن خلال 20 دقيقة.'] },
    aftercare: CARDIAC_AFTERCARE
  }),
  makeGuide({
    id: 'cardiac-hypothermia',
    categoryId: 'D',
    title: { en: 'Hypothermia-Related Circulatory Emergencies', ar: 'طوارئ الدورة الدموية المرتبطة بانخفاض الحرارة' },
    summary: { en: 'Dangerous drop in core body temperature (<35°C) slowing heart rate and breathing.', ar: 'انخفاض خطير في حرارة الجسم الأساسية (<35°م) يبطئ القلب والتنفس.' },
    severity: 'critical',
    keywords: ['hypothermia', 'freezing', 'cold exposure', 'انخفاض الحرارة', 'تجمد'],
    warningSigns: { en: ['Uncontrollable shivering (may stop in severe hypothermia)', 'Slurred speech, confusion, clumsiness', 'Slow weak pulse'], ar: ['ارتعاش شديد (قد يتوقف في الحالات الحرجة)', 'تلعثم، ارتباك، بطء حركة', 'نبض بطيء وضعيف'] },
    doThisNow: { en: 'Call Emergency Services. Move gently out of the cold, replace wet clothes with dry blankets, and warm the core (chest/neck/groin) gradually.', ar: 'اتصل بالإسعاف. انقله لمكان دافئ برفق، استبدل الملابس المبللة بأغطية جافة، ودفّئ الجذع تدريجياً.' },
    steps: [
      { action: { en: 'Handle gently', ar: 'تعامل معه برفق شديد' }, detail: { en: 'Rough movement can trigger fatal heart rhythms in severe hypothermia.', ar: 'الحركة العنيفة قد تسبب اضطراباً قلبياً خطيراً.' } },
      { action: { en: 'Remove wet clothes & insulate', ar: 'انزع الملابس المبللة وغطِّه' }, detail: { en: 'Wrap head and body in dry blankets.', ar: 'لف الرأس والجسم بأغطية جافة.' } },
      { action: { en: 'Warm core gradually', ar: 'دفّئ الجذع تدريجياً' }, detail: { en: 'Apply warm (not hot) compresses to chest, neck, and armpits.', ar: 'ضع كمادات دافئة (غير ساخنة) على الصدر والرقبة.' } }
    ],
    whatNotToDo: { en: ['Do NOT rub limbs or place in a hot bath.', 'Do NOT give alcohol.'], ar: ['لا تدلك الأطراف ولا تضعه في حمام ساخن.', 'لا تعطِ كحولاً.'] },
    whenToCall: { en: ['Call Emergency Services immediately for moderate/severe hypothermia.'], ar: ['اتصل بالإسعاف فوراً لحالات انخفاض الحرارة المتوسطة والشديدة.'] },
    aftercare: CARDIAC_AFTERCARE
  })
];
