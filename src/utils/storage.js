const STORAGE_KEYS = {
  LANG: 'fa_lang',
  COUNTRY: 'fa_country',
  TEXT_SIZE: 'fa_text_size',
  FAVORITES: 'fa_favorites',
  RECENT: 'fa_recent',
  DOWNLOADED_CATS: 'fa_downloaded_cats',
  ICE_CONTACTS: 'fa_ice_contacts',
  KIT_CHECKED: 'fa_kit_checked'
};

const DEFAULT_DOWNLOADED = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N'];

export function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors
  }
}

export const storage = {
  getLang: () => localStorage.getItem(STORAGE_KEYS.LANG) || 'en',
  setLang: (v) => localStorage.setItem(STORAGE_KEYS.LANG, v),

  getCountry: () => localStorage.getItem(STORAGE_KEYS.COUNTRY) || 'EG',
  setCountry: (v) => localStorage.setItem(STORAGE_KEYS.COUNTRY, v),

  getTextSize: () => localStorage.getItem(STORAGE_KEYS.TEXT_SIZE) || 'normal',
  setTextSize: (v) => localStorage.setItem(STORAGE_KEYS.TEXT_SIZE, v),

  getFavorites: () => loadJSON(STORAGE_KEYS.FAVORITES, []),
  setFavorites: (v) => saveJSON(STORAGE_KEYS.FAVORITES, v),

  getRecent: () => loadJSON(STORAGE_KEYS.RECENT, []),
  setRecent: (v) => saveJSON(STORAGE_KEYS.RECENT, v),

  getDownloadedCats: () => loadJSON(STORAGE_KEYS.DOWNLOADED_CATS, DEFAULT_DOWNLOADED),
  setDownloadedCats: (v) => saveJSON(STORAGE_KEYS.DOWNLOADED_CATS, v),

  getIceContacts: () => loadJSON(STORAGE_KEYS.ICE_CONTACTS, []),
  setIceContacts: (v) => saveJSON(STORAGE_KEYS.ICE_CONTACTS, v),

  getKitChecked: () => loadJSON(STORAGE_KEYS.KIT_CHECKED, {}),
  setKitChecked: (v) => saveJSON(STORAGE_KEYS.KIT_CHECKED, v)
};
