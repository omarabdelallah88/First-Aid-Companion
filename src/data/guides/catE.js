import { makeGuide } from './guideHelpers';

const NEURO_AFTERCARE = {
  monitor: {
    en: 'Monitor level of alertness, speech, pupil equality, balance, and headache severity.',
    ar: 'راقب مستوى الوعي، الكلام، تساوي حدقتي العين، التوازن، وشدة الصداع.'
  },
  complications: {
    en: 'Permanent brain injury in stroke, airway obstruction during seizures, or delayed intracranial bleeding after head trauma.',
    ar: 'تلف دماغي دائم في السكتة، انسداد مجرى الهواء أثناء التشنج، أو نزيف دماغي متأخر بعد إصابات الرأس.'
  },
  evaluation: {
    en: 'Urgent hospital neuroimaging (CT/MRI) is critical for suspected stroke, first-time seizures, and significant head injuries.',
    ar: 'التصوير الطبي العاجل في المستشفى ضروري للاشتباه بالسكتة أو التشنج الأول أو إصابات الرأس.'
  },
  tellResponders: {
    en: 'Exact time symptoms started ("last known well" time for stroke), duration of seizure, and any loss of consciousness.',
    ar: 'الوقت الدقيق لبدء الأعراض، مدة نوبة التشنج، وهل حدث فقدان وعي.'
  }
};

export const CAT_E_GUIDES = [
  makeGuide({
    id: 'neuro-stroke',
    categoryId: 'E',
    title: { en: 'Stroke (FAST Recognition)', ar: 'السكتة الدماغية (اختبار FAST)' },
    summary: { en: 'Blocked or burst blood vessel in the brain — clot-busting treatment is time-critical.', ar: 'انسداد أو انفجار وعاء دموي في الدماغ — العلاج الفوري ينقذ خلايا الدماغ.' },
    severity: 'critical',
    keywords: ['stroke', 'fast', 'face drooping', 'slurred speech', 'arm weakness', 'سكتة دماغية', 'جلطة دماغية'],
    warningSigns: { en: ['F - Face drooping on one side', 'A - Arm weakness or numbness on one side', 'S - Speech slurred or confused', 'T - Time to call Emergency Services immediately'], ar: ['تدلي أحد جانبي الوجه', 'ضعف أو تنميل في ذراع واحدة', 'تلعثم أو صعوبة في الكلام', 'الوقت حرج — اتصل بالإسعاف فوراً'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY and note the exact time symptoms started.', ar: 'اتصل بالإسعاف فوراً وسجّل الوقت الدقيق لبدء الأعراض.' },
    steps: [
      { action: { en: 'Check FAST signs', ar: 'افحص علامات FAST' }, detail: { en: 'Ask them to smile (Face), raise both arms (Arms), and repeat a simple sentence (Speech).', ar: 'اطلب منه الابتسام، ورفع الذراعين، وتكرار جملة بسيطة.' }, illustration: 'stroke-fast' },
      { action: { en: 'Call Emergency Services now', ar: 'اتصل بالإسعاف الآن' }, detail: { en: 'Report suspected stroke and exact onset time.', ar: 'أبلغ عن الاشتباه بسكتة دماغية ووقت بدئها.' } },
      { action: { en: 'Keep comfortable & monitor', ar: 'أرحه وراقبه' }, detail: { en: 'Lay with head/shoulders slightly elevated, or in recovery position if drowsy/vomiting.', ar: 'أرحه مع رفع الرأس والكتفين قليلاً، أو على جانبه إذا كان نعساناً.' } }
    ],
    whatNotToDo: { en: ['Do NOT give aspirin, food, or water (stroke may be hemorrhagic and swallowing may be impaired).', 'Do NOT wait to see if symptoms improve.'], ar: ['لا تعطِ أسبرين أو طعاماً أو ماءً (قد تكون السكتة نزفية والبلع قد يكون متأثراً).', 'لا تنتظر لترى إن كانت الأعراض ستتحسن.'] },
    whenToCall: { en: ['Call Emergency Services immediately for ANY FAST sign, even if it fades quickly (TIA).'], ar: ['اتصل بالإسعاف فوراً عند ظهور أي علامة من علامات السكتة حتى لو اختفت سريعاً.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-seizures',
    categoryId: 'E',
    title: { en: 'Seizures (Convulsions)', ar: 'التشنجات (نوبات الصرع)' },
    summary: { en: 'Sudden abnormal electrical brain activity causing shaking, stiffening, or staring spells.', ar: 'نشاط كهربائي مفاجئ غير طبيعي بالدماغ يسبب تشنجاً أو تيبساً أو فقدان وعي.' },
    severity: 'urgent',
    keywords: ['seizure', 'epilepsy', 'convulsion', 'fitting', 'تشنج', 'صرع'],
    warningSigns: { en: ['Rhythmic jerking of limbs', 'Loss of awareness, stiffening, or falling', 'Post-seizure drowsiness'], ar: ['حركات ارتجافية متكررة بالأطراف', 'فقدان وعي أو تيبس وسقوط', 'نعاس بعد النوبة'] },
    doThisNow: { en: 'Protect their head with something soft, clear nearby hard objects, time the seizure, and do NOT restrain them or put anything in their mouth.', ar: 'احمِ الرأس بوسادة ناعمة، أبعد الأجسام الصلبة، احسب مدة النوبة، ولا تقيد المصاب ولا تضع شيئاً في فمه أبداً.' },
    steps: [
      { action: { en: 'Protect head & clear space', ar: 'احمِ الرأس وأخلِ المكان' }, detail: { en: 'Cushion head with a jacket/pillow; move furniture away.', ar: 'ضع شيئاً ناعماً تحت الرأس وأبعد الأثاث.' } },
      { action: { en: 'Time the seizure', ar: 'احسب مدة التشنج' }, detail: { en: 'If it lasts longer than 5 minutes, call Emergency Services.', ar: 'إذا استمر أكثر من 5 دقائق اتصل بالإسعاف.' } },
      { action: { en: 'Roll onto side afterward', ar: 'اقلبه على جانبه بعد انتهاء النوبة' }, detail: { en: 'Place in Recovery Position once jerking stops and stay until fully alert.', ar: 'ضعه في وضع الإفاقة بعد توقف التشنج وابقَ معه.' }, illustration: 'recovery-position' }
    ],
    whatNotToDo: { en: ['NEVER put spoons, fingers, or objects in the person’s mouth.', 'NEVER hold the person down or restrain their movements.', 'NEVER give water until fully awake.'], ar: ['لا تضع ملعقة أو أصابع أو أي شيء في فم المصاب أبداً.', 'لا تقيد حركته بالقوة.', 'لا تعطِ ماءً قبل أن يفيق تماماً.'] },
    whenToCall: { en: ['Seizure lasts >5 minutes', 'First-time seizure', 'Repeat seizures without waking', 'Injury, pregnancy, or breathing trouble'], ar: ['استمر التشنج > 5 دقائق', 'أول نوبة تشنج في حياته', 'نوبات متكررة دون إفاقة', 'إصابة أو حمل أو صعوبة تنفس'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-first-seizure',
    categoryId: 'E',
    title: { en: 'First-Time Seizure', ar: 'نوبة التشنج الأولى' },
    summary: { en: 'A seizure occurring in someone with no prior history of epilepsy — always requires medical investigation.', ar: 'تشنج يحدث لشخص ليس لديه تاريخ مرضي للصرع — يتطلب دائماً فحصاً طبياً.' },
    severity: 'critical',
    keywords: ['first seizure', 'never had seizure', 'أول تشنج'],
    warningSigns: { en: ['Sudden convulsion with no known epilepsy', 'Confusion afterward'], ar: ['تشنج مفاجئ دون تاريخ صرع', 'ارتباك بعد النوبة'] },
    doThisNow: { en: 'Protect the head, clear hazards, time the episode, and call Emergency Services because it is a first-time seizure.', ar: 'احمِ الرأس، أبعد المخاطر، احسب المدة، واتصل بالإسعاف لأنها المرة الأولى.' },
    steps: [
      { action: { en: 'Keep safe & cushion head', ar: 'احمِ الرأس وأبعد المخاطر' }, detail: { en: 'Loosen tight neckwear.', ar: 'فك الملابس الضيقة حول الرقبة.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف' }, detail: { en: 'First-time seizures can signal stroke, infection, metabolic issues, or head injury.', ar: 'أول نوبة قد تشير لسبب طارئ يحتاج فحصاً عاجلاً.' } },
      { action: { en: 'Recovery position after', ar: 'وضع الإفاقة بعد النوبة' }, detail: { en: 'Turn onto side and monitor breathing.', ar: 'اقلبه على جانبه وراقب التنفس.' }, illustration: 'recovery-position' }
    ],
    whatNotToDo: { en: ['Do NOT put anything in the mouth.', 'Do NOT restrain movements.'], ar: ['لا تضع شيئاً في الفم.', 'لا تقيد الحركة.'] },
    whenToCall: { en: ['Always call Emergency Services for a first-time seizure.'], ar: ['اتصل بالإسعاف دائماً في حالة أول نوبة تشنج.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-prolonged-seizure',
    categoryId: 'E',
    title: { en: 'Prolonged Seizure (Status Epilepticus)', ar: 'التشنج المطول (أكثر من 5 دقائق)' },
    summary: { en: 'A seizure lasting 5+ minutes or back-to-back seizures without recovery — a life-threatening neurological emergency.', ar: 'تشنج يستمر 5 دقائق فأكثر أو نوبات متتالية دون إفاقة — حالة طوارئ حرجة.' },
    severity: 'critical',
    keywords: ['prolonged seizure', 'status epilepticus', 'seizure over 5 minutes', 'تشنج مطول'],
    warningSigns: { en: ['Convulsion lasting >5 minutes', 'No waking between repeated seizures', 'Blue lips or exhaustion'], ar: ['تشنج مستمر لأكثر من 5 دقائق', 'عدم الإفاقة بين النوبات', 'ازرقاق الشفاه'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY while protecting the head and airway.', ar: 'اتصل بالإسعاف فوراً مع حماية الرأس ومجرى الهواء.' },
    steps: [
      { action: { en: 'Call Emergency Services now', ar: 'اتصل بالإسعاف الآن' }, detail: { en: 'Emergency medication is needed to stop prolonged seizures.', ar: 'يلزم دواء إسعافي لإيقاف التشنج المطول.' } },
      { action: { en: 'Protect head & keep airway clear', ar: 'احمِ الرأس وحافظ على مجرى الهواء' }, detail: { en: 'Turn on side if possible to keep saliva draining.', ar: 'أمل المصاب على جانبه إن أمكن.' } }
    ],
    whatNotToDo: { en: ['Do NOT wait to see if a >5 minute seizure stops on its own.', 'Do NOT force anything into the mouth.'], ar: ['لا تنتظر توقف التشنج بعد مرور 5 دقائق.', 'لا تدخل شيئاً في الفم.'] },
    whenToCall: { en: ['Call Emergency Services immediately at the 5-minute mark (or sooner if injured).'], ar: ['اتصل بالإسعاف فوراً عند بلوغ 5 دقائق.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-seizure-children',
    categoryId: 'E',
    title: { en: 'Seizure in Children', ar: 'التشنجات لدى الأطفال' },
    summary: { en: 'Convulsions in children, including febrile seizures triggered by rapid fever spikes.', ar: 'نوبات التشنج عند الأطفال، بما فيها التشنجات الحرارية الناتجة عن ارتفاع الحرارة.' },
    severity: 'urgent',
    ageGroup: 'child',
    keywords: ['child seizure', 'pediatric seizure', 'kid shaking', 'تشنج طفل'],
    warningSigns: { en: ['Stiffening or jerking limbs', 'Eyes rolling back, unresponsiveness', 'High fever'], ar: ['تيبس أو ارتجاف الأطراف', 'انقلاب العينين وفقدان الوعي', 'حرارة مرتفعة'] },
    doThisNow: { en: 'Place the child on their side on a safe soft surface, time the seizure, and do NOT put anything in their mouth or put them in a cold bath.', ar: 'ضع الطفل على جانبه على سطح آمن ناعم، احسب المدة، ولا تضع شيئاً في فمه ولا تضعه في حمام ماء بارد.' },
    steps: [
      { action: { en: 'Lay on side & cushion head', ar: 'ضعه على جانبه واحمِ الرأس' }, detail: { en: 'Keep airway open and clear of saliva.', ar: 'حافظ على مجرى الهواء مفتوحاً.' }, illustration: 'recovery-position' },
      { action: { en: 'Time the seizure', ar: 'احسب مدة النوبة' }, detail: { en: 'If >5 minutes, call Emergency Services immediately.', ar: 'إذا تجاوزت 5 دقائق اتصل بالإسعاف فوراً.' } },
      { action: { en: 'Seek pediatric medical review', ar: 'راجع طبيب الأطفال' }, detail: { en: 'Especially if it is the child’s first seizure.', ar: 'خاصة إذا كانت المرة الأولى.' } }
    ],
    whatNotToDo: { en: ['Do NOT dunk a seizing child in cold water.', 'Do NOT restrain the child or put fingers in their mouth.'], ar: ['لا تغمر الطفل المتشنج في ماء بارد.', 'لا تقيده ولا تضع أصابعك في فمه.'] },
    whenToCall: { en: ['Seizure >5 minutes, difficulty breathing, first seizure, or child under 6 months.'], ar: ['تشنج > 5 دقائق، صعوبة تنفس، أول تشنج، أو عمر أقل من 6 أشهر.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-head-injuries',
    categoryId: 'E',
    title: { en: 'Head Injuries', ar: 'إصابات الرأس' },
    summary: { en: 'Blunt or penetrating trauma to the head with potential skull fracture or brain bleeding.', ar: 'صدمات الرأس مع احتمال كسر الجمجمة أو نزيف داخلي بالدماغ.' },
    severity: 'critical',
    keywords: ['head injury', 'hit head', 'skull', 'إصابة رأس', 'ضربة رأس'],
    warningSigns: { en: ['Any loss of consciousness', 'Repeated vomiting or severe worsening headache', 'Clear fluid or blood from ears/nose', 'Unequal pupils or drowsiness'], ar: ['أي فقدان للوعي', 'قيء متكرر أو صداع متفاقم', 'سائل شفاف أو دم من الأذن أو الأنف', 'اختلاف حدقتي العين أو نعاس'] },
    doThisNow: { en: 'Keep the person still and support head/neck in line. Call Emergency Services if there was any loss of consciousness or red-flag signs.', ar: 'أبقِ المصاب ساكناً وثبّت الرأس والرقبة. اتصل بالإسعاف عند أي فقدان للوعي أو علامات خطر.' },
    steps: [
      { action: { en: 'Immobilize head & neck', ar: 'ثبّت الرأس والرقبة' }, detail: { en: 'Do not move them if fall was from height or high-speed impact.', ar: 'لا تحركه إذا كان السقوط من ارتفاع أو حادث سير.' } },
      { action: { en: 'Apply wrapped cold pack to bump', ar: 'ضع كمادة باردة ملفوفة على التورم' }, detail: { en: 'If no open wound/skull depression, apply wrapped ice gently.', ar: 'إذا لم يكن هناك جرح مفتوح أو انخفاض بالجمجمة.' } },
      { action: { en: 'Monitor 24–48 hours', ar: 'راقب 24–48 ساعة' }, detail: { en: 'Watch for delayed confusion, vomiting, or sleepiness.', ar: 'راقب أي ارتباك أو قيء أو نعاس متأخر.' } }
    ],
    whatNotToDo: { en: ['Do NOT give aspirin or NSAIDs (increases bleeding risk).', 'Do NOT leave a head-injured person alone.'], ar: ['لا تعطِ أسبرين أو مسكنات مضادة للالتهاب (تزيد خطر النزيف).', 'لا تترك المصاب وحده.'] },
    whenToCall: { en: ['Any unconsciousness, vomiting, confusion, unequal pupils, seizure, or fluid from ear/nose.'], ar: ['أي فقدان وعي أو قيء أو ارتباك أو اختلاف حدقتين أو سائل من الأذن/الأنف.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-concussion',
    categoryId: 'E',
    title: { en: 'Concussion', ar: 'الارتجاج الدماغي' },
    summary: { en: 'Mild traumatic brain injury from a blow or jolt to the head or body.', ar: 'إصابة دماغية رضحية خفيفة بسبب ضربة أو اهتزاز عنيف للرأس أو الجسم.' },
    severity: 'urgent',
    keywords: ['concussion', 'sports head hit', 'dizzy after hit', 'ارتجاج', 'ارتجاج مخ'],
    warningSigns: { en: ['Dazed, confused, or foggy feeling', 'Headache, nausea, dizziness, sensitivity to light/noise', 'Memory gap around the event'], ar: ['شعور بالذهول أو التشوش', 'صداع وغثيان ودوخة وحساسية للضوء', 'فقدان ذاكرة مؤقت حول الحادث'] },
    doThisNow: { en: 'Stop all physical/sports activity IMMEDIATELY ("If in doubt, sit them out") and seek medical evaluation.', ar: 'أوقف أي نشاط بدني أو رياضي فوراً واطلب التقييم الطبي.' },
    steps: [
      { action: { en: 'Remove from play/activity immediately', ar: 'أوقفه عن اللعب فوراً' }, detail: { en: 'A second impact before healing can be fatal.', ar: 'أي ضربة ثانية قبل التعافي خطيرة جداً.' } },
      { action: { en: 'Rest brain & body', ar: 'راحة الدماغ والجسم' }, detail: { en: 'Limit screens, reading, and physical exertion.', ar: 'قلل الشاشات والمجهود.' } },
      { action: { en: 'Monitor for red flags', ar: 'راقب علامات الخطر' }, detail: { en: 'Go to ER if vomiting, worsening headache, or drowsiness occurs.', ar: 'توجه للطوارئ عند القيء أو تفاقم الصداع.' } }
    ],
    whatNotToDo: { en: ['Do NOT return to sports on the same day.', 'Do NOT take alcohol or sedatives.'], ar: ['لا تعد للرياضة في نفس اليوم.', 'لا تتناول مهدئات.'] },
    whenToCall: { en: ['Worsening headache, repeated vomiting, slurred speech, or extreme drowsiness.'], ar: ['صداع متفاقم، قيء متكرر، تلعثم، أو نعاس شديد.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-loss-consciousness',
    categoryId: 'E',
    title: { en: 'Loss of Consciousness', ar: 'فقدان الوعي' },
    summary: { en: 'Person does not respond to voice or physical stimulation.', ar: 'عدم استجابة المصاب للصوت أو التحفيز الجسدي.' },
    severity: 'critical',
    keywords: ['unconscious', 'unresponsive', 'coma', 'passed out', 'فقدان الوعي', 'غيبوبة'],
    warningSigns: { en: ['No response to shouting or shoulder tap', 'Check breathing immediately'], ar: ['لا استجابة للنداء أو هز الكتف', 'افحص التنفس فوراً'] },
    doThisNow: { en: 'Check breathing for 10 seconds. If NOT breathing normally: call Emergency Services and start CPR. If breathing normally: place in Recovery Position and call Emergency Services.', ar: 'افحص التنفس 10 ثوانٍ. إذا لم يتنفس طبيعياً: اتصل بالإسعاف وابدأ الإنعاش. إذا تنفس طبيعياً: ضعه في وضع الإفاقة واتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Check response & breathing', ar: 'افحص الاستجابة والتنفس' }, detail: { en: 'Open airway (head tilt, chin lift) if no neck trauma.', ar: 'افتح مجرى الهواء بإمالة الرأس ورفع الذقن إن لم تكن هناك إصابة رقبة.' } },
      { action: { en: 'Not breathing → CPR', ar: 'لا يتنفس ← إنعاش قلبي' }, detail: { en: 'Start 30 compressions : 2 breaths.', ar: 'ابدأ 30 ضغطة : نفسين.' }, illustration: 'cpr' },
      { action: { en: 'Breathing normally → Recovery Position', ar: 'يتنفس طبيعياً ← وضع الإفاقة' }, detail: { en: 'Keeps airway clear of tongue and vomit.', ar: 'يحافظ على مجرى الهواء مفتوحاً.' }, illustration: 'recovery-position' }
    ],
    whatNotToDo: { en: ['NEVER give fluids or food to an unconscious person.', 'NEVER leave them flat on their back if breathing and unmonitored.'], ar: ['لا تعطِ سوائل أو طعاماً لفاقد الوعي أبداً.', 'لا تتركه مستلقياً على ظهره دون مراقبة.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any unresponsive person.'], ar: ['اتصل بالإسعاف فوراً لأي شخص فاقد للوعي.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-sudden-confusion',
    categoryId: 'E',
    title: { en: 'Sudden Confusion (Delirium)', ar: 'الارتباك المفاجئ' },
    summary: { en: 'Acute disorientation or inability to think clearly — can signal stroke, low blood sugar, hypoxia, or infection.', ar: 'تشوش حاد مفاجئ — قد يشير لسكتة دماغية أو هبوط سكر أو نقص أكسجين أو عدوى.' },
    severity: 'urgent',
    keywords: ['sudden confusion', 'disoriented', 'delirium', 'ارتباك مفاجئ', 'تشوش'],
    warningSigns: { en: ['Sudden inability to recognize people/place', 'Slurred speech or agitation', 'Sweating/trembling (low blood sugar)'], ar: ['عدم التعرف على المكان أو الأشخاص فجأة', 'تلعثم أو هياج', 'تعرق ورعشة'] },
    doThisNow: { en: 'Check FAST stroke signs and breathing first. If diabetic and conscious/able to swallow, consider low blood sugar.', ar: 'افحص علامات السكتة (FAST) والتنفس أولاً. إذا كان مريض سكري وواعياً وقادراً على البلع، فكر في هبوط السكر.' },
    steps: [
      { action: { en: 'Screen for Stroke (FAST)', ar: 'افحص علامات السكتة' }, detail: { en: 'Check face, arms, and speech.', ar: 'افحص الوجه والذراعين والكلام.' }, illustration: 'stroke-fast' },
      { action: { en: 'Keep calm & safe', ar: 'حافظ على هدوئه وأمانه' }, detail: { en: 'Speak simply and stay with them.', ar: 'تحدث بهدوء وابقَ بجانبه.' } },
      { action: { en: 'Seek urgent medical evaluation', ar: 'اطلب تقييماً طبياً عاجلاً' }, detail: { en: 'Sudden confusion always needs medical diagnosis.', ar: 'الارتباك المفاجئ يحتاج فحصاً طبياً دائماً.' } }
    ],
    whatNotToDo: { en: ['Do NOT force fluids if drowsy or struggling to swallow.'], ar: ['لا تجبره على الشرب إذا كان نعساناً.'] },
    whenToCall: { en: ['Any FAST stroke sign, fever, head injury, or worsening drowsiness.'], ar: ['أي علامة سكتة دماغية أو حمى أو إصابة رأس أو نعاس متزايد.'] },
    aftercare: NEURO_AFTERCARE
  }),
  makeGuide({
    id: 'neuro-severe-dizziness',
    categoryId: 'E',
    title: { en: 'Severe Dizziness / Vertigo', ar: 'الدوخة الشديدة والدوار' },
    summary: { en: 'Intense spinning sensation or unsteadiness that may be benign inner-ear vertigo or a warning sign of stroke/cardiac issue.', ar: 'شعور شديد بالدوران أو عدم الاتزان قد يكون من الأذن الداخلية أو علامة لسكتة أو مشكلة قلبية.' },
    severity: 'urgent',
    keywords: ['severe dizziness', 'vertigo', 'room spinning', 'دوخة شديدة', 'دوار'],
    warningSigns: { en: ['Spinning sensation with nausea/vomiting', 'Red flags: double vision, slurred speech, weakness, chest pain'], ar: ['شعور بالدوران مع غثيان', 'علامات خطر: ازدواج الرؤية، تلعثم، ضعف، ألم صدر'] },
    doThisNow: { en: 'Have the person sit or lie down immediately to prevent a fall, and check for FAST stroke signs.', ar: 'أجلس المصاب أو أرحه مستلقياً فوراً لمنع السقوط، وافحص علامات السكتة الدماغية.' },
    steps: [
      { action: { en: 'Sit or lie still immediately', ar: 'اجلس أو استلقِ فوراً' }, detail: { en: 'Keep eyes fixed on a still point or closed.', ar: 'ثبّت النظر أو أغمض العينين.' } },
      { action: { en: 'Screen for Stroke & Heart red flags', ar: 'افحص علامات السكتة والقلب' }, detail: { en: 'Check speech, vision, arm strength, and chest comfort.', ar: 'افحص الكلام والرؤية وقوة الذراعين والصدر.' } }
    ],
    whatNotToDo: { en: ['Do NOT let the person walk unsupported or drive.'], ar: ['لا تدعه يمشي دون مساعدة أو يقود سيارة.'] },
    whenToCall: { en: ['Accompanied by double vision, slurred speech, weakness, chest pain, fainting, or inability to walk.'], ar: ['إذا صاحبها ازدواج رؤية أو تلعثم أو ضعف أو ألم صدر أو عجز عن المشي.'] },
    aftercare: NEURO_AFTERCARE
  })
];
