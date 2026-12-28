export const CATEGORIES = [
  {
    id: 'A',
    icon: 'Flame',
    color: '#D71920',
    title: { en: 'Burns & Thermal Injuries', ar: 'الحروق والإصابات الحرارية' },
    description: {
      en: 'Scalds, flame, oil, chemical, electrical burns & smoke inhalation.',
      ar: 'حروق المياه الساخنة، اللهب، الزيت، الكيماويات، الكهرباء واستنشاق الدخان.'
    }
  },
  {
    id: 'B',
    icon: 'Droplets',
    color: '#D71920',
    title: { en: 'Bleeding & Wounds', ar: 'النزيف والجروح' },
    description: {
      en: 'Minor cuts, severe arterial bleeding, embedded objects, bites & amputations.',
      ar: 'الجروح البسيطة، النزيف الشرياني الحاد، الأجسام المغروسة، العضات والبتر.'
    }
  },
  {
    id: 'C',
    icon: 'Wind',
    color: '#D71920',
    title: { en: 'Choking & Airway Obstruction', ar: 'الاختناق وانسداد مجرى الهواء' },
    description: {
      en: 'Adult, child & infant choking, partial vs. complete airway blockage.',
      ar: 'اختناق البالغين والأطفال والرضع، والانسداد الجزئي والكامل لمجرى الهواء.'
    }
  },
  {
    id: 'D',
    icon: 'HeartPulse',
    color: '#D71920',
    title: { en: 'Cardiac & Circulatory Emergencies', ar: 'طوارئ القلب والدورة الدموية' },
    description: {
      en: 'Heart attack, cardiac arrest, CPR, AED, shock & fainting.',
      ar: 'النوبة القلبية، توقف القلب، الإنعاش القلبي، جهاز الصدمات، الصدمة والإغماء.'
    }
  },
  {
    id: 'E',
    icon: 'Brain',
    color: '#142B45',
    title: { en: 'Brain & Neurological Emergencies', ar: 'طوارئ الدماغ والأعصاب' },
    description: {
      en: 'Stroke (FAST), seizures, head injuries, concussion & unconsciousness.',
      ar: 'السكتة الدماغية، التشنجات، إصابات الرأس، الارتجاج وفقدان الوعي.'
    }
  },
  {
    id: 'F',
    icon: 'Bone',
    color: '#142B45',
    title: { en: 'Fractures, Muscle & Joint Injuries', ar: 'الكسور وإصابات العضلات والمفاصل' },
    description: {
      en: 'Open/closed fractures, dislocations, sprains, spinal & neck injuries.',
      ar: 'الكسور المفتوحة والمغلقة، الخلع، الالتواءات، وإصابات العمود الفقري والرقبة.'
    }
  },
  {
    id: 'G',
    icon: 'Zap',
    color: '#F2A900',
    title: { en: 'Electrical & Environmental Hazards', ar: 'المخاطر الكهربائية والبيئية' },
    description: {
      en: 'Electric shock, high voltage, lightning, drowning, heatstroke & hypothermia.',
      ar: 'الصعق الكهربائي، الجهد العالي، الصواعق، الغرق، ضربة الشمس وانخفاض الحرارة.'
    }
  },
  {
    id: 'H',
    icon: 'AlertOctagon',
    color: '#F2A900',
    title: { en: 'Poisoning & Chemical Exposure', ar: 'التسمم والتعرض للمواد الكيميائية' },
    description: {
      en: 'Ingestion, inhalation, skin & eye chemical exposure, medication overdose.',
      ar: 'الابتلاع، الاستنشاق، تعرض الجلد والعين للكيماويات، والجرعة الزائدة.'
    }
  },
  {
    id: 'I',
    icon: 'ShieldAlert',
    color: '#D71920',
    title: { en: 'Allergic Reactions & Immunological', ar: 'الحساسية والصدمة التحسسية' },
    description: {
      en: 'Mild allergies vs. life-threatening anaphylaxis & auto-injector use.',
      ar: 'الحساسية الخفيفة مقابل الحساسية المفرطة المهددة للحياة واستخدام قلم الإبينفرين.'
    }
  },
  {
    id: 'J',
    icon: 'Eye',
    color: '#142B45',
    title: { en: 'Eye, Ear, Nose & Mouth Injuries', ar: 'إصابات العين والأذن والأنف والفم' },
    description: {
      en: 'Foreign objects, chemical eye burns, knocked-out teeth & facial trauma.',
      ar: 'الأجسام الغريبة، الحروق الكيميائية للعين، الأسنان المخلوعة وإصابات الوجه.'
    }
  },
  {
    id: 'K',
    icon: 'Baby',
    color: '#142B45',
    title: { en: 'Children & Infant Emergencies', ar: 'طوارئ الأطفال والرضع' },
    description: {
      en: 'Age-specific infant & child CPR, choking, febrile seizures & poisoning.',
      ar: 'إسعافات مخصصة للرضع والأطفال: الإنعاش، الاختناق، التشنج الحراري والتسمم.'
    }
  },
  {
    id: 'L',
    icon: 'Bug',
    color: '#16865B',
    title: { en: 'Animal & Insect Incidents', ar: 'إصابات الحيوانات والحشرات' },
    description: {
      en: 'Dog/cat bites, snakebites, scorpion stings, jellyfish, ticks & rabies risk.',
      ar: 'عضات الكلاب والقطط، لدغات الثعابين والعقارب، قنديل البحر ومخاطر السعار.'
    }
  },
  {
    id: 'M',
    icon: 'HeartHandshake',
    color: '#D71920',
    title: { en: 'Women, Pregnancy & Special', ar: 'النساء والحمل والحالات الخاصة' },
    description: {
      en: 'Bleeding in pregnancy, seizures, emergency childbirth & postpartum care.',
      ar: 'نزيف الحمل، التشنجات، الولادة الطارئة ونزيف ما بعد الولادة.'
    }
  },
  {
    id: 'N',
    icon: 'Stethoscope',
    color: '#142B45',
    title: { en: 'Other Medical Emergencies', ar: 'حالات طبية طارئة أخرى' },
    description: {
      en: 'Asthma, breathing difficulty, diabetic lows/highs, dehydration & panic.',
      ar: 'نوبات الربو، صعوبة التنفس، طوارئ السكري، الجفاف ونوبات الهلع.'
    }
  }
];

export const QUICK_ACCESS_CARDS = [
  { id: 'quick-burns', categoryId: 'A', icon: 'Flame', critical: true, title: { en: 'Burns & Scalds', ar: 'الحروق والسوائل الساخنة' } },
  { id: 'quick-bleeding', categoryId: 'B', icon: 'Droplets', critical: true, title: { en: 'Bleeding & Wounds', ar: 'النزيف والجروح' } },
  { id: 'quick-choking', categoryId: 'C', icon: 'Wind', critical: true, title: { en: 'Choking', ar: 'الاختناق' } },
  { id: 'quick-heart', guideId: 'cardiac-heart-attack', icon: 'HeartPulse', critical: true, title: { en: 'Heart Attack', ar: 'النوبة القلبية' } },
  { id: 'quick-stroke', guideId: 'neuro-stroke', icon: 'Brain', critical: true, title: { en: 'Stroke (FAST)', ar: 'السكتة الدماغية' } },
  { id: 'quick-unconscious', guideIds: ['cardiac-arrest', 'neuro-loss-consciousness', 'cardiac-sudden-collapse', 'cardiac-fainting'], icon: 'Activity', critical: true, title: { en: 'Unconsciousness', ar: 'فقدان الوعي' } },
  { id: 'quick-fractures', categoryId: 'F', icon: 'Bone', critical: false, title: { en: 'Fractures & Injuries', ar: 'الكسور والإصابات' } },
  { id: 'quick-electric', guideIds: ['env-domestic-electric-shock', 'env-high-voltage-accident', 'burns-electrical', 'burns-high-voltage', 'env-lightning-strikes'], icon: 'Zap', critical: true, title: { en: 'Electric Shock', ar: 'الصعق الكهربائي' } },
  { id: 'quick-poison', categoryId: 'H', icon: 'AlertOctagon', critical: true, title: { en: 'Poisoning', ar: 'التسمم' } },
  { id: 'quick-allergy', categoryId: 'I', icon: 'ShieldAlert', critical: true, title: { en: 'Allergic Reactions', ar: 'الحساسية المفرطة' } },
  { id: 'quick-breathing', guideIds: ['other-severe-breathing', 'other-asthma-attacks', 'peds-breathing-difficulties', 'burns-smoke-inhalation', 'choking-adult'], icon: 'Lungs', critical: true, title: { en: 'Breathing Problems', ar: 'صعوبة التنفس' } },
  { id: 'quick-eye', guideIds: ['eye-chemical-burn', 'eye-foreign-object', 'eye-trauma', 'burns-eyes', 'poison-chemical-eye'], icon: 'Eye', critical: false, title: { en: 'Eye Injuries', ar: 'إصابات العين' } }
];
