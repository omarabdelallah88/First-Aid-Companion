import { makeGuide } from './guideHelpers';

const BLEEDING_AFTERCARE = {
  monitor: {
    en: 'Check dressing for soaked-through blood, and watch for signs of infection (redness, warmth, pus, fever) over 48–72 hours.',
    ar: 'راقب الضمادة للتأكد من توقف النزيف، وانتبه لعلامات العدوى (احمرار، سخونة، صديد، حمى) خلال 48–72 ساعة.'
  },
  complications: {
    en: 'Hypovolemic shock from heavy blood loss, wound infection, tetanus, or nerve/tendon damage.',
    ar: 'الصدمة النزفية بسبب فقدان الدم، أو عدوى الجرح، أو التيتانوس، أو تلف الأعصاب والأوتار.'
  },
  evaluation: {
    en: 'Deep, gaping, dirty, or bite wounds often need stitches, cleaning, antibiotics, or a tetanus booster.',
    ar: 'الجروح العميقة أو المتسخة أو العضات تحتاج غالباً لغرز طبية أو مضادات حيوية أو جرعة تيتانوس.'
  },
  tellResponders: {
    en: 'Estimated blood loss, time injury occurred, whether a tourniquet was applied (and exact time), and mechanism of injury.',
    ar: 'تقدير كمية الدم المفقود، وقت الإصابة، وهل تم استخدام عاصبة (مع الوقت الدقيق لوضعها).'
  }
};

export const CAT_B_GUIDES = [
  makeGuide({
    id: 'bleeding-minor-cuts',
    categoryId: 'B',
    title: { en: 'Minor Cuts', ar: 'الجروح البسيطة' },
    summary: { en: 'Small, shallow cuts that stop bleeding quickly with gentle pressure.', ar: 'جروح سطحية صغيرة يتوقف نزيفها سريعاً بضغط خفيف.' },
    severity: 'moderate',
    keywords: ['minor cut', 'small cut', 'paper cut', 'kitchen cut', 'جرح بسيط', 'جرح سكين خفيف'],
    warningSigns: { en: ['Slow oozing that stops within 5–10 minutes', 'Shallow edges'], ar: ['نزيف خفيف يتوقف خلال 5–10 دقائق', 'حواف سطحية'] },
    doThisNow: { en: 'Wash your hands, rinse the cut under clean running water, and apply gentle direct pressure with a clean gauze.', ar: 'اغسل يديك، نظف الجرح بماء جارٍ نظيف، واضغط برفق بشاش نظيف.' },
    steps: [
      { action: { en: 'Wash hands & rinse wound', ar: 'اغسل يديك ونظف الجرح' }, detail: { en: 'Rinse gently with clean running water to remove dirt.', ar: 'اشطف الجرح بماء جارٍ نظيف لإزالة الأوساخ.' } },
      { action: { en: 'Apply gentle pressure', ar: 'اضغط برفق' }, detail: { en: 'Press with clean gauze until bleeding stops.', ar: 'اضغط بشاش معقم حتى يتوقف النزيف.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Cover with clean bandage', ar: 'غطِّ بضمادة نظيفة' }, detail: { en: 'Apply a sterile adhesive bandage.', ar: 'ضع لاصقاً طبياً معقماً.' } }
    ],
    whatNotToDo: { en: ['Do NOT use cotton wool (fibers stick to the wound).', 'Do NOT apply coffee, tobacco, or unsterile powders.'], ar: ['لا تستخدم القطن العادي لأن أليافه تلتصق بالجرح.', 'لا تضع البن أو التبغ أو مساحيق غير معقمة.'] },
    whenToCall: { en: ['Bleeding does not stop after 10 minutes', 'Wound is deep or gaping', 'Signs of infection develop'], ar: ['لم يتوقف النزيف بعد 10 دقائق', 'الجرح عميق أو متباعد الحواف', 'ظهور علامات عدوى'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-deep-cuts',
    categoryId: 'B',
    title: { en: 'Deep Cuts', ar: 'الجروح العميقة' },
    summary: { en: 'Cuts penetrating fat, muscle, or deeper tissues that gape open and bleed heavily.', ar: 'جروح تخترق الدهون أو العضلات وتكون مفتوحة الحواف وتنزف بغزارة.' },
    severity: 'urgent',
    keywords: ['deep cut', 'gash', 'stitches', 'جرح عميق', 'غرز'],
    warningSigns: { en: ['Gaping wound edges', 'Visible fat or muscle', 'Heavy continuous bleeding'], ar: ['حواف جرح متباعدة', 'رؤية الدهون أو العضلات', 'نزيف غزير مستمر'] },
    doThisNow: { en: 'Apply firm, continuous direct pressure using a sterile dressing or clean cloth.', ar: 'اضغط بقوة واستمرار مباشرة على الجرح باستخدام شاش معقم أو قماش نظيف.' },
    steps: [
      { action: { en: 'Apply firm direct pressure', ar: 'اضغط مباشرة بقوة' }, detail: { en: 'Press firmly for at least 10 minutes without peeking.', ar: 'اضغط بقوة 10 دقائق متواصلة دون رفع الضمادة.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Add layers if soaked', ar: 'أضف طبقات إذا تشبعت بالدم' }, detail: { en: 'Place a new pad on top of the soaked one; do not remove the first pad.', ar: 'ضع ضمادة جديدة فوق الأولى دون نزعها.' } },
      { action: { en: 'Seek urgent medical stitches', ar: 'توجه للطوارئ للخياطة الطبية' }, detail: { en: 'Deep cuts need professional cleaning and closure.', ar: 'الجروح العميقة تحتاج تنظيفاً وخياطة طبية.' } }
    ],
    whatNotToDo: { en: ['Do NOT remove the original blood-soaked dressing.', 'Do NOT probe inside a deep wound.'], ar: ['لا تنزع الضمادة الأولى المشبعة بالدم.', 'لا تفتش داخل الجرح العميق.'] },
    whenToCall: { en: ['Bleeding spurts or will not stop', 'Numbness or inability to move fingers/toes', 'Dizziness or shock'], ar: ['نزيف متدفق أو لا يتوقف', 'تنميل أو عجز عن تحريك الأصابع', 'دوخة أو صدمة'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-severe-external',
    categoryId: 'B',
    title: { en: 'Severe External Bleeding', ar: 'النزيف الخارجي الحاد' },
    summary: { en: 'Life-threatening blood loss that can rapidly cause hypovolemic shock.', ar: 'فقدان دم شديد يهدد الحياة وقد يؤدي سريعاً إلى الصدمة النزفية.' },
    severity: 'critical',
    keywords: ['severe bleeding', 'heavy bleeding', 'hemorrhage', 'blood loss', 'نزيف حاد', 'نزيف شديد'],
    warningSigns: { en: ['Blood soaking through clothes rapidly', 'Pooling blood on floor', 'Pale, cold, clammy skin or confusion'], ar: ['تشبع الملابس بالدم سريعاً', 'تجمع الدم على الأرض', 'شحوب وبرودة الجلد أو ارتباك'] },
    doThisNow: { en: 'Call Emergency Services and apply HARD, continuous direct pressure directly onto the bleeding wound.', ar: 'اتصل بالإسعاف واضغط بقوة شديدة ومستمرة مباشرة على مكان النزيف.' },
    steps: [
      { action: { en: 'Apply hard direct pressure', ar: 'اضغط بقوة مباشرة' }, detail: { en: 'Use sterile gauze, clean towel, or gloved hands directly over the wound.', ar: 'استخدم شاشاً معقماً أو منشفة نظيفة واضغط بكلتا يديك.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Have someone else call while you maintain pressure.', ar: 'اطلب من شخص آخر الاتصال بينما تواصل الضغط.' } },
      { action: { en: 'Use tourniquet if limb bleeding is uncontrolled', ar: 'استخدم العاصبة للنزيف المهدد للحياة بالأطراف' }, detail: { en: 'If life-threatening limb bleeding fails to stop with direct pressure, apply a commercial tourniquet 5–7 cm above the wound (not on a joint) and note the exact time.', ar: 'إذا فشل الضغط المباشر في إيقاف نزيف طرف مهدد للحياة، ضع عاصبة أعلى الجرح بـ 5–7 سم (بعيداً عن المفصل) وسجّل الوقت.' } },
      { action: { en: 'Lay victim flat & keep warm', ar: 'أرح المصاب أفقياً وحافظ على دفئه' }, detail: { en: 'Treat for shock while waiting for ambulance.', ar: 'عالج الصدمة لحين وصول الإسعاف.' } }
    ],
    whatNotToDo: { en: ['Do NOT release pressure repeatedly to check if bleeding stopped.', 'Do NOT remove a tourniquet once applied — only hospital staff should remove it.'], ar: ['لا ترفع الضغط كل لحظة لفحص الجرح.', 'لا تفك العاصبة بعد وضعها — الفريق الطبي فقط يزيلها.'] },
    whenToCall: { en: ['Call Emergency Services IMMEDIATELY for any severe external bleeding.'], ar: ['اتصل بالإسعاف فوراً لأي نزيف خارجي حاد.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-arterial',
    categoryId: 'B',
    title: { en: 'Arterial Bleeding', ar: 'النزيف الشرياني' },
    summary: { en: 'Bright red blood spurting or pulsing with the heartbeat — a critical emergency.', ar: 'دم أحمر فاتح يتدفق أو ينبض مع دقات القلب — حالة طارئة حرجة.' },
    severity: 'critical',
    keywords: ['arterial bleeding', 'spurting blood', 'bright red blood', 'نزيف شرياني', 'دم ينبض'],
    warningSigns: { en: ['Bright red blood', 'Spurting or pulsating flow', 'Rapid blood loss'], ar: ['دم أحمر فاتح', 'تدفق نابض أو متدفق بقوة', 'فقدان دم سريع'] },
    doThisNow: { en: 'Apply maximum direct pressure immediately and call Emergency Services. Prepare a tourniquet if on a limb.', ar: 'اضغط بأقصى قوة مباشرة فوراً واتصل بالإسعاف، واستخدم العاصبة إذا كان النزيف في طرف ولم يتوقف.' },
    steps: [
      { action: { en: 'Press hard directly on the artery/wound', ar: 'اضغط بقوة على الجرح مباشرة' }, detail: { en: 'Use both hands and body weight if needed.', ar: 'استخدم كلتا يديك وثبت الضغط.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Report arterial spurting bleeding.', ar: 'أبلغ عن نزيف شرياني نابض.' } },
      { action: { en: 'Apply tourniquet if limb hemorrhage continues', ar: 'ضع العاصبة إذا استمر نزيف الطرف' }, detail: { en: 'Place 5–7 cm above wound, tighten until bleeding stops, write down the time.', ar: 'ضعها أعلى الجرح بـ 5–7 سم واكتب الوقت الدقيق.' } }
    ],
    whatNotToDo: { en: ['Do NOT use a thin wire or shoelace as a tourniquet.', 'Do NOT loosen the tourniquet once bleeding is controlled.'], ar: ['لا تستخدم سلكاً رفيعاً أو رباط حذاء كعاصبة.', 'لا ترخِ العاصبة بعد توقف النزيف.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-venous',
    categoryId: 'B',
    title: { en: 'Venous Bleeding', ar: 'النزيف الوريدي' },
    summary: { en: 'Dark red blood flowing steadily (not spurting) from a damaged vein.', ar: 'دم أحمر داكن يتدفق بانسياب مستمر من وريد متضرر.' },
    severity: 'urgent',
    keywords: ['venous bleeding', 'dark red blood', 'steady bleeding', 'نزيف وريدي'],
    warningSigns: { en: ['Dark red blood', 'Steady, heavy flow', 'Can still cause serious blood loss'], ar: ['دم أحمر داكن', 'تدفق مستمر وغزير', 'قد يسبب فقدان دم خطير'] },
    doThisNow: { en: 'Apply firm, steady direct pressure over the wound with a sterile pad.', ar: 'اضغط بثبات وبقوة مباشرة على الجرح بشاش معقم.' },
    steps: [
      { action: { en: 'Apply direct pressure', ar: 'اضغط مباشرة' }, detail: { en: 'Hold firm pressure for 10+ minutes.', ar: 'واصل الضغط لمدة 10 دقائق على الأقل.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Apply pressure bandage', ar: 'ضع ضمادة ضاغطة' }, detail: { en: 'Wrap firmly (not cutting off distal pulse) once controlled.', ar: 'لف الضمادة بثبات دون قطع الدورة الدموية.' } },
      { action: { en: 'Seek medical care', ar: 'اطلب الرعاية الطبية' }, detail: { en: 'Have a doctor assess the wound.', ar: 'افحص الجرح لدى الطبيب.' } }
    ],
    whatNotToDo: { en: ['Do NOT peek under the dressing early.', 'Do NOT apply a tourniquet unless bleeding is life-threatening and uncontrollable.'], ar: ['لا ترفع الضمادة مبكراً.', 'لا تضع عاصبة إلا في النزيف المهدد للحياة الذي لا يتوقف.'] },
    whenToCall: { en: ['Bleeding does not slow after 10 minutes', 'Victim feels dizzy or faint'], ar: ['لم يبطئ النزيف بعد 10 دقائق', 'شعور بدوخة أو إغماء'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-puncture',
    categoryId: 'B',
    title: { en: 'Puncture Wounds', ar: 'الجروح الوخزية' },
    summary: { en: 'Deep, narrow wounds caused by nails, needles, glass, or sharp tools; high risk of deep infection and tetanus.', ar: 'جروح عميقة وضيقة بسبب مسامير أو إبر أو زجاج؛ تحمل خطورة عالية للعدوى والتيتانوس.' },
    severity: 'urgent',
    keywords: ['puncture wound', 'stepped on nail', 'needle', 'جرح وخزي', 'مسمار'],
    warningSigns: { en: ['Small surface opening with deep penetration', 'Pain on pressure', 'Possible retained fragment'], ar: ['فتحة سطحية صغيرة مع اختراق عميق', 'ألم عند الضغط', 'احتمال بقاء جزء من الجسم بالداخل'] },
    doThisNow: { en: 'If no object is embedded, rinse gently with clean water, allow minor bleeding to flush debris, and cover cleanly.', ar: 'إذا لم يكن هناك جسم مغروس، اشطف برفق بماء نظيف وغطِّ الجرح بشاش معقم.' },
    steps: [
      { action: { en: 'Check if object remains inside', ar: 'تحقق من وجود جسم مغروس' }, detail: { en: 'If an object is still embedded, DO NOT pull it out.', ar: 'إذا كان الجسم لا يزال مغروساً، لا تسحبه.' } },
      { action: { en: 'Clean surface gently', ar: 'نظف السطح برفق' }, detail: { en: 'Rinse with clean running water.', ar: 'اشطف بماء جارٍ نظيف.' } },
      { action: { en: 'Seek medical & tetanus check', ar: 'راجع الطبيب لفحص التيتانوس' }, detail: { en: 'Puncture wounds need tetanus status verification.', ar: 'تتطلب الجروح الوخزية التأكد من تطعيم التيتانوس.' } }
    ],
    whatNotToDo: { en: ['Do NOT pull out deeply embedded nails or glass.', 'Do NOT seal a dirty puncture wound with glue.'], ar: ['لا تسحب المسامير أو الزجاج المغروس بعمق.', 'لا تغلق جرحاً وخزياً متسخاً بالغراء.'] },
    whenToCall: { en: ['Wound is on chest, abdomen, neck, or eye', 'Object is still embedded', 'Heavy bleeding or numbness'], ar: ['الجرح في الصدر أو البطن أو الرقبة أو العين', 'بقاء الجسم مغروساً', 'نزيف شديد أو تنميل'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-open-wounds',
    categoryId: 'B',
    title: { en: 'Open Wounds', ar: 'الجروح المفتوحة' },
    summary: { en: 'Any break in the skin exposing underlying tissue to bleeding and contamination.', ar: 'أي انقطاع في الجلد يكشف الأنسجة الداخلية ويعرضها للنزيف والتلوث.' },
    severity: 'urgent',
    keywords: ['open wound', 'skin tear', 'جرح مفتوح'],
    warningSigns: { en: ['Visible tissue beneath skin', 'Bleeding and pain', 'Dirt or debris'], ar: ['ظهور الأنسجة تحت الجلد', 'نزيف وألم', 'أوساخ أو شوائب'] },
    doThisNow: { en: 'Control bleeding with direct pressure using a clean sterile pad.', ar: 'أوقف النزيف بالضغط المباشر بشاش معقم نظيف.' },
    steps: [
      { action: { en: 'Control bleeding first', ar: 'أوقف النزيف أولاً' }, detail: { en: 'Apply firm direct pressure.', ar: 'اضغط مباشرة بثبات.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Rinse gently if bleeding is minor', ar: 'اشطف برفق إذا كان النزيف خفيفاً' }, detail: { en: 'Use clean water to wash away surface dirt.', ar: 'استخدم ماءً نظيفاً لإزالة الأوساخ السطحية.' } },
      { action: { en: 'Cover with sterile dressing', ar: 'غطِّ بضمادة معقمة' }, detail: { en: 'Keep covered until medical evaluation.', ar: 'أبقِه مغطى حتى التقييم الطبي.' } }
    ],
    whatNotToDo: { en: ['Do NOT pour harsh alcohol or hydrogen peroxide into deep open wounds.'], ar: ['لا تصب الكحول أو ماء الأكسجين داخل الجروح العميقة المفتوحة.'] },
    whenToCall: { en: ['Wound is large, deep, or bleeding heavily', 'Signs of shock'], ar: ['الجرح كبير أو عميق أو ينزف بشدة', 'علامات صدمة'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-abrasions',
    categoryId: 'B',
    title: { en: 'Abrasions & Grazes', ar: 'السحجات والخدوش' },
    summary: { en: 'Superficial scraping of the top skin layer from falls on rough surfaces.', ar: 'كشط سطحي للطبقة العليا من الجلد بسبب السقوط على أسطح خشنة.' },
    severity: 'moderate',
    keywords: ['abrasion', 'graze', 'scrape', 'road rash', 'سحجة', 'خدش', 'كشط'],
    warningSigns: { en: ['Raw, stinging red area', 'Gravel or dirt embedded superficially', 'Light oozing'], ar: ['منطقة حمراء مؤلمة', 'أتربة أو حصى سطحي', 'نزيف خفيف'] },
    doThisNow: { en: 'Rinse thoroughly under clean running water to remove all dirt and grit.', ar: 'اغسل المنطقة جيداً تحت ماء جارٍ نظيف لإزالة كل الأتربة والشوائب.' },
    steps: [
      { action: { en: 'Wash hands', ar: 'اغسل يديك' }, detail: { en: 'Use soap and water before touching the scrape.', ar: 'بالماء والصابون قبل لمس السحجة.' } },
      { action: { en: 'Flush with running water', ar: 'اشطف بماء جارٍ' }, detail: { en: 'Rinse for several minutes; gently remove loose grit with clean gauze.', ar: 'اشطف لعدة دقائق وأزل الحصى السطحي برفق.' } },
      { action: { en: 'Apply non-stick dressing', ar: 'ضع ضمادة غير لاصقة' }, detail: { en: 'Keep clean and moist with a sterile non-adherent pad.', ar: 'حافظ على نظافتها بضمادة غير لاصقة.' } }
    ],
    whatNotToDo: { en: ['Do NOT scrub aggressively or leave dirt trapped under skin.'], ar: ['لا تفرك بقسوة ولا تترك الأوساخ عالقة تحت الجلد.'] },
    whenToCall: { en: ['Large area or dirt cannot be washed out', 'Redness/pus develops later'], ar: ['مساحة كبيرة أو تعذر إزالة الأوساخ', 'ظهور احمرار أو صديد لاحقاً'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-lacerations',
    categoryId: 'B',
    title: { en: 'Lacerations', ar: 'الجروح المتهتكة' },
    summary: { en: 'Torn, jagged skin wounds caused by blunt force or sharp broken edges.', ar: 'جروح متمزقة غير منتظمة الحواف ناتجة عن صدمة أو حواف حادة.' },
    severity: 'urgent',
    keywords: ['laceration', 'torn skin', 'jagged cut', 'جرح متهتك', 'تمزق جلدي'],
    warningSigns: { en: ['Irregular, torn wound edges', 'Moderate to heavy bleeding', 'Bruising around the wound'], ar: ['حواف متمزقة غير منتظمة', 'نزيف متوسط إلى غزير', 'كدمات حول الجرح'] },
    doThisNow: { en: 'Apply firm direct pressure with a sterile dressing to stop bleeding, then seek medical closure.', ar: 'اضغط مباشرة بشاش معقم لإيقاف النزيف ثم توجه للرعاية الطبية.' },
    steps: [
      { action: { en: 'Apply direct pressure', ar: 'اضغط مباشرة' }, detail: { en: 'Hold firm pressure for 10 minutes.', ar: 'اضغط بثبات 10 دقائق.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Bandage firmly', ar: 'اربط بضمادة' }, detail: { en: 'Secure dressing without cutting off circulation.', ar: 'ثبّت الضمادة دون قطع الدم.' } },
      { action: { en: 'Seek medical repair', ar: 'توجه للطبيب' }, detail: { en: 'Jagged lacerations often need stitches or strips.', ar: 'غالباً ما تحتاج غرزاً طبية.' } }
    ],
    whatNotToDo: { en: ['Do NOT pull torn flaps back harshly.'], ar: ['لا تسحب الأنسجة المتمزقة بقوة.'] },
    whenToCall: { en: ['Heavy bleeding, facial laceration, or numbness'], ar: ['نزيف شديد، جرح بالوجه، أو تنميل'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-amputations',
    categoryId: 'B',
    title: { en: 'Amputations', ar: 'البتر' },
    summary: { en: 'Complete or partial severing of a finger, toe, hand, or limb — extreme emergency.', ar: 'انفصال كلي أو جزئي لإصبع أو يد أو طرف — حالة طارئة قصوى.' },
    severity: 'critical',
    keywords: ['amputation', 'severed finger', 'cut off finger', 'بتر', 'قطع إصبع'],
    warningSigns: { en: ['Severed body part', 'Severe bleeding and shock', 'Intense pain'], ar: ['انفصال جزء من الجسم', 'نزيف حاد وصدمة', 'ألم شديد'] },
    doThisNow: { en: 'Call Emergency Services, stop bleeding with firm pressure (or tourniquet if life-threatening), and preserve the severed part cool — NEVER directly on ice.', ar: 'اتصل بالإسعاف، أوقف النزيف بالضغط المباشر (أو العاصبة عند الخطر)، واحفظ الجزء المبتور بارداً دون ملامسة الثلج مباشرة.' },
    steps: [
      { action: { en: 'Control bleeding immediately', ar: 'أوقف النزيف فوراً' }, detail: { en: 'Apply hard direct pressure; use tourniquet if limb bleeding is uncontrollable.', ar: 'اضغط بقوة أو ضع عاصبة للنزيف المهدد للحياة.' }, illustration: 'bleeding-pressure' },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Rapid surgical reattachment may be possible.', ar: 'قد يمكن إعادة توصيل الجزء المبتور جراحياً.' } },
      { action: { en: 'Preserve the severed part properly', ar: 'احفظ الجزء المبتور بشكل صحيح' }, detail: { en: 'Wrap it in a clean damp cloth, seal in a watertight plastic bag, and place that bag on ice/cold water.', ar: 'لفه بقماش نظيف رطب، ضعه في كيس محكم الإغلاق، ثم ضع الكيس فوق ثلج أو ماء بارد.' } }
    ],
    whatNotToDo: { en: ['Do NOT put the severed part directly onto ice or freeze it.', 'Do NOT wash the severed tissue with soap or alcohol.'], ar: ['لا تضع الجزء المبتور مباشرة على الثلج.', 'لا تغسله بالصابون أو الكحول.'] },
    whenToCall: { en: ['Call Emergency Services immediately for every amputation.'], ar: ['اتصل بالإسعاف فوراً في كل حالات البتر.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-embedded-objects',
    categoryId: 'B',
    title: { en: 'Embedded Objects in Wounds', ar: 'الأجسام المغروسة في الجروح' },
    summary: { en: 'Knife, glass, metal, or wood lodged deep in tissue; the object may be plugging a damaged blood vessel.', ar: 'سكين أو زجاج أو معدن مغروس بعمق؛ قد يكون الجسم ساداً لوعاء دموي مقطوع.' },
    severity: 'critical',
    keywords: ['embedded object', 'impaled', 'knife in wound', 'glass stuck', 'جسم مغروس', 'سكين', 'زجاج مغروس'],
    warningSigns: { en: ['Object protruding from wound', 'Surrounding bleeding', 'Risk of catastrophic hemorrhage if pulled'], ar: ['جسم بارز من الجرح', 'نزيف محيط', 'خطر نزيف قاتل عند السحب'] },
    doThisNow: { en: 'NEVER remove a deeply embedded object. Apply pressure around the edges and stabilize the object in place.', ar: 'لا تنزع الجسم المغروس أبداً. اضغط حول الحواف وثبّت الجسم في مكانه.' },
    steps: [
      { action: { en: 'Leave the object in place', ar: 'اترك الجسم في مكانه' }, detail: { en: 'Removing it can trigger massive internal or external bleeding.', ar: 'سحبه قد يسبب نزيفاً هائلاً.' } },
      { action: { en: 'Press around the object', ar: 'اضغط حول الجسم' }, detail: { en: 'Apply pressure on both sides of the object without pressing on it.', ar: 'اضغط على جانبي الجسم دون الضغط عليه نفسه.' } },
      { action: { en: 'Pad and stabilize', ar: 'ثبّت بالضمادات' }, detail: { en: 'Build rolled gauze or clean cloths around the object and bandage over the padding.', ar: 'ضع لفائف شاش حول الجسم لتثبيته دون حركة.' } }
    ],
    whatNotToDo: { en: ['NEVER pull out, twist, or cut a deeply embedded object.'], ar: ['إياك أن تسحب أو تحرك أو تقطع جسماً مغروساً بعمق.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any embedded object.'], ar: ['اتصل بالإسعاف فوراً لأي جسم مغروس.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-nosebleeds',
    categoryId: 'B',
    title: { en: 'Nosebleeds', ar: 'نزيف الأنف (الرعاف)' },
    summary: { en: 'Bleeding from nasal blood vessels; usually controlled with proper forward posture and pinching.', ar: 'نزيف من أوعية الأنف الدموية؛ يُسيطر عليه بالانحناء للأمام والضغط الصحيح.' },
    severity: 'moderate',
    keywords: ['nosebleed', 'epistaxis', 'bloody nose', 'رعاف', 'نزيف أنف'],
    warningSigns: { en: ['Blood dripping from one or both nostrils', 'Dizziness if prolonged'], ar: ['دم يتساقط من فتحة أنف أو كلتيهما', 'دوخة إذا طال النزيف'] },
    doThisNow: { en: 'Sit upright, lean SLIGHTLY FORWARD, and pinch the soft lower part of the nose firmly for 10–15 minutes.', ar: 'اجلس منتصباً، أمل الرأس للأمام قليلاً، واضغط على الجزء اللين أسفل الأنف لمدة 10–15 دقيقة.' },
    steps: [
      { action: { en: 'Lean forward, NOT back', ar: 'أمل الرأس للأمام لا للخلف' }, detail: { en: 'Leaning forward prevents swallowing blood and choking.', ar: 'الانحناء للأمام يمنع بلع الدم والاختناق.' } },
      { action: { en: 'Pinch soft part of nose', ar: 'اضغط على الجزء اللين من الأنف' }, detail: { en: 'Breathe through your mouth and hold continuously for 10–15 minutes.', ar: 'تنفس من الفم واستمر بالضغط 10–15 دقيقة دون إفلات.' } },
      { action: { en: 'Apply cold compress to bridge', ar: 'ضع كمادة باردة على أعلى الأنف' }, detail: { en: 'Helps constrict blood vessels.', ar: 'تساعد في تضييق الأوعية الدموية.' } }
    ],
    whatNotToDo: { en: ['Do NOT tilt head backward.', 'Do NOT pack the nose with tissues or cotton.', 'Do NOT blow your nose for several hours after it stops.'], ar: ['لا ترجع الرأس للخلف.', 'لا تحشُ الأنف بالمناديل أو القطن.', 'لا تتمخط لعدة ساعات بعد توقف النزيف.'] },
    whenToCall: { en: ['Bleeding lasts longer than 20 minutes', 'Followed a head injury', 'Person takes blood thinners or feels faint'], ar: ['استمر النزيف أكثر من 20 دقيقة', 'حدث بعد إصابة رأس', 'المصاب يتناول مسيلات دم أو يشعر بدوخة'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-mouth-lip',
    categoryId: 'B',
    title: { en: 'Mouth & Lip Injuries', ar: 'إصابات الفم والشفاه' },
    summary: { en: 'Cuts to lips, gums, or tongue that bleed briskly due to rich blood supply.', ar: 'جروح الشفاه واللثة واللسان التي تنزف بغزارة لغزارة التروية الدموية.' },
    severity: 'moderate',
    keywords: ['lip cut', 'mouth bleeding', 'tongue cut', 'جرح شفة', 'نزيف فم'],
    warningSigns: { en: ['Brisk bleeding mixed with saliva', 'Swelling of lip or tongue', 'Loose or broken teeth'], ar: ['نزيف ممزوج باللعاب', 'تورم الشفة أو اللسان', 'أسنان مكسورة أو متخلخلة'] },
    doThisNow: { en: 'Sit upright leaning forward and press a clean damp gauze directly onto the bleeding lip or gum for 10 minutes.', ar: 'اجلس مائلاً للأمام واضغط بشاش نظيف رطب مباشرة على الشفة أو اللثة لمدة 10 دقائق.' },
    steps: [
      { action: { en: 'Lean forward & press', ar: 'أمل للأمام واضغط' }, detail: { en: 'Keep blood from draining down the throat.', ar: 'امنع نزول الدم إلى الحلق.' } },
      { action: { en: 'Apply wrapped cold pack', ar: 'ضع كمادة باردة ملفوفة' }, detail: { en: 'Reduces lip swelling.', ar: 'لتخفيف تورم الشفة.' } },
      { action: { en: 'Check airway & teeth', ar: 'افحص مجرى الهواء والأسنان' }, detail: { en: 'Ensure no tooth fragments are blocking breathing.', ar: 'تأكد من عدم وجود شظايا أسنان.' } }
    ],
    whatNotToDo: { en: ['Do NOT tilt head back.', 'Do NOT give hot drinks.'], ar: ['لا ترجع الرأس للخلف.', 'لا تعطِ مشروبات ساخنة.'] },
    whenToCall: { en: ['Bleeding continues after 15 minutes', 'Deep cut through the lip border', 'Tongue swelling threatens breathing'], ar: ['استمر النزيف بعد 15 دقيقة', 'جرح عميق في حافة الشفة', 'تورم اللسان يهدد التنفس'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-scalp',
    categoryId: 'B',
    title: { en: 'Scalp Wounds', ar: 'جروح فروة الرأس' },
    summary: { en: 'Head/scalp cuts bleed heavily even when minor, and always require checking for underlying skull/brain injury.', ar: 'جروح فروة الرأس تنزف بغزارة حتى لو كانت بسيطة، وتتطلب دائماً فحصاً لاحتمال إصابة الجمجمة أو الدماغ.' },
    severity: 'urgent',
    keywords: ['scalp wound', 'head cut', 'head bleeding', 'جرح فروة الرأس', 'نزيف الرأس'],
    warningSigns: { en: ['Heavy bleeding on hair/face', 'Drowsiness, confusion, vomiting, or unequal pupils'], ar: ['نزيف غزير على الشعر والوجه', 'نعاس أو ارتباك أو قيء أو اختلاف حدقتي العين'] },
    doThisNow: { en: 'Apply gentle, broad direct pressure with a sterile pad — do NOT press hard if a skull fracture is suspected.', ar: 'اضغط برفق وبشكل عريض بشاش معقم — لا تضغط بقوة إذا اشتبهت بكسر في الجمجمة.' },
    steps: [
      { action: { en: 'Apply gentle direct pressure', ar: 'اضغط برفق' }, detail: { en: 'Use a large sterile pad over the wound.', ar: 'استخدم ضمادة معقمة كبيرة.' } },
      { action: { en: 'Check consciousness & neck', ar: 'افحص الوعي والرقبة' }, detail: { en: 'Keep head and neck still if caused by a fall or impact.', ar: 'ثبّت الرأس والرقبة إذا حدثت بسبب سقوط أو حادث.' } },
      { action: { en: 'Seek medical evaluation', ar: 'اطلب تقييماً طبياً' }, detail: { en: 'Scalp wounds often need staples/stitches and concussion screening.', ar: 'غالباً ما تحتاج غرزاً وفحص ارتجاج.' } }
    ],
    whatNotToDo: { en: ['Do NOT press hard over a soft/depressed area of the skull.', 'Do NOT leave the person alone for the first 24 hours.'], ar: ['لا تضغط بقوة على منطقة منخفضة أو طرية بالجمجمة.', 'لا تترك المصاب وحده خلال أول 24 ساعة.'] },
    whenToCall: { en: ['Any loss of consciousness, vomiting, confusion, unequal pupils, or bleeding from ears/nose.'], ar: ['أي فقدان وعي أو قيء أو ارتباك أو نزيف من الأذن أو الأنف.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-animal-bites',
    categoryId: 'B',
    title: { en: 'Animal Bites', ar: 'عضات الحيوانات' },
    summary: { en: 'Bite wounds carry severe risk of bacterial infection, tetanus, and rabies.', ar: 'تحمل عضات الحيوانات خطراً كبيراً للعدوى البكتيرية والتيتانوس وداء الكلب (السعار).' },
    severity: 'urgent',
    keywords: ['animal bite', 'bite wound', 'عضة حيوان'],
    warningSigns: { en: ['Puncture or torn skin from teeth', 'Bleeding and bruising', 'Unknown animal vaccination status'], ar: ['ثقوب أو تمزق جلدي من الأسنان', 'نزيف وكدمات', 'عدم معرفة تطعيم الحيوان'] },
    doThisNow: { en: 'Wash the wound immediately with soap and running water for at least 15 minutes, then seek urgent medical care for rabies/tetanus assessment.', ar: 'اغسل الجرح فوراً بالماء والصابون الجاري لمدة 15 دقيقة على الأقل، ثم توجه للطوارئ لتقييم السعار والتيتانوس.' },
    steps: [
      { action: { en: 'Wash thoroughly for 15 min', ar: 'اغسل جيداً 15 دقيقة' }, detail: { en: 'Flush with soap and running water to reduce rabies and bacterial load.', ar: 'الغسل بالماء والصابون يقلل خطر السعار والعدوى.' } },
      { action: { en: 'Control bleeding & cover', ar: 'أوقف النزيف وغطِّ الجرح' }, detail: { en: 'Apply clean dressing.', ar: 'ضع ضمادة نظيفة.' } },
      { action: { en: 'Get urgent medical care', ar: 'اطلب رعاية طبية عاجلة' }, detail: { en: 'Antibiotics, tetanus, and rabies post-exposure prophylaxis may be required.', ar: 'قد يلزم مضاد حيوي ومصل السعار والتيتانوس.' } }
    ],
    whatNotToDo: { en: ['Do NOT try to capture a wild or aggressive animal.', 'Do NOT seal deep bite wounds tightly with tape.'], ar: ['لا تحاول الإمساك بحيوان هائج.', 'لا تغلق جرح العضة العميق بشريط لاصق.'] },
    whenToCall: { en: ['Severe bleeding, face/hand/neck bite, or unknown stray animal.'], ar: ['نزيف شديد، عضة بالوجه أو اليد أو الرقبة، أو حيوان ضال.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-human-bites',
    categoryId: 'B',
    title: { en: 'Human Bites', ar: 'عضات الإنسان' },
    summary: { en: 'Human bites carry a very high risk of severe polymicrobial infection and bloodborne viruses.', ar: 'تحمل عضات الإنسان خطراً عالياً جداً للعدوى البكتيرية الشديدة.' },
    severity: 'urgent',
    keywords: ['human bite', 'fight bite', 'عضة إنسان'],
    warningSigns: { en: ['Broken skin from teeth (including clenched-fist knuckle injuries)', 'Rapid swelling and warmth'], ar: ['جرح جلدي من الأسنان', 'تورم وسخونة سريعة'] },
    doThisNow: { en: 'Wash thoroughly with soap and running water for 10–15 minutes, cover cleanly, and see a doctor promptly for preventive antibiotics.', ar: 'اغسل جيداً بالماء والصابون لمدة 10–15 دقيقة وغطِّه، وراجع الطبيب فوراً للمضادات الحيوية الوقائية.' },
    steps: [
      { action: { en: 'Wash with soap and water', ar: 'اغسل بالماء والصابون' }, detail: { en: 'Flush thoroughly under running water.', ar: 'اشطف جيداً تحت ماء جارٍ.' } },
      { action: { en: 'Control bleeding & cover', ar: 'أوقف النزيف وغطِّ' }, detail: { en: 'Use sterile gauze.', ar: 'استخدم شاشاً معقماً.' } },
      { action: { en: 'Seek same-day medical care', ar: 'راجع الطبيب في نفس اليوم' }, detail: { en: 'Human bites almost always require prescription antibiotics.', ar: 'تتطلب غالباً مضادات حيوية موصوفة.' } }
    ],
    whatNotToDo: { en: ['Do NOT ignore small knuckle cuts from a tooth impact.'], ar: ['لا تهمل الجروح الصغيرة على مفاصل الأصابع الناتجة عن الأسنان.'] },
    whenToCall: { en: ['Heavy bleeding, deep tissue tear, or signs of spreading redness/fever.'], ar: ['نزيف شديد أو تمزق عميق أو احمرار متزايد وحمى.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-infected-wounds',
    categoryId: 'B',
    title: { en: 'Infected Wounds', ar: 'الجروح الملتهبة (المصابة بالعدوى)' },
    summary: { en: 'Wounds showing bacterial infection requiring medical antibiotic treatment.', ar: 'جروح تظهر عليها علامات العدوى البكتيرية وتحتاج علاجاً طبياً.' },
    severity: 'urgent',
    keywords: ['infected wound', 'pus', 'redness spreading', 'جرح ملتهب', 'صديد'],
    warningSigns: { en: ['Spreading redness and warmth', 'Pus or cloudy foul-smelling drainage', 'Fever, chills, or red streaks'], ar: ['احمرار وسخونة متزايدة', 'صديد أو إفرازات كريهة الرائحة', 'حمى أو قشعريرة أو خطوط حمراء'] },
    doThisNow: { en: 'Keep the wound clean and covered, do NOT squeeze pus out, and seek medical care promptly.', ar: 'حافظ على نظافة الجرح وتغطيته، لا تعصر الصديد، وراجع الطبيب سريعاً.' },
    steps: [
      { action: { en: 'Wash gently with clean water', ar: 'اغسل برفق بماء نظيف' }, detail: { en: 'Pat dry with sterile gauze.', ar: 'جفف برفق بشاش معقم.' } },
      { action: { en: 'Cover with fresh sterile dressing', ar: 'غطِّ بضمادة معقمة جديدة' }, detail: { en: 'Wash your hands thoroughly afterward.', ar: 'اغسل يديك جيداً بعد ذلك.' } },
      { action: { en: 'See a doctor promptly', ar: 'راجع الطبيب فوراً' }, detail: { en: 'Oral or IV antibiotics may be needed.', ar: 'قد يلزم مضاد حيوي.' } }
    ],
    whatNotToDo: { en: ['Do NOT squeeze, pop, or cut open an infected wound.', 'Do NOT reuse old dressings.'], ar: ['لا تعصر الجرح الملتهب ولا تفتحه بأداة.', 'لا تعد استخدام الضمادات القديمة.'] },
    whenToCall: { en: ['Fever >38°C, rapid spreading redness, red streaks, or severe pain.'], ar: ['حمى أو احمرار سريع الانتشار أو خطوط حمراء أو ألم شديد.'] },
    aftercare: BLEEDING_AFTERCARE
  }),
  makeGuide({
    id: 'bleeding-foreign-objects',
    categoryId: 'B',
    title: { en: 'Foreign Objects in Wounds', ar: 'الأجسام الغريبة في الجروح' },
    summary: { en: 'Splinters, gravel, or glass fragments in wounds — distinguishing superficial debris from deep embedded objects.', ar: 'شظايا خشب أو حصى أو زجاج في الجروح — التمييز بين الشوائب السطحية والأجسام المغروسة بعمق.' },
    severity: 'urgent',
    keywords: ['splinter', 'glass in wound', 'foreign object wound', 'شظية', 'جسم غريب'],
    warningSigns: { en: ['Visible debris or splinter', 'Deeply lodged glass or metal'], ar: ['شوائب أو شظية ظاهرة', 'زجاج أو معدن مغروس بعمق'] },
    doThisNow: { en: 'Flush superficial dirt with clean running water. If the object is deep, large, or in a joint/eye/neck, DO NOT remove it — stabilize and seek ER care.', ar: 'اغسل الأوساخ السطحية بماء جارٍ نظيف. إذا كان الجسم عميقاً أو كبيراً أو بمفصل أو عين، لا تنزعه وتوجه للطوارئ.' },
    steps: [
      { action: { en: 'Assess depth safely', ar: 'قيّم العمق بأمان' }, detail: { en: 'Only superficial surface grit or tiny accessible splinters may be gently rinsed/removed with sterilized tweezers.', ar: 'الشوائب السطحية فقط تُغسل بالماء.' } },
      { action: { en: 'If deep: leave in place', ar: 'إذا كان عميقاً: اتركه مكانه' }, detail: { en: 'Apply pressure around it and pad to prevent movement.', ar: 'اضغط حوله وثبّته بالضمادات.' } },
      { action: { en: 'Cover cleanly & seek care', ar: 'غطِّ بنظافة واطلب الرعاية' }, detail: { en: 'Seek medical evaluation for deep objects or tetanus.', ar: 'راجع الطبيب للأجسام العميقة والتيتانوس.' } }
    ],
    whatNotToDo: { en: ['NEVER dig into a wound with needles or unsterile tweezers.', 'NEVER pull out deeply embedded objects.'], ar: ['لا تحفر في الجرح بإبر أو أدوات غير معقمة.', 'لا تسحب الأجسام المغروسة بعمق.'] },
    whenToCall: { en: ['Object is deep, near major vessels/nerves, or bleeding heavily.'], ar: ['الجسم عميق أو قريب من أوعية دموية أو ينزف بشدة.'] },
    aftercare: BLEEDING_AFTERCARE
  })
];
