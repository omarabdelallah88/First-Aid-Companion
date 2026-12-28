export const COUNTRIES = [
  {
    code: 'EG',
    name: { en: 'Egypt', ar: 'مصر' },
    flag: '🇪🇬',
    ambulance: '123',
    fire: '180',
    police: '122',
    poison: '+20224823314',
    poisonDisplay: '02-24823314 (Ain Shams Poison Center) / 123',
    notes: {
      en: 'Ambulance: 123 · Civil Protection (Fire): 180 · Police: 122. Verify local poison center availability.',
      ar: 'الإسعاف: 123 · الحماية المدنية (الإطفاء): 180 · الشرطة: 122. يُرجى التحقق من رقم مركز السموم المحلي.'
    }
  },
  {
    code: 'SA',
    name: { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
    flag: '🇸🇦',
    ambulance: '997',
    fire: '998',
    police: '999',
    poison: '937',
    poisonDisplay: '937 (MOH Health / Poison Advice)',
    notes: {
      en: 'Red Crescent Ambulance: 997 · Civil Defense: 998 · Unified Security (Riyadh/Makkah/Eastern): 911.',
      ar: 'الهلال الأحمر: 997 · الدفاع المدني: 998 · العمليات الموحدة: 911.'
    }
  },
  {
    code: 'AE',
    name: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' },
    flag: '🇦🇪',
    ambulance: '998',
    fire: '997',
    police: '999',
    poison: '800424',
    poisonDisplay: '800-424 (Poison & Drug Info)',
    notes: {
      en: 'Ambulance: 998 · Fire/Civil Defense: 997 · Police: 999.',
      ar: 'الإسعاف: 998 · الدفاع المدني: 997 · الشرطة: 999.'
    }
  },
  {
    code: 'GB',
    name: { en: 'United Kingdom', ar: 'المملكة المتحدة' },
    flag: '🇬🇧',
    ambulance: '999',
    fire: '999',
    police: '999',
    poison: '111',
    poisonDisplay: '111 (NHS Urgent Medical Advice)',
    notes: {
      en: 'Emergency Services: 999 or 112 · Non-emergency urgent medical advice: 111.',
      ar: 'الطوارئ: 999 أو 112 · الاستشارة الطبية العاجلة: 111.'
    }
  },
  {
    code: 'US',
    name: { en: 'United States', ar: 'الولايات المتحدة' },
    flag: '🇺🇸',
    ambulance: '911',
    fire: '911',
    police: '911',
    poison: '18002221222',
    poisonDisplay: '1-800-222-1222 (Poison Control)',
    notes: {
      en: 'Emergency Services: 911 · National Poison Control Center: 1-800-222-1222.',
      ar: 'الطوارئ: 911 · مركز مكافحة السموم: 1-800-222-1222.'
    }
  },
  {
    code: 'INT',
    name: { en: 'International / EU (112)', ar: 'دولي / الاتحاد الأوروبي (112)' },
    flag: '🌍',
    ambulance: '112',
    fire: '112',
    police: '112',
    poison: '112',
    poisonDisplay: '112 (Ask for Poison Control)',
    notes: {
      en: '112 is the standard emergency number across the EU and many GSM mobile networks worldwide.',
      ar: '112 هو رقم الطوارئ الموحد في الاتحاد الأوروبي ومعظم شبكات الهاتف المحمول.'
    }
  }
];

export function getCountryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || COUNTRIES[0];
}
