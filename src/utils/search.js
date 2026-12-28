import { ALL_GUIDES } from '../data/guides';

// Normalize Arabic characters for forgiving search
function normalizeText(str = '') {
  return str
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[\u064B-\u065F]/g, '')
    .replace(/[^\w\u0600-\u06FF\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Simple Levenshtein distance for typo tolerance on short words
function editDistance(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 99;
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

// High-priority intent rules matching natural phrasing in the prompt
const INTENT_BOOSTS = [
  { pattern: /(not breathing|stopped breathing|no breathing|لا يتنفس|توقف تنفس)/i, guideId: 'cardiac-arrest', boost: 120 },
  { pattern: /(hot oil|grease|frying|زيت ساخن|قلي)/i, guideId: 'burns-hot-oil-grease', boost: 110 },
  { pattern: /(melted|stuck cloth|shirt melted|ملابس ملتصقة|قميص منصهر|انصهار)/i, guideId: 'burns-clothing-melted', boost: 115 },
  { pattern: /(clothes on fire|caught fire|اشتعال ملابس|ملابس تحترق)/i, guideId: 'burns-clothing-fire', boost: 115 },
  { pattern: /(boiling water|hot water|scald|ماء مغلي|شاي ساخن)/i, guideId: 'burns-hot-water-scalds', boost: 105 },
  { pattern: /(electricity|electric shock|appliance shock|صعق|كهرباء)/i, guideId: 'env-domestic-electric-shock', boost: 110 },
  { pattern: /(child chok|kid chok|اختناق طفل|طفل يختنق)/i, guideId: 'choking-child', boost: 110 },
  { pattern: /(baby chok|infant chok|اختناق رضيع|رضيع يختنق)/i, guideId: 'choking-infant', boost: 115 },
  { pattern: /(tongue swell|throat swell|facial swell|تورم اللسان|تورم الحلق|تورم الوجه)/i, guideId: 'allergy-tongue-throat', boost: 110 },
  { pattern: /(pool|drown|غرق|مسبح)/i, guideId: 'env-drowning', boost: 105 },
  { pattern: /(snake|ثعبان|أفعى)/i, guideId: 'animal-snake-bites', boost: 110 },
  { pattern: /(carbon monoxide|gas heater|أول أكسيد الكربون|سخان غاز)/i, guideId: 'env-carbon-monoxide', boost: 115 },
  { pattern: /(pregnant.*bleed|bleed.*pregnan|نزيف.*حامل|حامل.*نزيف)/i, guideId: 'ob-severe-bleeding', boost: 120 },
  { pattern: /(stroke|face droop|slurred|سكتة|جلطة دماغية)/i, guideId: 'neuro-stroke', boost: 110 },
  { pattern: /(cleaning chemical|bleach|detergent|swallowed|منظف|كلور|فلاش)/i, guideId: 'poison-household-cleaners', boost: 105 }
];

export function searchGuides(rawQuery, { offlineOnly = false, downloadedCategories = null } = {}) {
  const query = normalizeText(rawQuery);
  if (!query) return [];

  const tokens = query.split(' ').filter((t) => t.length >= 2);
  const pool = offlineOnly && downloadedCategories
    ? ALL_GUIDES.filter((g) => downloadedCategories.includes(g.categoryId))
    : ALL_GUIDES;

  const scored = pool.map((guide) => {
    let score = 0;
    const titleEn = normalizeText(guide.title.en);
    const titleAr = normalizeText(guide.title.ar);
    const summaryEn = normalizeText(guide.summary.en);
    const summaryAr = normalizeText(guide.summary.ar);
    const keywordsNorm = guide.keywords.map(normalizeText);

    // Direct phrase match
    if (titleEn.includes(query) || titleAr.includes(query)) score += 90;
    if (keywordsNorm.some((k) => k.includes(query) || query.includes(k))) score += 75;

    // Intent boosts
    for (const rule of INTENT_BOOSTS) {
      if (rule.guideId === guide.id && rule.pattern.test(rawQuery)) {
        score += rule.boost;
      }
    }

    // Token + fuzzy matching
    const haystackWords = `${titleEn} ${titleAr} ${keywordsNorm.join(' ')}`.split(' ');
    for (const token of tokens) {
      if (titleEn.includes(token) || titleAr.includes(token)) {
        score += 30;
      } else if (keywordsNorm.some((k) => k.includes(token))) {
        score += 24;
      } else if (summaryEn.includes(token) || summaryAr.includes(token)) {
        score += 10;
      } else if (token.length >= 4) {
        const fuzzy = haystackWords.some((w) => w.length >= 4 && editDistance(token, w) <= 1);
        if (fuzzy) score += 16;
      }
    }

    // Prioritize critical life-threatening guides slightly on ties
    if (score > 0 && guide.severity === 'critical') score += 5;

    return { guide, score };
  });

  return scored
    .filter((item) => item.score > 12)
    .sort((a, b) => b.score - a.score)
    .slice(0, 12)
    .map((item) => item.guide);
}
