export const FIRST_AID_KITS = [
  {
    id: 'kit-home',
    title: { en: 'Home First-Aid Kit', ar: 'حقيبة الإسعافات المنزلية' },
    items: [
      { id: 'h1', name: { en: 'Sterile gauze pads (various sizes)', ar: 'شاش معقم بمقاسات متنوعة' }, purpose: { en: 'Apply direct pressure to stop bleeding and cover wounds.', ar: 'للضغط المباشر لإيقاف النزيف وتغطية الجروح.' } },
      { id: 'h2', name: { en: 'Cling film / non-stick burn dressings', ar: 'غلاف بلاستيكي نظيف / ضمادات حروق غير لاصقة' }, purpose: { en: 'Cover cooled burns without sticking to blisters.', ar: 'لتغطية الحروق بعد تبريدها دون الالتصاق بالفقاعات.' } },
      { id: 'h3', name: { en: 'Disposable nitrile gloves (non-latex)', ar: 'قفازات فحص طبية خالية من اللاتكس' }, purpose: { en: 'Protect rescuer and victim from bloodborne infection.', ar: 'لحماية المسعف والمصاب من العدوى.' } },
      { id: 'h4', name: { en: 'Oral Rehydration Salts (ORS)', ar: 'أكياس محلول معالجة الجفاف' }, purpose: { en: 'Treat dehydration from vomiting, diarrhea, or heat.', ar: 'لعلاج الجفاف الناتج عن القيء أو الإسهال أو الحر.' } },
      { id: 'h5', name: { en: 'Blunt-tip trauma scissors & fine tweezers', ar: 'مقص طبي غير حاد الطرف وملقاط دقيق' }, purpose: { en: 'Cut bandages/clothing safely; remove ticks or tiny splinters.', ar: 'لقص الضمادات والملابس بأمان؛ وإزالة القراد أو الشظايا السطحية.' } },
      { id: 'h6', name: { en: 'Digital thermometer & instant cold packs', ar: 'ميزان حرارة رقمي وكمادات باردة فورية' }, purpose: { en: 'Check fever accurately; reduce sprain/bruise swelling.', ar: 'لقياس الحرارة بدقة وتخفيف تورم الالتواءات.' } },
      { id: 'h7', name: { en: 'Sterile saline eyewash pods', ar: 'أمبولات محلول ملحي معقم لغسل العين' }, purpose: { en: 'Flush dust or debris from eyes safely.', ar: 'لغسل الغبار والشوائب من العين بأمان.' } }
    ]
  },
  {
    id: 'kit-car',
    title: { en: 'Car & Road First-Aid Kit', ar: 'حقيبة الإسعافات للسيارة والطريق' },
    items: [
      { id: 'c1', name: { en: 'High-visibility reflective vest & warning triangle', ar: 'سترة عاكسة ومثلث تحذير' }, purpose: { en: 'Keep rescuers visible to traffic before helping.', ar: 'لحماية المسعفين من خطر السيارات على الطريق.' } },
      { id: 'c2', name: { en: 'Heavy-duty trauma dressings & tourniquet', ar: 'ضمادات نزيف كبيرة وعاصبة طبية' }, purpose: { en: 'Control severe road-crash bleeding.', ar: 'للسيطرة على النزيف الحاد في حوادث الطرق.' } },
      { id: 'c3', name: { en: 'Foil emergency thermal blanket', ar: 'بطانية طوارئ حرارية عازلة' }, purpose: { en: 'Prevent shock and hypothermia after a crash.', ar: 'لمنع الصدمة وانخفاض الحرارة بعد الحوادث.' } },
      { id: 'c4', name: { en: 'CPR face shield / pocket mask', ar: 'قناع إنعاش قلبي (CPR)' }, purpose: { en: 'Deliver hygienic rescue breaths safely.', ar: 'لإعطاء أنفاس الإنقاذ بأمان ونظافة.' } },
      { id: 'c5', name: { en: 'LED flashlight & seat-belt cutter', ar: 'كشاف إضاءة وقاطع أحزمة الأمان' }, purpose: { en: 'Night visibility and rapid vehicle egress.', ar: 'للرؤية الليلية والخروج السريع من السيارة.' } }
    ]
  },
  {
    id: 'kit-workplace',
    title: { en: 'Workplace First-Aid Kit', ar: 'حقيبة إسعافات بيئة العمل' },
    items: [
      { id: 'w1', name: { en: 'Large eye-wash station / sterile saline bottles', ar: 'محلول غسيل عين كبير معقم' }, purpose: { en: 'Immediate 20-minute flushing for chemical/dust splashes.', ar: 'للغسل الفوري للعين عند تناثر الكيماويات أو الغبار.' } },
      { id: 'w2', name: { en: 'Burn gel/non-adherent sterile sheets', ar: 'ضمادات معقمة غير لاصقة للحروق' }, purpose: { en: 'Cover thermal or electrical burns after water cooling.', ar: 'لتغطية الحروق بعد تبريدها بالماء.' } },
      { id: 'w3', name: { en: 'SAM splint & triangular bandages', ar: 'جبيرة مرنة وأربطة مثلثة' }, purpose: { en: 'Immobilize suspected workplace fractures.', ar: 'لتثبيت الكسور المشتبه بها في العمل.' } },
      { id: 'w4', name: { en: 'AED location sign & emergency contact sheet', ar: 'لوحة موقع جهاز الصدمات وأرقام الطوارئ' }, purpose: { en: 'Ensure every worker knows where the AED is.', ar: 'لضمان معرفة الجميع بمكان جهاز الصدمات.' } }
    ]
  },
  {
    id: 'kit-travel',
    title: { en: 'Travel First-Aid Kit', ar: 'حقيبة إسعافات السفر' },
    items: [
      { id: 't1', name: { en: 'ORS packets & water purification tablets', ar: 'أكياس محلول جفاف وأقراص تنقية المياه' }, purpose: { en: 'Manage traveler’s diarrhea and dehydration.', ar: 'لعلاج إسهال السفر والجفاف.' } },
      { id: 't2', name: { en: 'Blister plasters & elastic compression wrap', ar: 'لاصقات تقرحات القدم ورباط ضاغط' }, purpose: { en: 'Treat hiking blisters and ankle sprains.', ar: 'لعلاج تقرحات المشي والتواء الكاحل.' } },
      { id: 't3', name: { en: 'Prescribed personal medications + EpiPen/inhaler', ar: 'الأدوية الشخصية الموصوفة + بخاخ/قلم إبينفرين' }, purpose: { en: 'Never pack life-saving meds in checked luggage.', ar: 'تُحفظ دائماً في حقيبة اليد.' } },
      { id: 't4', name: { en: 'Insect repellent & antihistamine', ar: 'طارد حشرات ومضاد هيستامين' }, purpose: { en: 'Prevent and relieve insect bites.', ar: 'للوقاية من لدغات الحشرات وتخفيفها.' } }
    ]
  },
  {
    id: 'kit-school',
    title: { en: 'School & Childcare First-Aid Kit', ar: 'حقيبة إسعافات المدرسة والحضانة' },
    items: [
      { id: 's1', name: { en: 'Pediatric adhesive bandages & sterile gauze', ar: 'ضمادات ولاصقات مناسبة للأطفال' }, purpose: { en: 'Playground scrapes, grazes, and minor cuts.', ar: 'لجروح وخدوش الملاعب.' } },
      { id: 's2', name: { en: 'Instant cold packs & nosebleed clips/gauze', ar: 'كمادات باردة وشاش للرعاف' }, purpose: { en: 'Bumps, sprains, and childhood nosebleeds.', ar: 'للكدمات والالتواءات ونزيف الأنف.' } },
      { id: 's3', name: { en: 'Child-friendly digital thermometer', ar: 'ميزان حرارة رقمي للأطفال' }, purpose: { en: 'Monitor fever early to prevent febrile seizures.', ar: 'لمراقبة الحرارة مبكراً.' } },
      { id: 's4', name: { en: 'Updated parent & allergy action plans', ar: 'قائمة أرقام أولياء الأمور وخطط الحساسية' }, purpose: { en: 'Immediate access to prescribed inhalers/EpiPens.', ar: 'للوصول السريع لبخاخات الربو وأقلام الإبينفرين.' } }
    ]
  }
];

export const PREVENTION_GUIDES = [
  {
    id: 'prev-childproofing',
    title: { en: 'Childproofing Home', ar: 'تأمين المنزل للأطفال' },
    tips: {
      en: [
        'Lock all cleaning chemicals, bleach, and medications in high cabinets with child safety latches.',
        'Keep button batteries and small magnets completely out of reach of toddlers.',
        'Install window guards, stair gates, and electrical outlet covers.',
        'Never leave babies/toddlers unattended near bathtubs, pools, or buckets of water (even 5 cm deep).'
      ],
      ar: [
        'احفظ المنظفات والكلور والأدوية في خزائن مرتفعة ومغلقة بأقفال أمان للأطفال.',
        'أبعد البطاريات الدائرية والمغناطيسات الصغيرة تماماً عن متناول الأطفال.',
        'ركّب حواجز النوافذ وبوابات السلالم وأغطية مقابس الكهرباء.',
        'لا تترك الرضع والأطفال دون رقابة قرب أحواض الاستحمام أو المسابح أو دلاء الماء.'
      ]
    }
  },
  {
    id: 'prev-fire',
    title: { en: 'Fire Prevention', ar: 'الوقاية من الحرائق' },
    tips: {
      en: [
        'Install smoke alarms on every floor and test batteries monthly.',
        'Keep a certified ABC fire extinguisher and fire blanket near the kitchen.',
        'Never leave candles, incense, or space heaters unattended near curtains or bedding.',
        'Practice a family fire escape plan with two exits from every room.'
      ],
      ar: [
        'ركّب أجهزة كشف الدخان في كل طابق وافحص البطاريات شهرياً.',
        'احتفظ بطفاية حريق معتمدة وبطانية حريق قرب المطبخ.',
        'لا تترك الشموع أو الدفايات مشتعلة قرب الستائر أو المفروشات دون مراقبة.',
        'تدرّب مع الأسرة على خطة إخلاء بمخرجين من كل غرفة.'
      ]
    }
  },
  {
    id: 'prev-electrical',
    title: { en: 'Electrical Safety', ar: 'السلامة الكهربائية' },
    tips: {
      en: [
        'Install Residual Current Devices (RCD / GFCI) on bathroom, kitchen, and outdoor circuits.',
        'Replace frayed cords immediately and never overload extension strips.',
        'Keep electrical appliances away from wet sinks and bathtubs.'
      ],
      ar: [
        'ركّب قواطع التسرب الأرضي في دوائر الحمامات والمطابخ.',
        'استبدل الأسلاك التالفة فوراً ولا تحمّل المشتركات فوق طاقتها.',
        'أبعد الأجهزة الكهربائية عن الأحواض والمياه.'
      ]
    }
  },
  {
    id: 'prev-kitchen',
    title: { en: 'Kitchen & Burn Safety', ar: 'سلامة المطبخ والوقاية من الحروق' },
    tips: {
      en: [
        'Turn pot and pan handles inward toward the back of the stove.',
        'Keep hot tea, coffee, and boiling kettles away from table edges and tablecloths toddlers can pull.',
        'NEVER pour water on a grease/oil pan fire — cover with a metal lid and turn off the burner.'
      ],
      ar: [
        'وجّه مقابض القدور والمقالي للداخل بعيداً عن حافة الموقد.',
        'أبعد المشروبات الساخنة والغلايات عن حواف الطاولات.',
        'لا تصب الماء على زيت مشتعل أبداً — غطِّ المقلاة بغطاء معدني وأطفئ النار.'
      ]
    }
  },
  {
    id: 'prev-chemicals',
    title: { en: 'Safe Chemical Storage', ar: 'التخزين الآمن للمواد الكيميائية' },
    tips: {
      en: [
        'NEVER transfer bleach, pesticides, or solvents into water or soda bottles.',
        'NEVER mix bleach with acid/toilet cleaners (Flash) or vinegar — creates lethal chlorine gas.',
        'Ensure gas water heaters and stoves have proper outdoor ventilation to prevent CO poisoning.'
      ],
      ar: [
        'لا تضع الكلور أو المبيدات في زجاجات مياه أو عصير أبداً.',
        'لا تخلط الكلور مع الفلاش أو الخل أبداً — ينتج غاز كلور سام قاتل.',
        'تأكد من تهوية سخانات الغاز للخارج لمنع التسمم بأول أكسيد الكربون.'
      ]
    }
  },
  {
    id: 'prev-outdoor',
    title: { en: 'Outdoor & Water Safety', ar: 'السلامة الخارجية والمائية' },
    tips: {
      en: [
        'Designate a dedicated adult "water watcher" whenever children are near pools or beaches.',
        'Wear sturdy boots and use a flashlight at night in desert/rural areas where scorpions or snakes live.',
        'Hydrate regularly and avoid midday sun exposure in summer.'
      ],
      ar: [
        'خصص شخصاً بالغاً لمراقبة الأطفال باستمرار قرب المسابح والشواطئ.',
        'ارتدِ أحذية مغلقة واستخدم كشافاً ليلاً في المناطق الصحراوية والريفية.',
        'اشرب الماء بانتظام وتجنب شمس الظهيرة صيفاً.'
      ]
    }
  },
  {
    id: 'prev-road',
    title: { en: 'Road & Vehicle Safety', ar: 'السلامة المرورية' },
    tips: {
      en: [
        'Always wear seatbelts and use age-appropriate rear-facing/forward-facing child car seats.',
        'Never leave children or pets inside a parked car — cabin heat rises to lethal levels in minutes.',
        'Never use a mobile phone while driving.'
      ],
      ar: [
        'اربط حزام الأمان دائماً واستخدم مقاعد الأطفال المناسبة للعمر.',
        'لا تترك الأطفال داخل سيارة متوقفة أبداً — الحرارة ترتفع لمستويات قاتلة خلال دقائق.',
        'لا تستخدم الهاتف أثناء القيادة.'
      ]
    }
  }
];

export const LEARNING_MODULES = [
  {
    id: 'learn-drabc',
    title: { en: 'DRABC Primary Survey', ar: 'الفحص الأولي السريع (DRABC)' },
    summary: {
      en: 'D: Danger (check scene safety) · R: Response (tap & shout) · A: Airway (open gently) · B: Breathing (check 10 sec) · C: Circulation/CPR (stop severe bleeding or start CPR).',
      ar: 'D: تأكد من أمان المكان · R: افحص الاستجابة · A: افتح مجرى الهواء · B: افحص التنفس 10 ثوانٍ · C: أوقف النزيف الحاد أو ابدأ الإنعاش.'
    }
  },
  {
    id: 'learn-recovery',
    title: { en: 'Recovery Position', ar: 'وضع الإفاقة الجانبي' },
    summary: {
      en: 'For an unresponsive person who IS breathing normally (and has no spinal injury): place on their side with upper knee bent and head tilted slightly back so the airway stays clear.',
      ar: 'للمصاب الفاقد للوعي الذي يتنفس طبيعياً (دون اشتباه إصابة عمود فقري): يوضع على جانبه مع ثني الركبة العليا للحفاظ على مجرى الهواء مفتوحاً.'
    }
  },
  {
    id: 'learn-cpr',
    title: { en: 'CPR 30:2 & AED Basics', ar: 'أساسيات الإنعاش القلبي 30:2' },
    summary: {
      en: 'Push hard and fast in the center of the chest at 100–120 compressions/min (5–6 cm deep for adults), allowing full chest recoil. Give 2 rescue breaths every 30 compressions and apply an AED as soon as available.',
      ar: 'اضغط بقوة وسرعة في منتصف الصدر بمعدل 100–120 ضغطة/دقيقة (بعمق 5–6 سم للبالغين)، ثم نفسين بعد كل 30 ضغطة، واستخدم جهاز الصدمات فور توفره.'
    }
  },
  {
    id: 'learn-fast',
    title: { en: 'FAST Stroke Check', ar: 'اختبار FAST للسكتة الدماغية' },
    summary: {
      en: 'Face drooping · Arm weakness · Speech difficulty · Time to call Emergency Services immediately.',
      ar: 'تدلي الوجه · ضعف الذراع · صعوبة الكلام · الوقت حرج — اتصل بالإسعاف فوراً.'
    }
  }
];
