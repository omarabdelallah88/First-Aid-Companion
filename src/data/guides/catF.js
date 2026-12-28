import { makeGuide } from './guideHelpers';

const ORTHO_AFTERCARE = {
  monitor: { en: 'Check circulation, warmth, sensation, and movement below the injury (fingers/toes) every 15 minutes.', ar: 'افحص الدورة الدموية والدفء والإحساس والحركة أسفل الإصابة (الأصابع) كل 15 دقيقة.' },
  complications: { en: 'Nerve/vessel compression, compartment syndrome, fat embolism, or paralysis in spinal trauma.', ar: 'ضغط الأعصاب والأوعية، متلازمة الحيز، أو الشلل في إصابات العمود الفقري.' },
  evaluation: { en: 'X-ray/imaging and orthopedic or trauma evaluation are required for suspected fractures, dislocations, or severe swelling.', ar: 'الأشعة والتقييم الطبي ضروريان للكسور والخلع والتورم الشديد.' },
  tellResponders: { en: 'Mechanism of injury (fall height, impact speed), whether limb was moved, and any numbness or tingling.', ar: 'آلية الإصابة (ارتفاع السقوط، شدة الصدمة)، وهل تم تحريك المصاب، وأي تنميل.' }
};

export const CAT_F_GUIDES = [
  makeGuide({
    id: 'ortho-suspected-fracture',
    categoryId: 'F',
    title: { en: 'Suspected Fractures', ar: 'الكسور المشتبه بها' },
    summary: { en: 'Broken or cracked bone; immobilize in the position found to prevent further tissue and vessel damage.', ar: 'كسر أو شرخ في العظم؛ يجب تثبيته في الوضع الذي وُجد عليه لمنع تلف الأنسجة والأوعية.' },
    severity: 'urgent',
    keywords: ['broken bone', 'fracture', 'crack bone', 'كسر', 'عظم مكسور'],
    warningSigns: { en: ['Deformity, swelling, or bruising', 'Severe pain on movement', 'Grating sound or inability to bear weight'], ar: ['تشوه أو تورم أو كدمة', 'ألم شديد عند الحركة', 'عدم القدرة على التحميل'] },
    doThisNow: { en: 'Immobilize the injured limb in the position found — do NOT try to straighten or push the bone back.', ar: 'ثبّت الطرف المصاب في وضعه الحالي — لا تحاول تقويم العظم أو إرجاعه لمكانه.' },
    steps: [
      { action: { en: 'Support & keep still', ar: 'اسند الطرف وأبقه ساكناً' }, detail: { en: 'Support joints above and below the injury with hands or padded splints.', ar: 'اسند المفصلين أعلى وأسفل الكسر.' }, illustration: 'fracture-splint' },
      { action: { en: 'Apply wrapped cold pack', ar: 'ضع كمادة باردة ملفوفة' }, detail: { en: 'Helps reduce swelling (never ice directly on skin).', ar: 'لتخفيف التورم دون ملامسة الثلج مباشرة.' } },
      { action: { en: 'Check circulation below', ar: 'افحص التروية أسفل الكسر' }, detail: { en: 'Ensure fingers/toes stay warm and pink.', ar: 'تأكد من دفء الأصابع ولونها الطبيعي.' } }
    ],
    whatNotToDo: { en: ['Do NOT straighten a deformed limb.', 'Do NOT give food/drink in case surgery is needed.'], ar: ['لا تقم بتقويم طرف مشوه.', 'لا تعطِ طعاماً أو شراباً لاحتمال الحاجة لجراحة.'] },
    whenToCall: { en: ['Open fracture, femur/pelvis/hip/spine fracture, pale/numb limb below injury, or severe pain.'], ar: ['كسر مفتوح، كسر الفخذ أو الحوض أو العمود الفقري، أو شحوب وتنميل الطرف.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-open-fracture',
    categoryId: 'F',
    title: { en: 'Open (Compound) Fractures', ar: 'الكسور المفتوحة' },
    summary: { en: 'A broken bone piercing through the skin or an open wound communicating with the fracture — high infection risk.', ar: 'كسر يخترق الجلد أو يصاحبه جرح مفتوح — خطر عدوى ونزيف مرتفع.' },
    severity: 'critical',
    keywords: ['open fracture', 'compound fracture', 'bone sticking out', 'كسر مفتوح', 'عظم بارز'],
    warningSigns: { en: ['Bone visible through skin', 'Active bleeding around fracture', 'Severe deformity'], ar: ['عظم ظاهر من الجلد', 'نزيف حول الكسر', 'تشوه شديد'] },
    doThisNow: { en: 'Call Emergency Services. Control bleeding by pressing AROUND (not directly on) the protruding bone and cover lightly with a sterile dressing.', ar: 'اتصل بالإسعاف. أوقف النزيف بالضغط حول العظم البارز (وليس فوقه) وغطِّ الجرح بشاش معقم.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Open fractures require emergency surgical cleaning.', ar: 'تحتاج جراحة وتنظيفاً عاجلاً.' } },
      { action: { en: 'Cover wound & control bleeding gently', ar: 'غطِّ الجرح وأوقف النزيف برفق' }, detail: { en: 'Place sterile gauze around bone; never push bone back inside.', ar: 'ضع شاشاً معقماً حول العظم ولا تدفعه للداخل أبداً.' } },
      { action: { en: 'Immobilize as found', ar: 'ثبّت في الوضع الحالي' }, detail: { en: 'Pad around the limb to prevent movement.', ar: 'ضع وسائد حول الطرف لمنع الحركة.' } }
    ],
    whatNotToDo: { en: ['NEVER push protruding bone back under the skin.', 'NEVER wash deep inside an open fracture.'], ar: ['لا تدفع العظم البارز للداخل أبداً.', 'لا تغسل داخل الكسر المفتوح.'] },
    whenToCall: { en: ['Call Emergency Services immediately for every open fracture.'], ar: ['اتصل بالإسعاف فوراً في جميع حالات الكسور المفتوحة.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-closed-fracture',
    categoryId: 'F',
    title: { en: 'Closed Fractures', ar: 'الكسور المغلقة' },
    summary: { en: 'Broken bone where the overlying skin remains intact.', ar: 'كسر في العظم مع بقاء الجلد فوقه سليماً دون جرح.' },
    severity: 'urgent',
    keywords: ['closed fracture', 'hairline fracture', 'كسر مغلق'],
    warningSigns: { en: ['Swelling, bruising, tenderness', 'Pain when moving or bearing weight'], ar: ['تورم وكدمات وألم موضعي', 'ألم عند الحركة أو التحميل'] },
    doThisNow: { en: 'Immobilize the limb in a comfortable position using a sling or padded splint and apply a wrapped cold pack.', ar: 'ثبّت الطرف في وضع مريح باستخدام حامل ذراع أو جبيرة مبطنة وضع كمادة باردة ملفوفة.' },
    steps: [
      { action: { en: 'Rest & immobilize', ar: 'أرح وثبّت الطرف' }, detail: { en: 'Use a sling for arm/collarbone or padded splint for leg.', ar: 'استخدم حامل ذراع أو جبيرة مبطنة.' }, illustration: 'fracture-splint' },
      { action: { en: 'Apply wrapped cold pack', ar: 'كمادة باردة ملفوفة' }, detail: { en: '20 minutes on, 20 minutes off.', ar: '20 دقيقة ثم راحة 20 دقيقة.' } },
      { action: { en: 'Get X-ray evaluation', ar: 'إجراء أشعة وتقييم طبي' }, detail: { en: 'Seek urgent care or ER.', ar: 'توجه للطوارئ أو العيادة.' } }
    ],
    whatNotToDo: { en: ['Do NOT force the person to walk on a suspected leg/ankle fracture.'], ar: ['لا تجبر المصاب على المشي على ساق أو كاحل مشتبه بكسره.'] },
    whenToCall: { en: ['Thigh/pelvis fracture, severe deformity, numbness, or pale/cold fingers or toes.'], ar: ['كسر الفخذ أو الحوض، تشوه شديد، أو تنميل وبرودة الأصابع.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-dislocations',
    categoryId: 'F',
    title: { en: 'Joint Dislocations', ar: 'خلع المفاصل' },
    summary: { en: 'A bone forced out of its normal joint socket (shoulder, elbow, finger, kneecap).', ar: 'خروج العظم من مكانه الطبيعي في المفصل (الكتف، المرفق، الإصبع، الركبة).' },
    severity: 'urgent',
    keywords: ['dislocation', 'shoulder popped out', 'dislocated finger', 'خلع مفصل', 'خلع كتف'],
    warningSigns: { en: ['Visibly out-of-place joint', 'Locked or immobile joint', 'Intense pain and swelling'], ar: ['مفصل ظاهر خارج مكانه', 'تيبس وعدم القدرة على تحريكه', 'ألم شديد وتورم'] },
    doThisNow: { en: 'Immobilize the joint in the exact position found. Do NOT attempt to pop it back in.', ar: 'ثبّت المفصل في وضعه الحالي تماماً. لا تحاول إرجاعه لمكانه أبداً.' },
    steps: [
      { action: { en: 'Support in position found', ar: 'اسند المفصل في وضعه الحالي' }, detail: { en: 'Use pillows or a sling so it cannot move.', ar: 'استخدم وسائد أو حامل ذراع.' } },
      { action: { en: 'Apply wrapped ice pack', ar: 'كمادة باردة ملفوفة' }, detail: { en: 'Reduces pain and swelling.', ar: 'لتخفيف الألم والتورم.' } },
      { action: { en: 'Go to Emergency Department', ar: 'توجه لقسم الطوارئ' }, detail: { en: 'Doctors check for fractures and nerve safety before reducing.', ar: 'الأطباء يفحصون الأعصاب والأشعة قبل الإرجاع.' } }
    ],
    whatNotToDo: { en: ['NEVER try to yank or pop a dislocated joint back in — you can pinch nerves or break bone.'], ar: ['لا تحاول سحب أو إرجاع المفصل المخلوع بنفسك أبداً.'] },
    whenToCall: { en: ['Hip/knee/spine dislocation, or numbness/coldness below the joint.'], ar: ['خلع الورك أو الركبة أو العمود الفقري، أو تنميل وبرودة أسفل المفصل.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-sprains',
    categoryId: 'F',
    title: { en: 'Sprains (Ligament Injuries)', ar: 'الالتواءات (إصابات الأربطة)' },
    summary: { en: 'Stretched or torn ligaments around a joint, most commonly the ankle or wrist.', ar: 'تمدد أو تمزق في أربطة المفصل، وأشهرها الكاحل والمعصم.' },
    severity: 'moderate',
    keywords: ['sprain', 'twisted ankle', 'wrist sprain', 'التواء كاحل', 'التواء'],
    warningSigns: { en: ['Pain around joint, swelling, bruising', 'Difficulty bearing weight'], ar: ['ألم حول المفصل وتورم وكدمة', 'صعوبة التحميل'] },
    doThisNow: { en: 'Follow RICE: Rest the joint, apply wrapped Ice (20 min), gentle Compression wrap, and Elevate.', ar: 'اتبع قاعدة الراحة، الكمادات الباردة الملفوفة (20 دقيقة)، الرباط الضاغط اللطيف، والرفع.' },
    steps: [
      { action: { en: 'Rest & protect', ar: 'الراحة والحماية' }, detail: { en: 'Stop activity immediately.', ar: 'أوقف النشاط فوراً.' } },
      { action: { en: 'Ice (wrapped) 15–20 min', ar: 'كمادة باردة ملفوفة 15–20 دقيقة' }, detail: { en: 'Use a cloth barrier between ice and skin.', ar: 'ضع قماشاً بين الثلج والجلد.' } },
      { action: { en: 'Compress & Elevate', ar: 'رباط ضاغط لطيف ورفع الطرف' }, detail: { en: 'Wrap snugly (never tight enough to cause tingling) and elevate above heart level.', ar: 'لف برفق دون شد مفرط وارفع الطرف.' } }
    ],
    whatNotToDo: { en: ['Do NOT apply heat in the first 48 hours.', 'Do NOT wrap so tightly that toes/fingers tingle.'], ar: ['لا تضع كمادات ساخنة خلال أول 48 ساعة.', 'لا تشد الرباط لدرجة التنميل.'] },
    whenToCall: { en: ['Cannot bear weight at all, bone tenderness, or obvious deformity (could be a fracture).'], ar: ['عجز تام عن التحميل أو ألم مباشر على العظم أو تشوه واضح.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-strains',
    categoryId: 'F',
    title: { en: 'Muscle Strains', ar: 'الشد والتمزق العضلي' },
    summary: { en: 'Stretched or torn muscle fibers or tendons from sudden exertion or lifting.', ar: 'تمدد أو تمزق ألياف العضلات أو الأوتار بسبب مجهود مفاجئ.' },
    severity: 'moderate',
    keywords: ['muscle strain', 'pulled muscle', 'back strain', 'شد عضلي', 'تمزق عضلي'],
    warningSigns: { en: ['Sudden sharp muscle pain or spasm', 'Swelling and weakness'], ar: ['ألم عضلي حاد مفاجئ أو تشنج', 'تورم وضعف'] },
    doThisNow: { en: 'Stop the activity, rest the muscle, and apply a wrapped cold pack for 15–20 minutes.', ar: 'أوقف النشاط، أرح العضلة، وضع كمادة باردة ملفوفة لمدة 15–20 دقيقة.' },
    steps: [
      { action: { en: 'Rest the muscle', ar: 'أرح العضلة' }, detail: { en: 'Avoid stretching aggressively while acutely torn.', ar: 'تجنب الإطالة العنيفة.' } },
      { action: { en: 'Cold pack 15–20 min', ar: 'كمادة باردة 15–20 دقيقة' }, detail: { en: 'Reduces internal muscle bleeding and swelling.', ar: 'يقلل النزيف الداخلي والتورم.' } }
    ],
    whatNotToDo: { en: ['Do NOT massage or apply heat during the first 48 hours.'], ar: ['لا تدلك العضلة ولا تضع حرارة خلال أول 48 ساعة.'] },
    whenToCall: { en: ['Heard a loud "pop", visible muscle gap, or severe inability to move limb.'], ar: ['سماع صوت فرقعة أو فجوة بالعضلة أو عجز تام عن الحركة.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-back-injuries',
    categoryId: 'F',
    title: { en: 'Back Injuries', ar: 'إصابات الظهر' },
    summary: { en: 'Trauma to the spine or back muscles from falls, car crashes, or heavy lifting.', ar: 'إصابات الظهر أو العمود الفقري نتيجة السقوط أو الحوادث أو رفع الأثقال.' },
    severity: 'critical',
    keywords: ['back injury', 'fell on back', 'back trauma', 'إصابة ظهر'],
    warningSigns: { en: ['Midline spine pain', 'Numbness, tingling, or weakness in legs', 'Loss of bladder/bowel control'], ar: ['ألم في منتصف العمود الفقري', 'تنميل أو ضعف في الساقين', 'فقدان التحكم في البول أو البراز'] },
    doThisNow: { en: 'If caused by a fall, crash, or significant impact: keep the person COMPLETELY STILL and call Emergency Services. Do NOT move them unless in immediate life-threatening danger.', ar: 'إذا نتجت عن سقوط أو حادث: أبقِ المصاب ساكناً تماماً واتصل بالإسعاف. لا تحركه إلا للنجاة من خطر فوري.' },
    steps: [
      { action: { en: 'Keep person completely still', ar: 'أبقِ المصاب ساكناً تماماً' }, detail: { en: 'Support head and neck in neutral alignment.', ar: 'ثبّت الرأس والرقبة في وضع مستقيم.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Trained paramedics use spinal boards safely.', ar: 'المسعفون يستخدمون ألواح التثبيت بأمان.' } }
    ],
    whatNotToDo: { en: ['Do NOT sit up, twist, or carry someone with suspected spinal trauma.'], ar: ['لا تجلس المصاب أو تلوي ظهره أو تحمله عند الاشتباه بإصابة العمود الفقري.'] },
    whenToCall: { en: ['Any trauma-related back pain, leg numbness/weakness, or incontinence.'], ar: ['أي ألم ظهر بعد حادث أو تنميل بالساقين.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-neck-injuries',
    categoryId: 'F',
    title: { en: 'Neck Injuries', ar: 'إصابات الرقبة' },
    summary: { en: 'Cervical spine trauma from diving, falls, or whiplash — high risk of spinal cord damage.', ar: 'إصابات الفقرات العنقية من الغوص أو السقوط أو الحوادث — خطورة عالية على الحبل الشوكي.' },
    severity: 'critical',
    keywords: ['neck injury', 'whiplash', 'diving accident', 'إصابة رقبة'],
    warningSigns: { en: ['Neck pain or stiffness after trauma', 'Tingling/weakness in arms or legs', 'Breathing difficulty'], ar: ['ألم أو تيبس بالرقبة بعد صدمة', 'تنميل أو ضعف بالذراعين أو الساقين', 'صعوبة تنفس'] },
    doThisNow: { en: 'Hold the head and neck steady in the position found using your hands on both sides of the head. Call Emergency Services immediately.', ar: 'ثبّت الرأس والرقبة في مكانهما بيديك من الجانبين واتصل بالإسعاف فوراً.' },
    steps: [
      { action: { en: 'Manual inline stabilization', ar: 'تثبيت يدوي للرأس والرقبة' }, detail: { en: 'Keep nose aligned with navel; do not pull or twist.', ar: 'حافظ على استقامة الرأس دون شد أو لف.' } },
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Keep reassuring the person to stay still.', ar: 'طمئن المصاب واطلب منه عدم الحركة.' } }
    ],
    whatNotToDo: { en: ['NEVER tilt or turn the neck of a trauma victim.', 'Do NOT remove a motorcycle helmet unless airway is blocked and you are trained.'], ar: ['لا تحرك أو تلف رقبة المصاب أبداً.', 'لا تنزع خوذة الدراجة إلا لإنقاذ مجرى الهواء عند الضرورة القصوى.'] },
    whenToCall: { en: ['Call Emergency Services immediately for all traumatic neck injuries.'], ar: ['اتصل بالإسعاف فوراً لجميع إصابات الرقبة الرضحية.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-spinal-injuries',
    categoryId: 'F',
    title: { en: 'Suspected Spinal Injuries', ar: 'إصابات العمود الفقري المشتبه بها' },
    summary: { en: 'High-risk trauma to the spinal column or spinal cord; improper movement can cause permanent paralysis.', ar: 'إصابة خطيرة للعمود الفقري أو الحبل الشوكي؛ أي حركة خاطئة قد تسبب شللاً دائماً.' },
    severity: 'critical',
    keywords: ['spinal injury', 'spine', 'paralysis', 'عمود فقري', 'شلل'],
    warningSigns: { en: ['High-energy fall, car crash, or diving injury', 'Back/neck pain', 'Numbness, tingling, or inability to move limbs'], ar: ['سقوط من ارتفاع أو حادث سير أو غوص', 'ألم بالظهر أو الرقبة', 'تنميل أو عجز عن تحريك الأطراف'] },
    doThisNow: { en: 'DO NOT MOVE THE PERSON unless they are in immediate danger (fire, rising water, traffic). Hold their head steady and call Emergency Services.', ar: 'لا تحرك المصاب نهائياً إلا إذا كان في خطر فوري كالحريق. ثبّت رأسه واتصل بالإسعاف.' },
    steps: [
      { action: { en: 'Do NOT move unless life-threatening danger', ar: 'لا تحركه إلا لخطر داهم' }, detail: { en: 'Keep them flat in the exact position found.', ar: 'أبقه في مكانه تماماً.' } },
      { action: { en: 'Stabilize head & monitor breathing', ar: 'ثبّت الرأس وراقب التنفس' }, detail: { en: 'If not breathing, open airway using jaw-thrust (without tilting head) and start CPR.', ar: 'إذا توقف التنفس، افتح مجرى الهواء بدفع الفك دون إمالة الرأس وابدأ الإنعاش.' } }
    ],
    whatNotToDo: { en: ['NEVER drag or lift a suspected spinal injury victim by limbs or shoulders alone.'], ar: ['لا تسحب أو ترفع مصاب العمود الفقري أبداً.'] },
    whenToCall: { en: ['Call Emergency Services immediately.'], ar: ['اتصل بالإسعاف فوراً.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-crush-injuries',
    categoryId: 'F',
    title: { en: 'Crush Injuries', ar: 'إصابات السحق والانحصار' },
    summary: { en: 'Limb or body trapped under heavy debris, machinery, or vehicles — sudden release after >15 minutes can cause fatal shock.', ar: 'انحصار طرف أو جسم تحت أنقاض أو آلات ثقيلة — تحرير الضغط فجأة بعد أكثر من 15 دقيقة قد يسبب صدمة قاتلة.' },
    severity: 'critical',
    keywords: ['crush injury', 'trapped under', 'heavy object', 'سحق', 'انحصار'],
    warningSigns: { en: ['Body part pinned under heavy weight', 'Numbness, swelling, dark urine later'], ar: ['طرف محصور تحت ثقل كبير', 'تنميل وتورم'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. If trapped for >15 minutes, DO NOT lift the heavy weight off without paramedics ready (unless life-threatening fire/collapse).', ar: 'اتصل بالإسعاف فوراً. إذا مر أكثر من 15 دقيقة على الانحصار، لا ترفع الثقل فجأة قبل وصول المسعفين إلا لخطر حريق.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Report how long the person has been trapped.', ar: 'أبلغ عن مدة الانحصار.' } },
      { action: { en: 'If <15 min & safe: release weight', ar: 'إذا كان أقل من 15 دقيقة وآمناً: ارفع الثقل' }, detail: { en: 'Control any bleeding and treat for shock.', ar: 'أوقف النزيف وعالج الصدمة.' } },
      { action: { en: 'If >15 min: wait for rescue/EMS', ar: 'إذا كان أكثر من 15 دقيقة: انتظر الإسعاف' }, detail: { en: 'Reassure victim and keep them warm while EMS prepares IV fluids.', ar: 'طمئن المصاب ودفئه لحين وصول الفريق الطبي.' } }
    ],
    whatNotToDo: { en: ['Do NOT abruptly release a >15-minute crush without medical support ready (crush syndrome).'], ar: ['لا تحرر ضغطاً دام أكثر من 15 دقيقة فجأة دون استعداد طبي.'] },
    whenToCall: { en: ['Call Emergency Services immediately for all crush injuries.'], ar: ['اتصل بالإسعاف فوراً لجميع إصابات السحق.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-sports-injuries',
    categoryId: 'F',
    title: { en: 'Sports Injuries', ar: 'الإصابات الرياضية' },
    summary: { en: 'Acute muscle, tendon, joint, or impact injuries during athletics.', ar: 'إصابات العضلات والأوتار والمفاصل أو التصادم أثناء الرياضة.' },
    severity: 'moderate',
    keywords: ['sports injury', 'football injury', 'gym injury', 'إصابة رياضية', 'ملاعب'],
    warningSigns: { en: ['Sudden joint/muscle pain', 'Swelling or inability to continue playing'], ar: ['ألم مفاجئ بالمفصل أو العضلة', 'تورم أو عجز عن اللعب'] },
    doThisNow: { en: 'Stop playing immediately. Screen for concussion or fracture; if mild sprain/strain, apply Rest, wrapped Ice, Compression, and Elevation.', ar: 'توقف عن اللعب فوراً. افحص لاحتمال الارتجاج أو الكسر؛ وإذا كان التواءً خفيفاً طبق الراحة والكمادات الباردة.' },
    steps: [
      { action: { en: 'Stop play immediately', ar: 'أوقف اللعب فوراً' }, detail: { en: '"When in doubt, sit them out."', ar: 'عند الشك، أوقف اللاعب فوراً.' } },
      { action: { en: 'Apply wrapped cold pack', ar: 'كمادة باردة ملفوفة' }, detail: { en: '15–20 minutes.', ar: '15–20 دقيقة.' } },
      { action: { en: 'Elevate & monitor', ar: 'ارفع الطرف وراقب' }, detail: { en: 'Seek medical check if pain persists.', ar: 'راجع الطبيب إذا استمر الألم.' } }
    ],
    whatNotToDo: { en: ['Do NOT "play through" sharp joint pain or head impacts.'], ar: ['لا تكمل اللعب مع ألم حاد أو بعد ضربة رأس.'] },
    whenToCall: { en: ['Deformity, inability to bear weight, or any head/neck symptoms.'], ar: ['تشوه، عجز عن المشي، أو أي أعراض بالرأس أو الرقبة.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-severe-swelling',
    categoryId: 'F',
    title: { en: 'Severe Swelling After Injury', ar: 'التورم الشديد بعد الإصابة' },
    summary: { en: 'Rapid, tense swelling of a limb that can signal fracture, internal bleeding, or compartment syndrome.', ar: 'تورم سريع ومشدود في الطرف قد يشير لكسر أو نزيف داخلي أو متلازمة الحيز.' },
    severity: 'urgent',
    keywords: ['severe swelling', 'swollen limb', 'تورم شديد'],
    warningSigns: { en: ['Tight, shiny, rock-hard swelling', 'Severe pain out of proportion', 'Numbness or pale fingers/toes'], ar: ['تورم مشدود وصلب', 'ألم شديد غير متناسب', 'تنميل أو شحوب الأصابع'] },
    doThisNow: { en: 'Remove all rings, watches, and tight shoes/clothing immediately, elevate if unfractured, apply wrapped cold pack, and seek urgent medical care.', ar: 'انزع الخواتم والساعات والأحذية الضيقة فوراً، ضع كمادة باردة ملفوفة، واطلب رعاية طبية عاجلة.' },
    steps: [
      { action: { en: 'Remove constricting items', ar: 'انزع الأشياء الضيقة' }, detail: { en: 'Before swelling cuts off blood flow.', ar: 'قبل أن تقطع الدورة الدموية.' } },
      { action: { en: 'Immobilize & cool', ar: 'ثبّت وبرّد' }, detail: { en: 'Apply wrapped cold pack.', ar: 'ضع كمادة باردة ملفوفة.' } },
      { action: { en: 'Seek urgent ER care', ar: 'توجه للطوارئ' }, detail: { en: 'Especially if pain worsens or fingers tingle.', ar: 'خاصة إذا اشتد الألم أو حدث تنميل.' } }
    ],
    whatNotToDo: { en: ['Do NOT wrap tightly over rapidly expanding swelling.'], ar: ['لا تربط بشدة فوق تورم متزايد بسرعة.'] },
    whenToCall: { en: ['Numbness, cold pale limb, or unbearable escalating pain.'], ar: ['تنميل، برودة وشحوب الطرف، أو ألم متفاقم لا يُحتمل.'] },
    aftercare: ORTHO_AFTERCARE
  }),
  makeGuide({
    id: 'ortho-internal-bleeding',
    categoryId: 'F',
    title: { en: 'Suspected Internal Bleeding', ar: 'الاشتباه بالنزيف الداخلي' },
    summary: { en: 'Hidden blood loss inside the chest, abdomen, pelvis, or thigh after blunt trauma — life-threatening.', ar: 'فقدان دم خفي داخل الصدر أو البطن أو الحوض أو الفخذ بعد صدمة — مهدد للحياة.' },
    severity: 'critical',
    keywords: ['internal bleeding', 'abdominal trauma', 'coughing blood', 'نزيف داخلي'],
    warningSigns: { en: ['Hard, swollen, or tender abdomen', 'Pale, cold, clammy skin, rapid pulse, thirst, dizziness', 'Coughing or vomiting blood, or blood in urine/stool'], ar: ['بطن صلب أو منتفخ أو مؤلم', 'شحوب وبرودة الجلد، نبض سريع، عطش، دوخة', 'قيء دموي أو دم في البول/البراز'] },
    doThisNow: { en: 'Call Emergency Services IMMEDIATELY. Lay the person flat, keep them still and warm, and give NOTHING by mouth.', ar: 'اتصل بالإسعاف فوراً. أرح المصاب مستلقياً وساكناً ودافئاً، ولا تعطه أي شيء عن طريق الفم.' },
    steps: [
      { action: { en: 'Call Emergency Services', ar: 'اتصل بالإسعاف فوراً' }, detail: { en: 'Internal bleeding requires emergency hospital surgery/transfusions.', ar: 'النزيف الداخلي يحتاج مستشفى وجراحة عاجلة.' } },
      { action: { en: 'Lay flat & treat for shock', ar: 'استلقِ وعالج الصدمة' }, detail: { en: 'Cover with a blanket and monitor breathing.', ar: 'غطِّه ببطانية وراقب التنفس.' } }
    ],
    whatNotToDo: { en: ['NEVER give food, water, or painkillers (especially aspirin/ibuprofen).'], ar: ['لا تعطِ طعاماً أو ماءً أو مسكنات أبداً.'] },
    whenToCall: { en: ['Call Emergency Services immediately for any suspected internal bleeding.'], ar: ['اتصل بالإسعاف فوراً عند أي اشتباه بنزيف داخلي.'] },
    aftercare: ORTHO_AFTERCARE
  })
];
