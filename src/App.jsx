import React, { useState, useEffect } from 'react';
import {
  Home,
  BookOpen,
  PhoneCall,
  ShieldCheck,
  Bookmark,
  Globe,
  WifiOff,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ArrowLeft,
  ArrowRight,
  AlertTriangle,
  Clock
} from 'lucide-react';
import { UI_TEXT } from './data/translations';
import { CATEGORIES, QUICK_ACCESS_CARDS } from './data/categoriesMeta';
import { getCountryByCode } from './data/countries';
import { GUIDES_BY_ID, getGuidesByCategory, ALL_GUIDES } from './data/guides';
import { storage } from './utils/storage';
import { CategoryIcon } from './components/Icons';
import { SearchBar } from './components/SearchBar';
import { GuideViewer } from './components/GuideViewer';
import { EmergencyMode } from './components/EmergencyMode';
import { PreventionView } from './components/PreventionView';
import { SavedAndSettingsView } from './components/SavedAndSettingsView';
import { CallConfirmModal } from './components/CallConfirmModal';

export default function App() {
  const [tab, setTab] = useState('home');
  const [lang, setLang] = useState(() => storage.getLang());
  const [countryCode, setCountryCode] = useState(() => storage.getCountry());
  const [textSize, setTextSize] = useState(() => storage.getTextSize());
  const [favorites, setFavorites] = useState(() => storage.getFavorites());
  const [recentIds, setRecentIds] = useState(() => storage.getRecent());
  const [downloadedCats, setDownloadedCats] = useState(() => storage.getDownloadedCats());
  const [iceContacts, setIceContacts] = useState(() => storage.getIceContacts());
  const [kitChecked, setKitChecked] = useState(() => storage.getKitChecked());

  const [selectedCategoryId, setSelectedCategoryId] = useState(null);
  const [selectedQuickGroup, setSelectedQuickGroup] = useState(null);
  const [selectedGuideId, setSelectedGuideId] = useState(null);
  const [emergencyGuideId, setEmergencyGuideId] = useState(null);
  const [callTarget, setCallTarget] = useState(null);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isStandalone, setIsStandalone] = useState(() =>
    typeof window !== 'undefined' &&
    (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true)
  );

  const t = UI_TEXT[lang];
  const country = getCountryByCode(countryCode);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    storage.setLang(lang);
  }, [lang]);

  useEffect(() => {
    storage.setCountry(countryCode);
  }, [countryCode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-size', textSize);
    storage.setTextSize(textSize);
  }, [textSize]);

  useEffect(() => {
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onBeforeInstall = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    const onAppInstalled = () => {
      setDeferredPrompt(null);
      setIsStandalone(true);
    };
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('appinstalled', onAppInstalled);
    };
  }, []);

  function openGuide(guideId) {
    if (!GUIDES_BY_ID[guideId]) return;
    setSelectedGuideId(guideId);
    setRecentIds((prev) => {
      const updated = [guideId, ...prev.filter((id) => id !== guideId)].slice(0, 6);
      storage.setRecent(updated);
      return updated;
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openEmergencyMode(guideId = null) {
    setEmergencyGuideId(guideId);
    setSelectedGuideId(null);
    setTab('emergency');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function toggleFavorite(guideId) {
    setFavorites((prev) => {
      const updated = prev.includes(guideId) ? prev.filter((id) => id !== guideId) : [guideId, ...prev];
      storage.setFavorites(updated);
      return updated;
    });
  }

  function toggleDownloadCat(catId) {
    setDownloadedCats((prev) => {
      const updated = prev.includes(catId) ? prev.filter((id) => id !== catId) : [...prev, catId];
      storage.setDownloadedCats(updated);
      return updated;
    });
  }

  function addIceContact(contact) {
    setIceContacts((prev) => {
      const updated = [...prev, contact];
      storage.setIceContacts(updated);
      return updated;
    });
  }

  function removeIceContact(id) {
    setIceContacts((prev) => {
      const updated = prev.filter((c) => c.id !== id);
      storage.setIceContacts(updated);
      return updated;
    });
  }

  function toggleKitItem(itemId) {
    setKitChecked((prev) => {
      const updated = { ...prev, [itemId]: !prev[itemId] };
      storage.setKitChecked(updated);
      return updated;
    });
  }

  function openQuickCard(card) {
    if (card.categoryId) {
      setSelectedGuideId(null);
      setSelectedQuickGroup(null);
      setSelectedCategoryId(card.categoryId);
      setTab('first-aid');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (card.guideIds) {
      setSelectedGuideId(null);
      setSelectedCategoryId(null);
      setSelectedQuickGroup(card);
      setTab('first-aid');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (card.guideId) {
      openGuide(card.guideId);
    }
  }

  function navigateTab(nextTab) {
    setTab(nextTab);
    setSelectedGuideId(null);
    if (nextTab !== 'first-aid') {
      setSelectedCategoryId(null);
      setSelectedQuickGroup(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const activeGuide = selectedGuideId ? GUIDES_BY_ID[selectedGuideId] : null;
  const activeCategory = selectedCategoryId ? CATEGORIES.find((c) => c.id === selectedCategoryId) : null;

  return (
    <div className="app-shell">
      {/* Persistent Top Header */}
      <header className="app-header">
        <div className="app-header-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => navigateTab('home')}
            aria-label={t.appName}
          >
            <div className="brand-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M9 3H15V9H21V15H15V21H9V15H3V9H9V3Z" fill="#D71920" />
              </svg>
            </div>
            <div style={{ textAlign: 'start' }}>
              <div className="brand-title">{t.appName}</div>
              <div className="brand-subtitle">{t.appTagline}</div>
            </div>
          </button>

          <div className="header-actions">
            <button
              type="button"
              className="header-pill-btn"
              onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
              aria-label="Switch language"
            >
              <Globe size={15} />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>

            <button
              type="button"
              className="header-pill-btn"
              onClick={() => navigateTab('saved')}
              aria-label="Country emergency number"
            >
              <span>{country.flag} {country.ambulance}</span>
            </button>

            <button
              type="button"
              className="header-sos-btn"
              onClick={() => openEmergencyMode(selectedGuideId)}
              aria-label={t.emergencyHelp}
            >
              <PhoneCall size={16} />
              <span>{t.sos}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Offline Status Strip */}
      {!isOnline && (
        <div style={{ background: '#F2A900', color: '#202A33', padding: '6px 16px', fontSize: '0.84rem', fontWeight: 700, textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <WifiOff size={16} />
          <span>{t.offlineReady} — {downloadedCats.length}/14</span>
        </div>
      )}

      {/* Main Content */}
      <main className="app-main">
        {activeGuide ? (
          <GuideViewer
            guide={activeGuide}
            lang={lang}
            country={country}
            isFavorite={favorites.includes(activeGuide.id)}
            onToggleFavorite={toggleFavorite}
            onBack={() => setSelectedGuideId(null)}
            onRequestCall={setCallTarget}
            onOpenEmergencyMode={openEmergencyMode}
          />
        ) : tab === 'home' ? (
          <div>
            <SearchBar
              lang={lang}
              onSelectGuide={openGuide}
              offlineOnly={!isOnline}
              downloadedCategories={downloadedCats}
            />

            {/* Prominent Emergency Assistance Banner */}
            <div className="sos-hero-banner">
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.08rem', marginBottom: '2px' }}>
                  {t.emergencyHelp} · {country.flag} {country.ambulance}
                </div>
                <div style={{ fontSize: '0.84rem', opacity: 0.94 }}>
                  {country.notes[lang]}
                </div>
              </div>
              <button
                type="button"
                className="sos-hero-btn"
                onClick={() => openEmergencyMode(null)}
              >
                <PhoneCall size={18} />
                {t.sos}
              </button>
            </div>

            {/* I NEED HELP NOW */}
            <div className="section-header">
              <h1 className="section-title">
                <AlertTriangle size={20} color="#D71920" />
                {t.iNeedHelpNow}
              </h1>
            </div>

            <div className="quick-grid">
              {QUICK_ACCESS_CARDS.map((card) => {
                const count = card.categoryId
                  ? getGuidesByCategory(card.categoryId).length
                  : card.guideIds
                    ? card.guideIds.length
                    : null;
                return (
                  <button
                    key={card.id}
                    type="button"
                    className="quick-card"
                    onClick={() => openQuickCard(card)}
                  >
                    <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                      <div className={`quick-card-icon ${card.critical ? 'critical' : ''}`}>
                        <CategoryIcon name={card.icon} size={22} />
                      </div>
                      {count && (
                        <span className="chip" style={{ fontSize: '0.72rem', padding: '2px 8px' }}>
                          {count} {t.guidesCount}
                        </span>
                      )}
                    </div>
                    <div className="quick-card-title">{card.title[lang]}</div>
                  </button>
                );
              })}
            </div>

            {/* Recently Accessed Guides */}
            {recentIds.length > 0 && (
              <div>
                <div className="section-header">
                  <h2 className="section-title">
                    <Clock size={18} />
                    {t.recentlyAccessed}
                  </h2>
                </div>
                <div style={{ display: 'grid', gap: '8px' }}>
                  {recentIds.slice(0, 4).map((id) => {
                    const g = GUIDES_BY_ID[id];
                    if (!g) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        className="card"
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', textAlign: 'start', padding: '12px 14px' }}
                        onClick={() => openGuide(id)}
                      >
                        <span style={{ fontWeight: 700, color: '#142B45' }}>{g.title[lang]}</span>
                        {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Essential Emergency Information */}
            <div className="section-header">
              <h2 className="section-title">
                <ShieldCheck size={18} color="#16865B" />
                {t.essentialInfo}
              </h2>
            </div>

            <div className="card" style={{ display: 'grid', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                <span className="status-safe-badge">
                  <CheckCircle2 size={14} />
                  {t.offlineReady} ({ALL_GUIDES.length} {t.guidesCount})
                </span>
                <span style={{ fontSize: '0.82rem', color: '#697586', fontWeight: 600 }}>
                  AHA 2025 · IFRC · WHO · NHS
                </span>
              </div>
              <div style={{ fontSize: '0.88rem', color: '#202A33' }}>{t.offlineDesc}</div>
              {!isStandalone && (
                <div style={{ background: '#F3F5F7', padding: '10px 12px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <div style={{ fontSize: '0.82rem', color: '#142B45', fontWeight: 600 }}>
                    {lang === 'ar'
                      ? 'يمكنك تثبيت التطبيق للعمل بدون إنترنت: على iOS اضغط مشاركة ← إضافة للشاشة الرئيسية.'
                      : 'Install on your phone for offline use: on iOS Safari tap Share → Add to Home Screen.'}
                  </div>
                  {deferredPrompt && (
                    <button
                      type="button"
                      className="btn-primary"
                      style={{ minHeight: '38px', padding: '6px 14px', fontSize: '0.82rem' }}
                      onClick={async () => {
                        deferredPrompt.prompt();
                        await deferredPrompt.userChoice;
                        setDeferredPrompt(null);
                      }}
                    >
                      {lang === 'ar' ? 'تثبيت التطبيق' : 'Install App'}
                    </button>
                  )}
                </div>
              )}
              <div style={{ fontSize: '0.82rem', color: '#697586', borderTop: '1px solid #F3F5F7', paddingTop: '8px' }}>
                {t.disclaimer}
              </div>
            </div>
          </div>
        ) : tab === 'first-aid' ? (
          <div>
            <SearchBar
              lang={lang}
              onSelectGuide={openGuide}
              offlineOnly={!isOnline}
              downloadedCategories={downloadedCats}
            />

            {selectedQuickGroup ? (
              <div>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ minHeight: '42px', padding: '8px 12px', marginBottom: '12px' }}
                  onClick={() => {
                    setSelectedQuickGroup(null);
                    setTab('home');
                  }}
                >
                  {lang === 'ar' ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
                  {t.navHome}
                </button>

                <div className="card" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#FDF2F2', color: '#D71920', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CategoryIcon name={selectedQuickGroup.icon} size={24} />
                  </div>
                  <div>
                    <h1 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 800, color: '#142B45' }}>
                      {selectedQuickGroup.title[lang]}
                    </h1>
                    <div style={{ fontSize: '0.86rem', color: '#697586' }}>
                      {selectedQuickGroup.guideIds.length} {t.guidesCount}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: '8px' }}>
                  {selectedQuickGroup.guideIds.map((id) => {
                    const guide = GUIDES_BY_ID[id];
                    if (!guide) return null;
                    return (
                      <button
                        key={guide.id}
                        type="button"
                        className="card"
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', textAlign: 'start', padding: '14px' }}
                        onClick={() => openGuide(guide.id)}
                      >
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 700, color: '#142B45', fontSize: '0.98rem' }}>
                            {guide.title[lang]}
                          </div>
                          <div style={{ fontSize: '0.82rem', color: '#697586', marginTop: '2px' }}>
                            {guide.summary[lang]}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                          <span className={`severity-badge severity-${guide.severity}`}>
                            {t.severity[guide.severity]}
                          </span>
                          {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : !activeCategory ? (
              <div>
                <h1 style={{ margin: '0 0 12px', fontSize: '1.3rem', fontWeight: 800, color: '#142B45' }}>
                  {t.allCategories}
                </h1>
                <div style={{ display: 'grid', gap: '10px' }}>
                  {CATEGORIES.map((cat) => {
                    const count = getGuidesByCategory(cat.id).length;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        className="card"
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', textAlign: 'start' }}
                        onClick={() => setSelectedCategoryId(cat.id)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                          <div style={{ width: '44px', height: '44px', borderRadius: '10px', background: '#F3F5F7', color: cat.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                            <CategoryIcon name={cat.icon} size={22} />
                          </div>
                          <div style={{ minWidth: 0 }}>
                            <div style={{ fontWeight: 800, color: '#142B45', fontSize: '1rem' }}>
                              {cat.id}. {cat.title[lang]}
                            </div>
                            <div style={{ fontSize: '0.82rem', color: '#697586', marginTop: '2px' }}>
                              {cat.description[lang]}
                            </div>
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexShrink: 0 }}>
                          <span className="chip">{count}</span>
                          {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ minHeight: '42px', padding: '8px 12px', marginBottom: '12px' }}
                  onClick={() => setSelectedCategoryId(null)}
                >
                  {lang === 'ar' ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
                  {t.allCategories}
                </button>

                <div className="card" style={{ marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: '#F3F5F7', color: activeCategory.color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CategoryIcon name={activeCategory.icon} size={24} />
                  </div>
                  <div>
                    <h1 style={{ margin: 0, fontSize: '1.22rem', fontWeight: 800, color: '#142B45' }}>
                      {activeCategory.title[lang]}
                    </h1>
                    <div style={{ fontSize: '0.86rem', color: '#697586' }}>
                      {activeCategory.description[lang]}
                    </div>
                  </div>
                </div>

                <div style={{ display: 'grid', gap: '8px' }}>
                  {getGuidesByCategory(activeCategory.id).map((guide) => (
                    <button
                      key={guide.id}
                      type="button"
                      className="card"
                      style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '12px', textAlign: 'start', padding: '14px' }}
                      onClick={() => openGuide(guide.id)}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, color: '#142B45', fontSize: '0.98rem' }}>
                          {guide.title[lang]}
                        </div>
                        <div style={{ fontSize: '0.82rem', color: '#697586', marginTop: '2px' }}>
                          {guide.summary[lang]}
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                        <span className={`severity-badge severity-${guide.severity}`}>
                          {t.severity[guide.severity]}
                        </span>
                        {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : tab === 'emergency' ? (
          <EmergencyMode
            lang={lang}
            country={country}
            activeGuideId={emergencyGuideId}
            iceContacts={iceContacts}
            onRequestCall={setCallTarget}
            onOpenGuide={openGuide}
            onReturnNormal={() => navigateTab('home')}
          />
        ) : tab === 'prevention' ? (
          <PreventionView
            lang={lang}
            kitChecked={kitChecked}
            onToggleKitItem={toggleKitItem}
          />
        ) : (
          <SavedAndSettingsView
            lang={lang}
            setLang={setLang}
            countryCode={countryCode}
            setCountryCode={setCountryCode}
            textSize={textSize}
            setTextSize={setTextSize}
            favorites={favorites}
            recentIds={recentIds}
            downloadedCats={downloadedCats}
            onToggleDownloadCat={toggleDownloadCat}
            iceContacts={iceContacts}
            onAddIceContact={addIceContact}
            onRemoveIceContact={removeIceContact}
            onOpenGuide={openGuide}
          />
        )}
      </main>

      {/* Persistent Bottom Navigation Bar */}
      <nav className="bottom-nav" aria-label="Primary navigation">
        <div className="bottom-nav-inner">
          <button
            type="button"
            className={`bottom-nav-item ${tab === 'home' && !activeGuide ? 'active' : ''}`}
            onClick={() => navigateTab('home')}
          >
            <Home size={22} />
            <span>{t.navHome}</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-item ${tab === 'first-aid' && !activeGuide ? 'active' : ''}`}
            onClick={() => navigateTab('first-aid')}
          >
            <BookOpen size={22} />
            <span>{t.navFirstAid}</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-item nav-emergency ${tab === 'emergency' && !activeGuide ? 'active' : ''}`}
            onClick={() => openEmergencyMode(selectedGuideId)}
          >
            <PhoneCall size={22} />
            <span>{t.navEmergency}</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-item ${tab === 'prevention' && !activeGuide ? 'active' : ''}`}
            onClick={() => navigateTab('prevention')}
          >
            <ShieldCheck size={22} />
            <span>{t.navPrevention}</span>
          </button>

          <button
            type="button"
            className={`bottom-nav-item ${tab === 'saved' && !activeGuide ? 'active' : ''}`}
            onClick={() => navigateTab('saved')}
          >
            <Bookmark size={22} />
            <span>{t.navSaved}</span>
          </button>
        </div>
      </nav>

      {/* Intentional Emergency Call Confirmation Modal */}
      <CallConfirmModal target={callTarget} lang={lang} onClose={() => setCallTarget(null)} />
    </div>
  );
}
