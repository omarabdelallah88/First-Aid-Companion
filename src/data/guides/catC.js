import { makeGuide } from './guideHelpers';

const CHOKING_AFTERCARE = {
  monitor: {
    en: 'Monitor breathing, voice, and swallowing for several hours. Even after object expulsion, throat irritation or internal bruising can occur.',
    ar: 'راقب التنفس والصوت والبلع لعدة ساعات. حتى بعد خروج الجسم، قد يحدث تهيج أو كدمة بالحلق.'
  },
  complications: {
    en: 'Internal injury from abdominal thrusts, aspiration pneumonia, or delayed airway swelling.',
    ar: 'إصابة داخلية من ضغطات البطن، أو التهاب رئوي استنشاقي، أو تورم متأخر بمجرى الهواء.'
  },
  evaluation: {
    en: 'Anyone who received abdominal thrusts, chest thrusts, or became unconscious MUST be medically evaluated afterward.',
    ar: 'أي شخص تلقى ضغطات بطنية أو صدرية أو فقد وعيه يجب أن يخضع لفحص طبي بعد الحادث.'
  },
  tellResponders: {
    en: 'Victim age, suspected object/food, how long airway was blocked, and whether CPR or thrusts were given.',
    ar: 'عمر المصاب، نوع الطعام أو الجسم المشتبه به، مدة الانسداد، وهل تم إجراء الإنعاش أو الضغطات.'
  }
};

export const CAT_C_GUIDES = [
  makeGuide({
    id: 'choking-adult',
    categoryId: 'C',
    title: { en: 'Adult Choking', ar: 'اختناق البالغين' },
    summary: { en: 'Severe airway blockage in an adult (>8 years) who cannot cough, speak, or breathe.', ar: 'انسداد شديد لمجرى الهواء لدى بالغ لا يستطيع السعال أو الكلام أو التنفس.' },
    severity: 'critical',
    ageGroup: 'adult',
    keywords: ['adult choking', 'choking', 'heimlich', 'cant breathe food', 'اختناق بالغ', 'شرقة'],
    warningSigns: { en: ['Clutching throat (universal choking sign)', 'Silent cough or inability to speak/breathe', 'Bluish lips or face'], ar: ['الإمساك بالحلق', 'سعال صامت أو عجز عن الكلام والتنفس', 'ازرقاق الشفاه أو الوجه'] },
    doThisNow: { en: 'If they CANNOT cough or speak: give 5 firm back blows between the shoulder blades, followed by 5 abdominal thrusts (Heimlich). Alternate 5 & 5.', ar: 'إذا لم يستطع السعال أو الكلام: وجّه 5 ضربات قوية على الظهر بين لوحي الكتف، تليها 5 ضغطات بطنية (مناورة هيمليك). كرر 5 و 5.' },
    steps: [
      { action: { en: 'Ask "Are you choking?"', ar: 'اسأل: هل تختنق؟' }, detail: { en: 'If they can cough forcefully, encourage coughing and do NOT hit their back.', ar: 'إذا كان يسعل بقوة، شجعه على السعال ولا تضرب ظهره.' } },
      { action: { en: 'Give 5 firm back blows', ar: 'وجّه 5 ضربات قوية على الظهر' }, detail: { en: 'Lean the person forward; strike sharply between the shoulder blades with the heel of your hand.', ar: 'أمل المصاب للأمام واضرب بكعب يدك بين لوحي الكتف 5 مرات.' }, illustration: 'choking-back' },
      { action: { en: 'Give 5 abdominal thrusts', ar: 'نفّذ 5 ضغطات بطنية' }, detail: { en: 'Stand behind, place a fist above the navel (below ribs), pull inward and upward sharply. (Use chest thrusts if pregnant or obese).', ar: 'قف خلفه، ضع قبضتك فوق السرة واسحب للداخل وللأعلى بقوة (اضغط على الصدر للحامل).' } },
      { action: { en: 'If unconscious: start CPR', ar: 'إذا فقد الوعي: ابدأ الإنعاش' }, detail: { en: 'Lower gently to floor, call Emergency Services, and begin CPR.', ar: 'أنزله للأرض، اتصل بالإسعاف، وابدأ الإنعاش القلبي.' } }
    ],
    whatNotToDo: { en: ['Do NOT slap the back if the person is coughing effectively.', 'Do NOT perform blind finger sweeps in the mouth.', 'Do NOT use abdominal thrusts on pregnant women or infants (use chest thrusts for pregnant adults).'], ar: ['لا تضرب الظهر إذا كان المصاب يسعل بقوة.', 'لا تدخل أصابعك عشوائياً في الفم.', 'لا تستخدم الضغط البطني للحوامل أو الرضع.'] },
    whenToCall: { en: ['Call Emergency Services immediately if choking is severe or does not clear after the first cycle.'], ar: ['اتصل بالإسعاف فوراً إذا كان الاختناق شديداً أو لم يزل بعد الدورة الأولى.'] },
    aftercare: CHOKING_AFTERCARE
  }),
  makeGuide({
    id: 'choking-child',
    categoryId: 'C',
    title: { en: 'Child Choking (1–8 Years)', ar: 'اختناق الأطفال (1–8 سنوات)' },
    summary: { en: 'Airway obstruction in a child aged 1 to 8 years; uses child-adapted back blows and abdominal thrusts.', ar: 'انسداد مجرى الهواء لدى طفل من سنة إلى 8 سنوات باستخدام ضربات الظهر والضغطات المناسبة لعمره.' },
    severity: 'critical',
    ageGroup: 'child',
    keywords: ['child choking', 'kid choking', 'toddler choking', 'اختناق طفل', 'طفل يختنق'],
    warningSigns: { en: ['Silent or weak cough', 'Wide-eyed panic, unable to cry or speak', 'Bluish skin'], ar: ['سعال صامت أو ضعيف', 'فزع وعجز عن البكاء أو الكلام', 'ازرقاق الجلد'] },
    doThisNow: { en: 'If unable to cough or breathe: kneel behind the child and alternate 5 firm back blows with 5 gentle-but-firm abdominal thrusts.', ar: 'إذا عجز عن السعال أو التنفس: اركع خلف الطفل وبدّل بين 5 ضربات على الظهر و5 ضغطات بطنية مناسبة لحجمه.' },
    steps: [
      { action: { en: 'Check if child can cough', ar: 'تحقق من قدرة الطفل على السعال' }, detail: { en: 'If coughing strongly, stay beside them and encourage coughing.', ar: 'إذا كان يسعل بقوة، شجعه على السعال.' } },
      { action: { en: '5 back blows', ar: '5 ضربات على الظهر' }, detail: { en: 'Support chest, lean child forward over your arm/knee, give 5 back blows between shoulder blades.', ar: 'أمل الطفل للأمام واضرب 5 مرات بين لوحي الكتف.' }, illustration: 'choking-back' },
      { action: { en: '5 abdominal thrusts (child force)', ar: '5 ضغطات بطنية (بقوة تناسب الطفل)' }, detail: { en: 'Kneel behind, place fist above navel, pull inward and upward 5 times.', ar: 'اركع خلفه واضغط فوق السرة للداخل وللأعلى 5 مرات.' } },
      { action: { en: 'If unconscious: call EMS & Child CPR', ar: 'إذا فقد الوعي: اتصل بالإسعاف وابدأ إنعاش الطفل' }, detail: { en: 'Start Child CPR immediately.', ar: 'ابدأ الإنعاش القلبي للأطفال فوراً.' } }
    ],
    whatNotToDo: { en: ['Do NOT use adult-level force on a young child.', 'Do NOT stick fingers blindly down the throat.'], ar: ['لا تستخدم قوة مفرطة تناسب البالغين.', 'لا تدخل أصابعك عشوائياً في الحلق.'] },
    whenToCall: { en: ['Call Emergency Services immediately if severe choking persists or child becomes limp.'], ar: ['اتصل بالإسعاف فوراً إذا استمر الاختناق أو ارتخى الطفل.'] },
    aftercare: CHOKING_AFTERCARE
  }),
  makeGuide({
    id: 'choking-infant',
    categoryId: 'C',
    title: { en: 'Infant Choking (<1 Year)', ar: 'اختناق الرضع (أقل من سنة)' },
    summary: { en: 'Special life-saving procedure for babies under 1 year — NEVER use abdominal thrusts.', ar: 'إجراء منقذ للحياة مخصص للرضع أقل من سنة — يُمنع تماماً الضغط على البطن.' },
    severity: 'critical',
    ageGroup: 'infant',
    keywords: ['infant choking', 'baby choking', 'milk choking', 'اختناق رضيع', 'رضيع يختنق'],
    warningSigns: { en: ['Unable to cry or make sound', 'Weak or silent cough', 'Turning blue or limp'], ar: ['عجز عن البكاء أو إصدار صوت', 'سعال ضعيف أو صامت', 'ازرقاق أو ارتخاء'] },
    doThisNow: { en: 'Give 5 back slaps face-down along your forearm, then 5 two-finger chest thrusts face-up. NEVER squeeze the baby’s abdomen.', ar: 'وجّه 5 ضربات على الظهر والرضيع على بطنه على ساعدك، ثم 5 ضغطات صدرية بإصبعين وهو على ظهره. لا تضغط على بطن الرضيع أبداً.' },
    steps: [
      { action: { en: '5 Back Slaps (head lower than chest)', ar: '5 ضربات على الظهر (الرأس أخفض من الصدر)' }, detail: { en: 'Lay infant face-down along your forearm, supporting jaw/head (not throat). Give 5 firm back slaps.', ar: 'ضع الرضيع على بطنه على ساعدك مع سند الفك، واضرب 5 ضربات بين الكتفين.' }, illustration: 'choking-infant' },
      { action: { en: '5 Chest Thrusts (two fingers)', ar: '5 ضغطات صدرية بإصبعين' }, detail: { en: 'Turn infant face-up supporting head; place 2 fingers on center of chest just below nipple line and push down 5 times.', ar: 'اقلبه على ظهره واضغط بإصبعين في منتصف الصدر أسفل خط الحلمتين 5 مرات.' } },
      { action: { en: 'Alternate 5 & 5; if unconscious, Infant CPR', ar: 'كرر 5 و 5؛ وإذا فقد الوعي ابدأ إنعاش الرضع' }, detail: { en: 'Call Emergency Services and start Infant CPR if unresponsive.', ar: 'اتصل بالإسعاف وابدأ إنعاش الرضع إذا فقد الوعي.' } }
    ],
    whatNotToDo: { en: ['NEVER perform abdominal thrusts (Heimlich) on an infant — it can rupture internal organs.', 'NEVER hold a baby upside down by the feet.', 'NEVER sweep blindly in the mouth.'], ar: ['يُمنع تماماً عمل الضغط البطني (هيمليك) للرضيع لأن ذلك يمزق الأعضاء الداخلية.', 'لا تمسك الرضيع من قدميه مقلوباً.', 'لا تفتش في فمه بأصابعك عشوائياً.'] },
    whenToCall: { en: ['Call Emergency Services immediately if the airway does not clear on the first cycle.'], ar: ['اتصل بالإسعاف فوراً إذا لم ينفتح مجرى الهواء في الدورة الأولى.'] },
    aftercare: CHOKING_AFTERCARE
  }),
  makeGuide({
    id: 'choking-partial',
    categoryId: 'C',
    title: { en: 'Partial Airway Obstruction', ar: 'الانسداد الجزئي لمجرى الهواء' },
    summary: { en: 'Some air still passes; the person can cough forcefully, speak, or wheeze.', ar: 'يمر بعض الهواء؛ يستطيع المصاب السعال بقوة أو الكلام أو يصدر أزيزاً.' },
    severity: 'urgent',
    keywords: ['partial choking', 'coughing food', 'wheezing', 'انسداد جزئي'],
    warningSigns: { en: ['Forceful coughing', 'Able to speak or cry', 'Wheezing between coughs'], ar: ['سعال قوي', 'قدرة على الكلام أو البكاء', 'أزيز بين السعال'] },
    doThisNow: { en: 'Encourage the person to keep coughing forcefully. Stay with them and do NOT hit their back while coughing is effective.', ar: 'شجع المصاب على الاستمرار في السعال بقوة. ابقَ بجانبه ولا تضرب ظهره طالما سعاله قوي.' },
    steps: [
      { action: { en: 'Encourage coughing', ar: 'شجع على السعال' }, detail: { en: 'A natural cough is the most effective way to clear a partial blockage.', ar: 'السعال الطبيعي هو الطريقة الأقوى لإخراج الجسم.' } },
      { action: { en: 'Watch for worsening', ar: 'راقب أي تدهور' }, detail: { en: 'If cough becomes silent or breathing stops, switch immediately to back blows and thrusts.', ar: 'إذا ضعف السعال أو توقف التنفس، ابدأ ضربات الظهر والضغطات فوراً.' } }
    ],
    whatNotToDo: { en: ['Do NOT slap the back during an effective cough (can lodge object deeper).', 'Do NOT offer water or bread to "push it down".'], ar: ['لا تضرب الظهر أثناء السعال القوي.', 'لا تعطِ ماءً أو خبزاً لدفع الطعام.'] },
    whenToCall: { en: ['Coughing persists, breathing worsens, or person turns pale/blue.'], ar: ['استمر السعال أو ساء التنفس أو شحب اللون.'] },
    aftercare: CHOKING_AFTERCARE
  }),
  makeGuide({
    id: 'choking-complete',
    categoryId: 'C',
    title: { en: 'Complete Airway Obstruction', ar: 'الانسداد الكامل لمجرى الهواء' },
    summary: { en: 'Total blockage — zero air movement, silent cough, rapid unconsciousness within minutes without intervention.', ar: 'انسداد تام — لا يدخل هواء، سعال صامت، وفقدان وعي سريع خلال دقائق دون تدخل.' },
    severity: 'critical',
    keywords: ['complete choking', 'silent cough', 'cant breathe', 'انسداد كامل'],
    warningSigns: { en: ['No sound when trying to cough or speak', 'No chest rise', 'Rapid cyanosis (blue lips) and panic'], ar: ['لا صوت عند محاولة السعال أو الكلام', 'عدم ارتفاع الصدر', 'ازرقاق سريع'] },
    doThisNow: { en: 'Act IMMEDIATELY: Call Emergency Services and start age-appropriate 5 back blows + 5 thrusts (chest thrusts for infants/pregnant, abdominal thrusts for children/adults).', ar: 'تصرّف فوراً: اتصل بالإسعاف وابدأ 5 ضربات ظهر + 5 ضغطات مناسبة للعمر.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Have someone call on speakerphone.', ar: 'اجعل شخصاً يتصل عبر مكبر الصوت.' } },
      { action: { en: 'Deliver 5 back blows + 5 thrusts', ar: 'نفّذ 5 ضربات ظهر + 5 ضغطات' }, detail: { en: 'Repeat until object is expelled or person collapses.', ar: 'كرر حتى خروج الجسم أو فقدان الوعي.' }, illustration: 'choking-back' },
      { action: { en: 'If unconscious: start CPR', ar: 'عند فقدان الوعي: ابدأ الإنعاش' }, detail: { en: 'Check mouth only if object is clearly visible before rescue breaths.', ar: 'افحص الفم فقط إذا كان الجسم مرئياً بوضوح.' } }
    ],
    whatNotToDo: { en: ['Do NOT delay thrusts to search for water.', 'Do NOT use abdominal thrusts on infants.'], ar: ['لا تؤخر الضغطات للبحث عن ماء.', 'لا تستخدم الضغط البطني للرضع.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: CHOKING_AFTERCARE
  }),
  makeGuide({
    id: 'choking-foreign-object',
    categoryId: 'C',
    title: { en: 'Foreign Objects in the Airway', ar: 'الأجسام الغريبة في مجرى الهواء' },
    summary: { en: 'Coins, small toys, batteries, or nuts inhaled or lodged in the throat/windpipe.', ar: 'عملات معدنية أو ألعاب صغيرة أو بطاريات أو مكسرات استُنشقت أو علقت بالحلق.' },
    severity: 'critical',
    keywords: ['toy in throat', 'coin swallowed', 'button battery', 'جسم غريب بالحلق', 'بطارية'],
    warningSigns: { en: ['Sudden coughing, gagging, stridor, or drooling', 'Unable to swallow saliva'], ar: ['سعال مفاجئ أو شرقة أو صفير أو سيلان لعاب', 'عدم القدرة على بلع اللعاب'] },
    doThisNow: { en: 'If breathing is blocked, start 5 back blows + 5 thrusts. If a button battery was swallowed, go to ER IMMEDIATELY even if breathing is normal.', ar: 'إذا انسد التنفس، ابدأ 5 ضربات ظهر + 5 ضغطات. إذا ابتلع بطارية زر، توجه للطوارئ فوراً حتى لو كان يتنفس.' },
    steps: [
      { action: { en: 'Assess breathing immediately', ar: 'قيّم التنفس فوراً' }, detail: { en: 'If silent/unable to breathe, treat as complete choking.', ar: 'إذا عجز عن التنفس، تعامل معه كاختناق كامل.' } },
      { action: { en: 'Button battery or magnet alert', ar: 'تنبيه البطارية الدائرية أو المغناطيس' }, detail: { en: 'Button batteries burn the esophagus within 2 hours — immediate ER.', ar: 'البطاريات الدائرية تحرق المريء خلال ساعتين — طوارئ فورية.' } }
    ],
    whatNotToDo: { en: ['Do NOT give food or induce vomiting if an object is stuck.'], ar: ['لا تعطِ طعاماً ولا تحفز القيء عند وجود جسم عالق.'] },
    whenToCall: { en: ['Any breathing difficulty, persistent drooling, or suspected battery/magnet ingestion.'], ar: ['أي صعوبة تنفس أو سيلان لعاب أو بلع بطارية أو مغناطيس.'] },
    aftercare: CHOKING_AFTERCARE
  }),
  makeGuide({
    id: 'choking-unconscious',
    categoryId: 'C',
    title: { en: 'Choking in Unconscious Individuals', ar: 'الاختناق لدى فاقد الوعي' },
    summary: { en: 'When a choking person collapses and becomes unresponsive.', ar: 'عندما يسقط الشخص المختنق ويفقد وعيه.' },
    severity: 'critical',
    keywords: ['unconscious choking', 'collapsed choking', 'اختناق وفقدان وعي'],
    warningSigns: { en: ['Collapsed during choking', 'Unresponsive and not breathing normally'], ar: ['سقوط أثناء الاختناق', 'عدم الاستجابة وعدم التنفس طبيعياً'] },
    doThisNow: { en: 'Lower them safely onto a firm flat surface, call Emergency Services, and start CPR immediately (30 compressions : 2 breaths).', ar: 'أنزل المصاب برفق على سطح صلب، اتصل بالإسعاف، وابدأ الإنعاش القلبي فوراً (30 ضغطة : نفسين).' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Put phone on speaker and request an AED.', ar: 'شغّل مكبر الصوت واطلب جهاز الصدمات.' } },
      { action: { en: 'Start chest compressions (30)', ar: 'ابدأ ضغطات الصدر (30 ضغطة)' }, detail: { en: 'Chest compressions help dislodge the object and circulate oxygen.', ar: 'ضغطات الصدر تساعد على طرد الجسم وتنشيط الدورة الدموية.' }, illustration: 'cpr' },
      { action: { en: 'Look in mouth before breaths', ar: 'انظر في الفم قبل النفخ' }, detail: { en: 'Only remove an object if you can clearly see it; then give 2 breaths and continue 30:2.', ar: 'أزل الجسم فقط إذا كان مرئياً بوضوح، ثم أعطِ نفسين وأكمل.' } }
    ],
    whatNotToDo: { en: ['Do NOT perform blind finger sweeps.', 'Do NOT delay chest compressions.'], ar: ['لا تفتش في الفم بأصابعك دون رؤية واضحة.', 'لا تؤخر ضغطات الصدر.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: CHOKING_AFTERCARE
  }),
  makeGuide({
    id: 'choking-food-aspiration',
    categoryId: 'C',
    title: { en: 'Food Aspiration', ar: 'استنشاق الطعام في مجرى التنفس' },
    summary: { en: 'Food or liquid entering the windpipe ("went down the wrong pipe") causing coughing spasms or silent aspiration.', ar: 'دخول طعام أو سائل إلى القصبة الهوائية مسبباً نوبات سعال أو استنشاقاً صامتاً.' },
    severity: 'urgent',
    keywords: ['food aspiration', 'wrong pipe', 'inhaled food', 'شرقة طعام', 'استنشاق طعام'],
    warningSigns: { en: ['Persistent coughing after eating', 'Wheezing or wet voice', 'Fever or chest pain hours later'], ar: ['سعال مستمر بعد الأكل', 'أزيز أو صوت مبلل', 'حمى أو ألم صدر بعد ساعات'] },
    doThisNow: { en: 'Keep the person upright and encourage forceful coughing. If breathing stops, treat as complete choking.', ar: 'أبقِ المصاب منتصباً وشجعه على السعال القوي. إذا توقف التنفس، تعامل معه كاختناق كامل.' },
    steps: [
      { action: { en: 'Sit upright & cough', ar: 'اجلس منتصباً واسعل' }, detail: { en: 'Stay calm and clear the airway by coughing.', ar: 'اهدأ وأخرج الطعام بالسعال.' } },
      { action: { en: 'Monitor breathing afterward', ar: 'راقب التنفس لاحقاً' }, detail: { en: 'Watch for lingering wheeze or fever over the next 24–48 hours.', ar: 'راقب أي أزيز أو حمى خلال 24–48 ساعة.' } }
    ],
    whatNotToDo: { en: ['Do NOT lay someone flat on their back while coughing up food.'], ar: ['لا تجعل المصاب يستلقي على ظهره أثناء السعال.'] },
    whenToCall: { en: ['Unable to breathe/speak, persistent wheezing, or fever/chest pain developing later.'], ar: ['عجز عن التنفس، أزيز مستمر، أو حمى وألم بالصدر لاحقاً.'] },
    aftercare: CHOKING_AFTERCARE
  })
];
