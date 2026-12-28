import { makeGuide } from './guideHelpers';

const EENT_AFTERCARE = {
  monitor: { en: 'Monitor vision, hearing, nasal breathing, tooth stability, and signs of infection.', ar: 'راقب الرؤية، السمع، التنفس الأنفي، ثبات الأسنان، وعلامات العدوى.' },
  complications: { en: 'Corneal abrasion/blindness, tooth loss, septal hematoma, or facial fracture.', ar: 'خدش القرنية أو فقدان البصر، فقدان السن، أو كسر عظام الوجه.' },
  evaluation: { en: 'Ophthalmologist, dentist (within 30–60 min for knocked-out teeth), or ENT/ER evaluation as indicated.', ar: 'فحص طبيب عيون، أو طبيب أسنان (خلال 30–60 دقيقة للسن المخلوع)، أو طوارئ أنف وأذن.' },
  tellResponders: { en: 'Exact mechanism (chemical name, high-speed metal, impact), time tooth was knocked out, and any vision loss.', ar: 'آلية الإصابة (اسم المادة الكيميائية، شظية، صدمة)، وقت خلع السن، وأي فقدان للرؤية.' }
};

export const CAT_J_GUIDES = [
  makeGuide({
    id: 'eye-foreign-object',
    categoryId: 'J',
    title: { en: 'Foreign Object in the Eye', ar: 'جسم غريب في العين' },
    summary: { en: 'Dust, eyelash, sand, or metal/glass particle in the eye.', ar: 'غبار أو رمش أو رمل أو شظية معدنية/زجاجية في العين.' },
    severity: 'urgent',
    keywords: ['something in eye', 'dust in eye', 'metal in eye', 'جسم غريب بالعين', 'تراب في العين'],
    warningSigns: { en: ['Gritty feeling, tearing, redness', 'Severe pain or embedded particle (NEVER touch)'], ar: ['شعور بوجود رمل، دموع، احمرار', 'ألم شديد أو جسم مغروس (لا تلمسه)'] },
    doThisNow: { en: 'Do NOT rub the eye. Gently flush the eye with clean lukewarm water or sterile saline.', ar: 'لا تفرك العين أبداً. اغسل العين برفق بماء نظيف فاتر أو محلول ملحي معقم.' },
    steps: [
      { action: { en: 'Flush gently with clean water/saline', ar: 'اغسل برفق بماء نظيف/محلول ملحي' }, detail: { en: 'Pour from inner corner outward.', ar: 'صب الماء من الزاوية الداخلية للخارج.' } },
      { action: { en: 'If embedded: cover BOTH eyes lightly & go to ER', ar: 'إذا كان مغروساً: غطِّ العينين برفق وتوجه للطوارئ' }, detail: { en: 'Do not try to pull out anything stuck in the eyeball.', ar: 'لا تحاول سحب أي جسم عالق بمقلة العين.' } }
    ],
    whatNotToDo: { en: ['NEVER rub the eye.', 'NEVER use tweezers or cotton swabs on the eyeball.'], ar: ['لا تفرك العين أبداً.', 'لا تستخدم ملقاطاً أو أعواد قطن على مقلة العين.'] },
    whenToCall: { en: ['Embedded object, high-speed grinding/metal chip, vision loss, or persistent pain.'], ar: ['جسم مغروس، شظية معدن، ضعف رؤية، أو ألم مستمر.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'eye-chemical-burn',
    categoryId: 'J',
    title: { en: 'Chemical Eye Burns', ar: 'الحروق الكيميائية للعين' },
    summary: { en: 'Splash of bleach, acid, alkali, cement, or cleaning spray in the eye — immediate flushing saves sight.', ar: 'رذاذ كلور أو حمض أو قلوي أو منظف في العين — الغسل الفوري ينقذ البصر.' },
    severity: 'critical',
    keywords: ['chemical eye burn', 'bleach in eye', 'soap in eye', 'حرق كيميائي للعين'],
    warningSigns: { en: ['Immediate burning pain, tearing, eyelid spasm, blurred vision'], ar: ['ألم حارق فوري، دموع، تشنج الجفون، ضبابية رؤية'] },
    doThisNow: { en: 'Flush IMMEDIATELY with clean running water for 20–30 minutes, holding eyelids open and tilting injured eye downward.', ar: 'اغسل فوراً بماء جارٍ نظيف لمدة 20–30 دقيقة مع فتح الجفنين وإمالة الرأس بحيث تكون العين المصابة للأسفل.' },
    steps: [
      { action: { en: 'Irrigate 20–30 minutes non-stop', ar: 'غسل متواصل 20–30 دقيقة' }, detail: { en: 'Use shower, tap, or clean bottled water immediately.', ar: 'استخدم الصنبور أو الدش أو ماء معبأ فوراً.' } },
      { action: { en: 'Go to ER / Eye Emergency', ar: 'توجه فوراً لطوارئ العيون' }, detail: { en: 'Bring chemical container.', ar: 'أحضر عبوة المادة.' } }
    ],
    whatNotToDo: { en: ['Do NOT rub the eye.', 'Do NOT delay flushing to drive to the hospital first.'], ar: ['لا تفرك العين.', 'لا تؤخر الغسل للذهاب للمستشفى أولاً.'] },
    whenToCall: { en: ['Call Emergency Services / go to ER immediately after flushing.'], ar: ['توجه للطوارئ فوراً بعد الغسل.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'eye-trauma',
    categoryId: 'J',
    title: { en: 'Eye Trauma (Blunt or Penetrating)', ar: 'إصابات العين الرضحية' },
    summary: { en: 'Direct blow to the eye (ball, fist) or sharp cut/penetration of the eyeball.', ar: 'ضربة مباشرة للعين أو جرح حاد بمقلة العين.' },
    severity: 'critical',
    keywords: ['eye trauma', 'hit in eye', 'cut eye', 'إصابة عين', 'ضربة بالعين'],
    warningSigns: { en: ['Vision loss or double vision', 'Blood inside colored part of eye', 'Cut eyelid or misshapen pupil'], ar: ['فقدان أو ازدواج الرؤية', 'دم داخل العين', 'جرح بالجفن أو تشوه الحدقة'] },
    doThisNow: { en: 'Do NOT press on the eye. Shield it gently with a rigid paper cup taped around the bone (no pressure on eyeball) and seek emergency eye care.', ar: 'لا تضغط على العين. احمِها بغطاء صلب (مثل كوب ورقي) مثبت على العظم دون لمس العين وتوجه للطوارئ.' },
    steps: [
      { action: { en: 'Shield without pressing', ar: 'حماية دون ضغط' }, detail: { en: 'Rest a rigid cup/shield on the brow and cheek bones.', ar: 'ضع كوباً ورقياً على عظام الحاجب والخد.' } },
      { action: { en: 'If blunt bruise only: gentle cold compress around eye', ar: 'للكدمة البسيطة فقط: كمادة باردة حول العين' }, detail: { en: 'Never press on the eyeball itself.', ar: 'لا تضغط على مقلة العين أبداً.' } }
    ],
    whatNotToDo: { en: ['NEVER press, rub, or wash a cut/penetrated eyeball.', 'NEVER remove an object stuck in the eye.'], ar: ['لا تضغط أو تغسل مقلة عين مجروحة.', 'لا تنزع جسماً مغروساً بالعين.'] },
    whenToCall: { en: ['Any vision change, cut eyeball, blood inside eye, or severe pain.'], ar: ['أي تغير بالرؤية أو جرح أو دم داخل العين أو ألم شديد.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'ear-injuries',
    categoryId: 'J',
    title: { en: 'Ear Injuries & Foreign Objects', ar: 'إصابات الأذن والأجسام الغريبة' },
    summary: { en: 'External ear cuts, objects/insects in the ear canal, or bleeding after head trauma.', ar: 'جروح صيوان الأذن، دخول جسم أو حشرة في القناة، أو نزيف بعد إصابة رأس.' },
    severity: 'urgent',
    keywords: ['ear injury', 'bug in ear', 'bleeding ear', 'إصابة أذن', 'حشرة في الأذن'],
    warningSigns: { en: ['Blood or clear fluid from ear after head injury (CRITICAL)', 'Severe ear pain or hearing loss'], ar: ['دم أو سائل شفاف من الأذن بعد ضربة رأس (حرج)', 'ألم شديد أو ضعف سمع'] },
    doThisNow: { en: 'If blood/fluid drains after a head injury, do NOT plug the ear — cover loosely and call Emergency Services. For a live insect, tilt ear up and float gently with clean warm mineral/olive oil only if eardrum is intact.', ar: 'إذا خرج دم/سائل بعد إصابة رأس: لا تسد الأذن، غطِّها برفق واتصل بالإسعاف. للحشرة الحية: أمل الأذن لأعلى وضع بضع نقاط زيت دافئ إذا كانت الطبلة سليمة.' },
    steps: [
      { action: { en: 'Check for head trauma first', ar: 'تحقق من وجود إصابة رأس أولاً' }, detail: { en: 'Clear fluid or blood from ear after trauma = possible skull fracture.', ar: 'السائل الشفاف أو الدم بعد صدمة يعني احتمال كسر جمجمة.' } },
      { action: { en: 'Do NOT probe ear canal', ar: 'لا تدخل أدوات في قناة الأذن' }, detail: { en: 'Let a doctor remove beads/beans safely.', ar: 'دع الطبيب يزيل الأجسام الغريبة بأمان.' } }
    ],
    whatNotToDo: { en: ['NEVER poke cotton swabs, pins, or tweezers into the ear canal.', 'NEVER pour liquid in if eardrum perforation is suspected.'], ar: ['لا تدخل أعواد القطن أو الدبابيس في الأذن.', 'لا تصب سوائل عند الاشتباه بثقب الطبلة.'] },
    whenToCall: { en: ['Bleeding/clear fluid after head injury, button battery in ear, or severe pain.'], ar: ['نزيف أو سائل بعد إصابة رأس، بطارية بالأذن، أو ألم شديد.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'nose-injuries',
    categoryId: 'J',
    title: { en: 'Nose Injuries (Broken Nose / Trauma)', ar: 'إصابات وكسور الأنف' },
    summary: { en: 'Blunt trauma to the nose causing bleeding, swelling, or deviation.', ar: 'صدمة بالأنف تسبب نزيفاً أو تورماً أو انحرافاً.' },
    severity: 'urgent',
    keywords: ['broken nose', 'nose injury', 'hit in nose', 'كسر الأنف', 'إصابة أنف'],
    warningSigns: { en: ['Crooked nose, nosebleed, bruising around eyes', 'Clear watery fluid dripping (head trauma red flag)'], ar: ['انحراف الأنف، رعاف، كدمات حول العينين', 'سيلان سائل مائي شفاف (علامة خطر)'] },
    doThisNow: { en: 'Sit upright, lean slightly forward, pinch soft part of nose for 10–15 minutes to stop bleeding, and apply a wrapped cold pack gently.', ar: 'اجلس مائلاً للأمام، اضغط على الجزء اللين للأنف 10–15 دقيقة لإيقاف النزيف، وضع كمادة باردة ملفوفة برفق.' },
    steps: [
      { action: { en: 'Lean forward & pinch soft nose', ar: 'أمل للأمام واضغط على الأنف' }, detail: { en: 'Breathe through mouth.', ar: 'تنفس من الفم.' } },
      { action: { en: 'Apply wrapped cold compress', ar: 'كمادة باردة ملفوفة' }, detail: { en: 'Reduces swelling without pressing hard on bone.', ar: 'لتخفيف التورم دون ضغط على العظم.' } }
    ],
    whatNotToDo: { en: ['Do NOT try to straighten a crooked nose yourself.', 'Do NOT tilt head back.'], ar: ['لا تحاول تقويم أنف منحرف بنفسك.', 'لا ترجع الرأس للخلف.'] },
    whenToCall: { en: ['Difficulty breathing through nose, clear watery fluid, severe deformity, or unstoppable bleeding.'], ar: ['صعوبة التنفس، سائل شفاف، تشوه شديد، أو نزيف لا يتوقف.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'dental-trauma',
    categoryId: 'J',
    title: { en: 'Dental Trauma Overview', ar: 'إصابات الأسنان' },
    summary: { en: 'Loose, displaced, chipped, or knocked-out teeth from falls or sports impacts.', ar: 'تخلخل أو تحرك أو كسر أو خلع الأسنان بسبب السقوط أو الرياضة.' },
    severity: 'urgent',
    keywords: ['dental trauma', 'loose tooth', 'hit mouth', 'إصابة أسنان'],
    warningSigns: { en: ['Loose or shifted tooth', 'Gum bleeding, jaw pain'], ar: ['سن متخلخل أو متحرك', 'نزيف لثة وألم فك'] },
    doThisNow: { en: 'Control gum bleeding by biting gently on damp sterile gauze and see an emergency dentist promptly.', ar: 'أوقف نزيف اللثة بالعض برفق على شاش معقم رطب وراجع طبيب الأسنان فوراً.' },
    steps: [
      { action: { en: 'Control bleeding with gauze', ar: 'أوقف النزيف بالشاش' }, detail: { en: 'Bite gently for 10 minutes.', ar: 'عض برفق 10 دقائق.' } },
      { action: { en: 'See dentist urgently', ar: 'راجع طبيب الأسنان عاجلاً' }, detail: { en: 'Displaced teeth have best outcomes when stabilized early.', ar: 'التثبيت المبكر ينقذ السن.' } }
    ],
    whatNotToDo: { en: ['Do NOT wiggle a loose tooth.'], ar: ['لا تحرك السن المتخلخل.'] },
    whenToCall: { en: ['Suspected jaw fracture, uncontrolled bleeding, or knocked-out permanent tooth.'], ar: ['اشتباه كسر فك، نزيف مستمر، أو خلع سن دائم.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'dental-knocked-out-tooth',
    categoryId: 'J',
    title: { en: 'Knocked-Out Teeth (Avulsion)', ar: 'الأسنان المخلوعة بالكامل' },
    summary: { en: 'A permanent tooth completely knocked out of its socket — time-critical (best within 30–60 minutes).', ar: 'خروج سن دائم بالكامل من مكانه — الوقت حاسم (يفضل خلال 30–60 دقيقة).' },
    severity: 'urgent',
    keywords: ['knocked out tooth', 'tooth fell out', 'avulsed tooth', 'سن مخلوع', 'سقوط سن'],
    warningSigns: { en: ['Empty bleeding socket', 'Intact permanent tooth found'], ar: ['مكان سن فارغ نازف', 'وجود السن الدائم كاملاً'] },
    doThisNow: { en: 'Pick up the tooth by the CROWN (white chewing top) ONLY — NEVER touch the root. Store in cold milk (or saliva) and get to an emergency dentist within 30–60 minutes.', ar: 'أمسك السن من التاج (الجزء الأبيض) فقط — لا تلمس الجذر أبداً. احفظه في حليب بارد (أو لعاب المصاب) وتوجه لطبيب الأسنان خلال 30–60 دقيقة.' },
    steps: [
      { action: { en: 'Hold by crown ONLY', ar: 'أمسك من التاج فقط' }, detail: { en: 'Never touch or scrub the root.', ar: 'لا تلمس الجذر ولا تفركه.' } },
      { action: { en: 'Rinse briefly if dirty (milk/saline)', ar: 'اشطفه برفق إن اتسخ (حليب/محلول ملحي)' }, detail: { en: '10 seconds max; do not scrub.', ar: '10 ثوانٍ كحد أقصى دون فرك.' } },
      { action: { en: 'Store in cold milk & rush to dentist', ar: 'احفظه في حليب بارد وتوجه للطبيب فوراً' }, detail: { en: 'Do NOT store in plain tap water or dry tissue. (Never re-implant baby teeth).', ar: 'لا تحفظه في ماء الصنبور أو منديل جاف. (لا تعد زرع الأسنان اللبنية).' } }
    ],
    whatNotToDo: { en: ['NEVER scrub the root or wrap the tooth in dry tissue.', 'NEVER re-insert a baby (primary) tooth.'], ar: ['لا تفرك جذر السن ولا تلفه في منديل جاف.', 'لا تعد زرع سن لبني لطفل.'] },
    whenToCall: { en: ['Urgent emergency dental care within 30–60 minutes.'], ar: ['رعاية أسنان طارئة خلال 30–60 دقيقة.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'dental-broken-teeth',
    categoryId: 'J',
    title: { en: 'Broken / Chipped Teeth', ar: 'الأسنان المكسورة' },
    summary: { en: 'Fractured tooth exposing sensitive dentin or bleeding pulp.', ar: 'كسر في السن يكشف العاج الحساس أو العصب.' },
    severity: 'moderate',
    keywords: ['broken tooth', 'chipped tooth', 'كسر سن'],
    warningSigns: { en: ['Sharp edge, pain with air/cold', 'Pink/bleeding dot in center of tooth'], ar: ['حافة حادة، ألم مع الهواء أو البارد', 'نقطة دم في مركز السن'] },
    doThisNow: { en: 'Rinse mouth gently with warm water, save any broken tooth piece in milk/water, and see a dentist promptly.', ar: 'تمضمض برفق بماء دافئ، احتفظ بالجزء المكسور في حليب أو ماء، وراجع طبيب الأسنان.' },
    steps: [
      { action: { en: 'Rinse & save fragment', ar: 'مضمضة وحفظ القطعة المكسورة' }, detail: { en: 'Check lips for embedded fragments.', ar: 'افحص الشفاه للتأكد من عدم وجود شظايا.' } },
      { action: { en: 'Cold pack on cheek & dental visit', ar: 'كمادة باردة على الخد وزيارة الطبيب' }, detail: { en: 'Avoid hot/cold foods.', ar: 'تجنب الأطعمة الساخنة والباردة.' } }
    ],
    whatNotToDo: { en: ['Do NOT glue a broken tooth back on.'], ar: ['لا تلصق السن المكسور بغراء.'] },
    whenToCall: { en: ['Severe pain, bleeding pulp, or associated jaw injury.'], ar: ['ألم شديد، نزيف من العصب، أو إصابة بالفك.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'mouth-injuries',
    categoryId: 'J',
    title: { en: 'Mouth Injuries', ar: 'إصابات الفم الداخلية' },
    summary: { en: 'Cuts to gums, inside of cheeks, palate, or tongue.', ar: 'جروح اللثة أو باطن الخد أو سقف الحلق أو اللسان.' },
    severity: 'moderate',
    keywords: ['mouth injury', 'bit tongue', 'gum cut', 'جرح الفم', 'عض اللسان'],
    warningSigns: { en: ['Bleeding in mouth', 'Swelling'], ar: ['نزيف بالفم', 'تورم'] },
    doThisNow: { en: 'Lean forward and press clean damp gauze firmly onto the bleeding spot for 10 minutes.', ar: 'أمل الرأس للأمام واضغط بشاش معقم رطب على موضع النزيف 10 دقائق.' },
    steps: [
      { action: { en: 'Direct pressure with damp gauze', ar: 'ضغط مباشر بشاش رطب' }, detail: { en: 'Keep head upright/forward.', ar: 'أبقِ الرأس للأمام.' } },
      { action: { en: 'Check airway & teeth', ar: 'افحص مجرى الهواء والأسنان' }, detail: { en: 'Ensure no loose fragments.', ar: 'تأكد من عدم وجود شظايا.' } }
    ],
    whatNotToDo: { en: ['Do NOT lean head backward.'], ar: ['لا ترجع الرأس للخلف.'] },
    whenToCall: { en: ['Bleeding >15 min, deep palate/tongue wound, or breathing trouble.'], ar: ['نزيف > 15 دقيقة، جرح عميق بسقف الحلق أو اللسان، أو صعوبة تنفس.'] },
    aftercare: EENT_AFTERCARE
  }),
  makeGuide({
    id: 'facial-injuries',
    categoryId: 'J',
    title: { en: 'Facial Injuries', ar: 'إصابات الوجه' },
    summary: { en: 'Blunt or sharp trauma to cheekbones, jaw, forehead, or soft tissue — always screen for neck/brain injury.', ar: 'إصابات عظام الوجنتين أو الفك أو الجبهة — يجب دائماً فحص الرقبة والدماغ.' },
    severity: 'urgent',
    keywords: ['facial injury', 'jaw pain', 'cheek fracture', 'إصابة وجه', 'كسر فك'],
    warningSigns: { en: ['Jaw misalignment, double vision, facial numbness', 'Heavy bleeding or airway swelling'], ar: ['عدم تطابق الفكين، ازدواج الرؤية، تنميل الوجه', 'نزيف غزير أو تورم مجرى الهواء'] },
    doThisNow: { en: 'Keep airway clear, control bleeding gently, stabilize head/neck if high-energy impact, and seek ER care.', ar: 'حافظ على مجرى الهواء، أوقف النزيف برفق، ثبّت الرأس والرقبة عند الصدمات القوية، وتوجه للطوارئ.' },
    steps: [
      { action: { en: 'Protect airway & cervical spine', ar: 'احمِ مجرى الهواء والرقبة' }, detail: { en: 'Sit upright leaning forward if conscious and no spine injury.', ar: 'اجلس مائلاً للأمام إذا كان واعياً دون إصابة عمود فقري.' } },
      { action: { en: 'Control bleeding gently', ar: 'أوقف النزيف برفق' }, detail: { en: 'Avoid pressing hard over broken facial bones.', ar: 'تجنب الضغط القوي فوق العظام المكسورة.' } }
    ],
    whatNotToDo: { en: ['Do NOT force a dislocated/broken jaw shut.'], ar: ['لا تجبر فكاً مكسوراً أو مخلوعاً على الإغلاق.'] },
    whenToCall: { en: ['Breathing trouble, suspected jaw/facial fracture, vision changes, or concussion signs.'], ar: ['صعوبة تنفس، اشتباه كسر فك/وجه، تغير رؤية، أو علامات ارتجاج.'] },
    aftercare: EENT_AFTERCARE
  })
];
