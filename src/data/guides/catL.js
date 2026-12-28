import { makeGuide } from './guideHelpers';

const BITE_AFTERCARE = {
  monitor: { en: 'Watch for spreading redness, warmth, swelling, pus, fever, or systemic symptoms (dizziness, breathing trouble, numbness).', ar: 'راقب اتساع الاحمرار أو السخونة أو التورم أو الصديد أو الحمى أو الأعراض العامة (دوخة، ضيق تنفس، تنميل).' },
  complications: { en: 'Bacterial infection, tetanus, rabies (mammals), envenomation shock (snakes/scorpions), or anaphylaxis.', ar: 'عدوى بكتيرية، تيتانوس، داء الكلب (السعار)، صدمة السموم (الثعابين/العقارب)، أو صدمة تحسسية.' },
  evaluation: { en: 'All snakebites, scorpion stings, stray animal bites/scratches, and deep cat/dog bites require prompt medical evaluation.', ar: 'جميع لدغات الثعابين والعقارب وعضات الحيوانات الضالة وعضات القطط/الكلاب العميقة تحتاج تقييماً طبياً عاجلاً.' },
  tellResponders: { en: 'Animal/insect description (never risk another bite to catch it), time of bite, and exact body location.', ar: 'وصف الحيوان أو الحشرة (دون المخاطرة بالإمساك به)، وقت اللدغة، وموضعها.' }
};

export const CAT_L_GUIDES = [
  makeGuide({
    id: 'animal-dog-bites',
    categoryId: 'L',
    title: { en: 'Dog Bites', ar: 'عضات الكلاب' },
    summary: { en: 'Crushing and tearing bite wounds carrying bacterial infection, tetanus, and rabies risk.', ar: 'جروح عض وتمزق تحمل خطر العدوى البكتيرية والتيتانوس وداء الكلب (السعار).' },
    severity: 'urgent',
    keywords: ['dog bite', 'stray dog', 'عضة كلب', 'كلب ضال'],
    warningSigns: { en: ['Puncture or torn skin, bleeding', 'Unknown/unvaccinated dog'], ar: ['ثقوب أو تمزق جلدي ونزيف', 'كلب ضال أو غير مطعم'] },
    doThisNow: { en: 'Wash the wound IMMEDIATELY with soap and running water for 15 minutes, control bleeding, and seek urgent medical care for rabies/tetanus.', ar: 'اغسل الجرح فوراً بالماء والصابون الجاري 15 دقيقة، أوقف النزيف، وتوجه للطوارئ لمصل السعار والتيتانوس.' },
    steps: [
      { action: { en: 'Wash with soap & running water 15 min', ar: 'اغسل بالماء والصابون 15 دقيقة' }, detail: { en: 'Flushes saliva and reduces rabies transmission.', ar: 'يزيل اللعاب ويقلل خطر السعار.' } },
      { action: { en: 'Control bleeding & cover', ar: 'أوقف النزيف وغطِّ الجرح' }, detail: { en: 'Use sterile gauze.', ar: 'استخدم شاشاً معقماً.' } },
      { action: { en: 'Go to ER for rabies/antibiotics check', ar: 'توجه للطوارئ لمصل السعار والمضاد الحيوي' }, detail: { en: 'Rabies vaccine must start promptly when indicated.', ar: 'يجب بدء مصل السعار سريعاً عند اللزوم.' } }
    ],
    whatNotToDo: { en: ['Do NOT apply coffee, herbs, or burn the wound.', 'Do NOT chase a stray dog.'], ar: ['لا تضع بنّاً أو أعشاباً ولا تكوِ الجرح.', 'لا تطارد كلباً ضالاً.'] },
    whenToCall: { en: ['Heavy bleeding, deep/face/hand bite, or any stray/unknown dog bite.'], ar: ['نزيف شديد، عضة عميقة أو بالوجه/اليد، أو أي عضة كلب ضال.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-cat-bites',
    categoryId: 'L',
    title: { en: 'Cat Bites', ar: 'عضات القطط' },
    summary: { en: 'Deep needle-like puncture wounds that seal bacteria deep inside tissue; very high infection rate.', ar: 'جروح وخزية عميقة تحبس البكتيريا داخل الأنسجة؛ نسبة العدوى فيها مرتفعة جداً.' },
    severity: 'urgent',
    keywords: ['cat bite', 'stray cat', 'عضة قطة'],
    warningSigns: { en: ['Small deep puncture holes', 'Rapid swelling/redness within 12–24 hours'], ar: ['ثقوب صغيرة عميقة', 'تورم واحمرار سريع خلال 12–24 ساعة'] },
    doThisNow: { en: 'Wash thoroughly with soap and running water for 15 minutes and see a doctor same-day for antibiotics & rabies assessment.', ar: 'اغسل جيداً بالماء والصابون 15 دقيقة وراجع الطبيب في نفس اليوم للمضادات الحيوية وتقييم السعار.' },
    steps: [
      { action: { en: 'Wash 15 minutes with soap & water', ar: 'اغسل 15 دقيقة بالماء والصابون' }, detail: { en: 'Cover with clean dressing.', ar: 'غطِّ بضمادة نظيفة.' } },
      { action: { en: 'Seek same-day medical care', ar: 'راجع الطبيب في نفس اليوم' }, detail: { en: 'Hand/finger cat bites frequently need oral antibiotics.', ar: 'عضات القطط باليد تحتاج مضاداً حيوياً.' } }
    ],
    whatNotToDo: { en: ['Do NOT tape shut a cat puncture wound.'], ar: ['لا تغلق ثقوب عضة القطة بشريط لاصق.'] },
    whenToCall: { en: ['Hand/joint bite, stray cat, or spreading redness/warmth.'], ar: ['عضة باليد أو المفصل، قطة ضالة، أو احمرار متزايد.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-snake-bites',
    categoryId: 'L',
    title: { en: 'Snake Bites', ar: 'لدغات الثعابين' },
    summary: { en: 'Venomous or unknown snakebite — keep victim completely calm and still to slow venom spread.', ar: 'لدغة ثعبان سام أو مجهول — أبقِ المصاب هادئاً وساكناً تماماً لإبطاء انتشار السم.' },
    severity: 'critical',
    keywords: ['snake bite', 'snakebite', 'viper', 'cobra', 'لدغة ثعبان', 'أفعى'],
    warningSigns: { en: ['Fang marks, severe burning pain, swelling', 'Nausea, dizziness, blurred vision, drooping eyelids, breathing trouble'], ar: ['علامتا أنياب، ألم حارق وتورم', 'غثيان، دوخة، ضبابية رؤية، صعوبة تنفس'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. Keep the victim completely still, calm, and lying down with the bitten limb immobilized at or slightly below heart level. Remove rings/watches.', ar: 'اتصل بالإسعاف فوراً. أبقِ المصاب هادئاً وساكناً تماماً ومستلقياً مع تثبيت الطرف الملدوغ بمستوى القلب أو أخفض قليلاً. انزع الخواتم والساعات.' },
    steps: [
      { action: { en: 'Move away from snake & keep still', ar: 'ابتعد عن الثعبان وأبقِ المصاب ساكناً' }, detail: { en: 'Movement pumps venom faster through lymphatics.', ar: 'الحركة تسرّع انتشار السم.' } },
      { action: { en: 'Remove rings, watches & tight shoes', ar: 'انزع الخواتم والساعات والأحذية' }, detail: { en: 'Swelling progresses rapidly.', ar: 'التورم يتطور بسرعة.' } },
      { action: { en: 'Immobilize limb & get to hospital for antivenom', ar: 'ثبّت الطرف وتوجه للمستشفى للمصل' }, detail: { en: 'Only hospital antivenom treats envenomation.', ar: 'المصل في المستشفى هو العلاج الوحيد.' } }
    ],
    whatNotToDo: { en: ['NEVER cut the wound or try to suck out venom.', 'NEVER apply a tight tourniquet or ice.', 'NEVER try to catch or kill the snake (take a photo from a safe distance only).'], ar: ['لا تجرح مكان اللدغة ولا تحاول مص السم بفمك أبداً.', 'لا تضع عاصبة خانقة ولا ثلجاً.', 'لا تحاول الإمساك بالثعبان.'] },
    whenToCall: { en: ['Call Emergency Services immediately for EVERY snakebite.'], ar: ['اتصل بالإسعاف فوراً في جميع لدغات الثعابين.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-scorpion-stings',
    categoryId: 'L',
    title: { en: 'Scorpion Stings', ar: 'لدغات العقارب' },
    summary: { en: 'Painful sting common in desert/warm regions (including Egypt); can be life-threatening especially in children.', ar: 'لدغة مؤلمة شائعة في المناطق الصحراوية والحارة؛ قد تكون خطيرة جداً خاصة لدى الأطفال.' },
    severity: 'critical',
    keywords: ['scorpion sting', 'scorpion', 'لدغة عقرب', 'عقرب'],
    warningSigns: { en: ['Intense burning pain and tingling', 'Child: inconsolable crying, twitching, roving eyes, drooling, breathing trouble'], ar: ['ألم حارق شديد وتنميل', 'لدى الطفل: بكاء متواصل، ارتعاش، سيلان لعاب، صعوبة تنفس'] },
    doThisNow: { en: 'Keep the person calm and still, wash the sting site gently, apply a wrapped cool pack, and seek IMMEDIATE hospital care (especially for children or elderly).', ar: 'أبقِ المصاب هادئاً وساكناً، اغسل مكان اللدغة برفق، ضع كمادة باردة ملفوفة، وتوجه للمستشفى فوراً (خاصة للأطفال وكبار السن).' },
    steps: [
      { action: { en: 'Wash gently & apply wrapped cold pack', ar: 'اغسل برفق وضع كمادة باردة ملفوفة' }, detail: { en: 'Helps slow pain and swelling.', ar: 'يخفف الألم والتورم.' } },
      { action: { en: 'Go to Emergency Department immediately', ar: 'توجه للطوارئ فوراً' }, detail: { en: 'Antivenom and monitoring are critical for children and severe stings.', ar: 'المصل والمراقبة حاسمان للأطفال والحالات الشديدة.' } }
    ],
    whatNotToDo: { en: ['Do NOT cut the sting site or suck venom.', 'Do NOT give sedatives.'], ar: ['لا تجرح المكان ولا تمص السم.', 'لا تعطِ مهدئات.'] },
    whenToCall: { en: ['ALL scorpion stings in children, elderly, or any numbness, muscle twitching, or breathing difficulty.'], ar: ['جميع لدغات العقارب للأطفال أو كبار السن، أو عند التنميل والارتعاش وضيق التنفس.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-bee-stings',
    categoryId: 'L',
    title: { en: 'Bee Stings', ar: 'لدغات النحل' },
    summary: { en: 'Barbed stinger left in skin; scrape sideways quickly and watch for allergic reaction.', ar: 'إبرة النحلة تبقى في الجلد؛ اكشطها جانبياً بسرعة وراقب علامات الحساسية.' },
    severity: 'moderate',
    keywords: ['bee sting', 'stinger', 'لدغة نحلة'],
    warningSigns: { en: ['Local pain and swelling', 'Allergy: hives, lip/throat swelling, wheezing'], ar: ['ألم وتورم موضعي', 'حساسية: طفح، تورم الشفاه/الحلق، أزيز'] },
    doThisNow: { en: 'Scrape the stinger out sideways with a flat card edge (do not squeeze), wash with soap and water, and apply a wrapped cold pack.', ar: 'اكشط الإبرة جانبياً بحافة بطاقة (دون عصرها)، اغسل بالماء والصابون، وضع كمادة باردة.' },
    steps: [
      { action: { en: 'Scrape stinger sideways', ar: 'اكشط الإبرة جانبياً' }, detail: { en: 'Removes venom sac without squeezing.', ar: 'يزيل كيس السم دون عصره.' } },
      { action: { en: 'Wash & cool', ar: 'اغسل وبرّد' }, detail: { en: 'Cold pack 15 minutes.', ar: 'كمادة باردة 15 دقيقة.' } }
    ],
    whatNotToDo: { en: ['Do NOT pinch the stinger with tweezers.'], ar: ['لا تعصر الإبرة بالملقاط.'] },
    whenToCall: { en: ['Sting in mouth/throat, multiple stings, or any sign of anaphylaxis.'], ar: ['لدغة بالفم/الحلق، لدغات متعددة، أو أي علامة حساسية مفرطة.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-wasp-stings',
    categoryId: 'L',
    title: { en: 'Wasp & Hornet Stings', ar: 'لدغات الدبابير' },
    summary: { en: 'Smooth stinger (does not stay in skin) capable of multiple stings and severe allergic reactions.', ar: 'لدغة دبور مؤلمة قد تتكرر وتسبب حساسية شديدة.' },
    severity: 'moderate',
    keywords: ['wasp sting', 'hornet', 'لدغة دبور'],
    warningSigns: { en: ['Sharp pain, red welt', 'Allergy: breathing trouble, facial swelling'], ar: ['ألم حاد وتورم أحمر', 'حساسية: ضيق تنفس أو تورم الوجه'] },
    doThisNow: { en: 'Move away from the nest, wash the area with soap and water, apply a wrapped cold pack, and monitor for anaphylaxis.', ar: 'ابتعد عن العش، اغسل المنطقة بالماء والصابون، ضع كمادة باردة ملفوفة، وراقب علامات التحسس.' },
    steps: [
      { action: { en: 'Move to safety & wash', ar: 'ابتعد بأمان واغسل' }, detail: { en: 'Wasps can sting repeatedly.', ar: 'الدبور قد يلدغ أكثر من مرة.' } },
      { action: { en: 'Apply wrapped cold pack', ar: 'كمادة باردة ملفوفة' }, detail: { en: '15–20 minutes.', ar: '15–20 دقيقة.' } }
    ],
    whatNotToDo: { en: ['Do NOT swat at a swarm near a nest.'], ar: ['لا تلوح بيديك أمام سرب دبابير.'] },
    whenToCall: { en: ['Any anaphylaxis sign, throat sting, or multiple stings.'], ar: ['أي علامة تحسس مفرط، لدغة بالحلق، أو لدغات متعددة.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-spider-bites',
    categoryId: 'L',
    title: { en: 'Spider Bites', ar: 'لدغات العناكب' },
    summary: { en: 'Most spider bites are mild, but black widow or recluse bites can cause severe muscle cramps or skin necrosis.', ar: 'معظمها خفيف، لكن بعض العناكب تسبب تقلصات عضلية شديدة أو تقرحاً جلدياً.' },
    severity: 'urgent',
    keywords: ['spider bite', 'black widow', 'لدغة عنكبوت'],
    warningSigns: { en: ['Severe abdominal/back muscle cramps', 'Blistering/ulcerating center, fever, nausea'], ar: ['تقلصات عضلية شديدة بالبطن والظهر', 'تقرح أو فقاعة بالمركز، حمى، غثيان'] },
    doThisNow: { en: 'Wash with soap and water, apply a wrapped cold pack, and seek medical care if severe cramps, spreading ulcer, or systemic symptoms occur.', ar: 'اغسل بالماء والصابون، ضع كمادة باردة ملفوفة، وراجع الطبيب عند حدوث تقلصات شديدة أو تقرح أو أعراض عامة.' },
    steps: [
      { action: { en: 'Wash & cool', ar: 'اغسل وبرّد' }, detail: { en: 'Keep bitten limb elevated if swollen.', ar: 'ارفع الطرف إذا تورم.' } },
      { action: { en: 'Seek medical care if severe', ar: 'راجع الطبيب للحالات الشديدة' }, detail: { en: 'Take a safe photo of the spider if possible.', ar: 'صوّر العنكبوت بأمان إن أمكن.' } }
    ],
    whatNotToDo: { en: ['Do NOT cut or squeeze the bite.'], ar: ['لا تجرح مكان اللدغة ولا تعصرها.'] },
    whenToCall: { en: ['Severe cramps, breathing trouble, spreading skin breakdown, or child victim.'], ar: ['تقلصات شديدة، ضيق تنفس، تقرح متسع، أو إذا كان المصاب طفلاً.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-jellyfish-stings',
    categoryId: 'L',
    title: { en: 'Jellyfish Stings', ar: 'لسعات قنديل البحر' },
    summary: { en: 'Stinging tentacles common on beaches (Mediterranean/Red Sea); improper rinsing triggers more venom release.', ar: 'لسعات شائعة على الشواطئ؛ الغسل الخاطئ بالماء العذب يزيد إفراز السم.' },
    severity: 'urgent',
    keywords: ['jellyfish', 'beach sting', 'قنديل البحر', 'لسعة قنديل'],
    warningSigns: { en: ['Burning whip-like red lines', 'Dizziness, muscle cramps, breathing trouble'], ar: ['خطوط حمراء حارقة', 'دوخة، تقلصات، صعوبة تنفس'] },
    doThisNow: { en: 'Rinse with SEAWATER (or household vinegar for 30 sec) — NEVER fresh water. Scrape off tentacles with a card edge, then soak in hot (not scalding) water ~42–45°C for 20 min.', ar: 'اغسل بماء البحر (أو الخل 30 ثانية) — لا تستخدم ماءً عذباً أبداً. أزل المجسات بحافة بطاقة، ثم انقع المكان في ماء ساخن محتمل (42–45°م) لمدة 20 دقيقة.' },
    steps: [
      { action: { en: 'Rinse with seawater (NOT fresh water)', ar: 'اغسل بماء البحر (وليس ماءً عذباً)' }, detail: { en: 'Fresh water bursts stinging cells and worsens pain.', ar: 'الماء العذب يفجر الخلايا اللاسعة ويزيد الألم.' } },
      { action: { en: 'Remove tentacles with card/towel', ar: 'أزل المجسات ببطاقة أو منشفة' }, detail: { en: 'Do not touch with bare hands.', ar: 'لا تلمسها بيد عارية.' } },
      { action: { en: 'Soak in hot water (42–45°C) 20 min', ar: 'انقع في ماء ساخن محتمل 20 دقيقة' }, detail: { en: 'Heat deactivates jellyfish venom proteins.', ar: 'الحرارة تبطل مفعول بروتين السم.' } }
    ],
    whatNotToDo: { en: ['NEVER rinse with fresh tap/bottled water.', 'NEVER rub with sand or urinate on the sting.'], ar: ['لا تغسل بماء عذب أبداً.', 'لا تفرك بالرمل.'] },
    whenToCall: { en: ['Breathing difficulty, chest pain, severe allergic reaction, or sting in eye/face.'], ar: ['صعوبة تنفس، ألم صدر، حساسية شديدة، أو لسعة بالعين/الوجه.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-scratches',
    categoryId: 'L',
    title: { en: 'Animal Scratches', ar: 'خدوش الحيوانات' },
    summary: { en: 'Scratches from dogs, cats, or stray animals carrying infection and potential rabies risk if saliva-contaminated.', ar: 'خدوش الكلاب أو القطط أو الحيوانات الضالة التي تحمل خطر العدوى والسعار.' },
    severity: 'moderate',
    keywords: ['cat scratch', 'dog scratch', 'animal scratch', 'خربشة قطة', 'خدش حيوان'],
    warningSigns: { en: ['Bleeding scratch, swelling, later lymph node tenderness or fever'], ar: ['خدش نازف، تورم، أو حمى لاحقة'] },
    doThisNow: { en: 'Wash immediately with soap and running water for 15 minutes, cover cleanly, and consult a doctor regarding rabies/tetanus if the animal is stray.', ar: 'اغسل فوراً بالماء والصابون 15 دقيقة، غطِّ الخدش، واستشر الطبيب بشأن السعار والتيتانوس إذا كان الحيوان ضالاً.' },
    steps: [
      { action: { en: 'Wash 15 min with soap & water', ar: 'اغسل 15 دقيقة بالماء والصابون' }, detail: { en: 'Apply sterile dressing.', ar: 'ضع ضمادة معقمة.' } },
      { action: { en: 'Assess rabies risk', ar: 'قيّم خطر السعار' }, detail: { en: 'Deep bleeding scratches from stray animals need medical review.', ar: 'الخدوش النازفة من حيوانات ضالة تحتاج فحصاً طبياً.' } }
    ],
    whatNotToDo: { en: ['Do NOT ignore deep scratches from stray animals.'], ar: ['لا تهمل الخدوش العميقة من الحيوانات الضالة.'] },
    whenToCall: { en: ['Stray animal scratch drawing blood, or signs of infection.'], ar: ['خدش نازف من حيوان ضال أو علامات عدوى.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-rabies-exposure',
    categoryId: 'L',
    title: { en: 'Suspected Rabies Exposure', ar: 'الاشتباه بالتعرض لداء الكلب (السعار)' },
    summary: { en: 'Bite, scratch, or saliva contact on broken skin/eyes from an unvaccinated dog, cat, bat, or wild mammal — 100% preventable if treated promptly, nearly 100% fatal once symptoms start.', ar: 'عضة أو خدش أو لعاب حيوان غير مطعم (كلب، قطة، خفاش) — الوقاية الفورية تنقذ الحياة 100%.' },
    severity: 'critical',
    keywords: ['rabies', 'stray dog bite', 'bat bite', 'سعار', 'داء الكلب'],
    warningSigns: { en: ['Any bite/scratch from stray mammal or bat', 'Saliva in open wound or eye/mouth'], ar: ['أي عضة أو خدش من حيوان ضال', 'وصول اللعاب لجرح مفتوح أو العين'] },
    doThisNow: { en: 'Wash the wound vigorously with soap and running water for a FULL 15 MINUTES, and go to a hospital/vaccination center TODAY for Rabies Post-Exposure Prophylaxis.', ar: 'اغسل الجرح بقوة بالماء والصابون الجاري لمدة 15 دقيقة كاملة، وتوجه للمستشفى/مركز المصل واللقاح اليوم لأخذ مصل السعار.' },
    steps: [
      { action: { en: '15-minute vigorous soap & water wash', ar: 'غسل متواصل 15 دقيقة بالماء والصابون' }, detail: { en: 'Single most important first-aid step to kill virus at entry.', ar: 'أهم خطوة إسعاف أولي لتقليل الفيروس.' } },
      { action: { en: 'Go to hospital same day', ar: 'توجه للمستشفى في نفس اليوم' }, detail: { en: 'Request rabies vaccine and immunoglobulin evaluation.', ar: 'اطلب تقييم لقاح ومصل السعار.' } }
    ],
    whatNotToDo: { en: ['NEVER wait to see if symptoms appear — once rabies symptoms start, it is fatal.', 'NEVER stitch a rabies-risk bite closed without medical clearance.'], ar: ['لا تنتظر ظهور الأعراض أبداً.', 'لا تخيط جرح العضة قبل التقييم الطبي.'] },
    whenToCall: { en: ['Seek same-day emergency hospital care for any suspected rabies exposure.'], ar: ['توجه للطوارئ في نفس اليوم لأي اشتباه بالتعرض للسعار.'] },
    aftercare: BITE_AFTERCARE
  }),
  makeGuide({
    id: 'animal-tick-bites',
    categoryId: 'L',
    title: { en: 'Tick Bites', ar: 'لدغات القراد' },
    summary: { en: 'Tick attached to skin; proper fine-tip tweezer removal prevents squeezing infectious fluid into the bite.', ar: 'قرادة ملتصقة بالجلد؛ إزالتها الصحيحة بالملقاط الدقيق تمنع انتقال العدوى.' },
    severity: 'moderate',
    keywords: ['tick bite', 'remove tick', 'قرادة', 'لدغة قرادة'],
    warningSigns: { en: ['Tick embedded in skin', 'Later bullseye rash, fever, or joint aches'], ar: ['قرادة ملتصقة بالجلد', 'طفح جلدي دائري أو حمى لاحقاً'] },
    doThisNow: { en: 'Use fine-tipped tweezers to grasp the tick as close to the skin surface as possible and pull upward with steady, even pressure.', ar: 'استخدم ملقاطاً دقيقاً للإمساك بالقرادة من أقرب نقطة للجلد واسحبها لأعلى بثبات دون لف.' },
    steps: [
      { action: { en: 'Grasp close to skin & pull straight up', ar: 'أمسك قرب الجلد واسحب للأعلى بثبات' }, detail: { en: 'Do not twist or jerk.', ar: 'لا تلفها ولا تنتزعها بعنف.' } },
      { action: { en: 'Wash bite & hands with soap/water', ar: 'اغسل المكان واليدين بالماء والصابون' }, detail: { en: 'Monitor for 30 days for rash or fever.', ar: 'راقب لمدة 30 يوماً أي طفح أو حمى.' } }
    ],
    whatNotToDo: { en: ['NEVER burn the tick with a match or coat it with nail polish/petroleum jelly.'], ar: ['لا تحرق القرادة ولا تضع عليها طلاء أظافر أو فازلين.'] },
    whenToCall: { en: ['Tick head remains deeply stuck, or fever/rash develops within weeks.'], ar: ['بقاء رأس القرادة مغروساً أو ظهور حمى أو طفح جلدي لاحقاً.'] },
    aftercare: BITE_AFTERCARE
  })
];
