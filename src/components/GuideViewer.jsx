import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Star,
  Volume2,
  VolumeX,
  AlertTriangle,
  AlertCircle,
  Info,
  PhoneCall,
  CheckCircle2,
  ShieldCheck,
  Ban,
  ListChecks,
  ChevronRight,
  ChevronLeft
} from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { CATEGORIES } from '../data/categoriesMeta';
import { CategoryIcon, StepIllustration } from './Icons';

export function GuideViewer({
  guide,
  lang,
  country,
  isFavorite,
  onToggleFavorite,
  onBack,
  onRequestCall,
  onOpenEmergencyMode
}) {
  const [screen, setScreen] = useState(2); // Start on First Actions / Identify? Wait: let's start on Screen 1 or 2? Let's show Screen 1 with DO THIS NOW banner or default to Screen 2? Actually let's start on Screen 1 with a compact header AND an immediate "DO THIS NOW" preview, OR start on Screen 1 and allow 1-tap to all 6 screens. Better yet: on Screen 1 (Identify), show Severity + Warning Signs + immediate jump to DO THIS NOW, and let's make Screen 2 ("DO THIS NOW") also visible right on Screen 1 or as Screen 2 tab! Let's start on Screen 2 if critical? No, Screen 1 is Identify, let's include a compact "DO THIS NOW" banner at top of Screen 1 too so it's ALWAYS visible without scrolling!
  const [stepIdx, setStepIdx] = useState(0);
  const [viewAllSteps, setViewAllSteps] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const t = UI_TEXT[lang];
  const cat = CATEGORIES.find((c) => c.id === guide.categoryId);

  useEffect(() => {
    setScreen(1);
    setStepIdx(0);
    setViewAllSteps(false);
    stopSpeech();
    return () => stopSpeech();
  }, [guide.id]);

  function stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeaking(false);
  }

  function speakText(text) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    if (speaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  }

  const renderSeverityBadge = (sev) => {
    if (sev === 'critical') {
      return (
        <span className="severity-badge severity-critical">
          <AlertTriangle size={15} aria-hidden="true" />
          {t.severity.critical}
        </span>
      );
    }
    if (sev === 'urgent') {
      return (
        <span className="severity-badge severity-urgent">
          <AlertCircle size={15} aria-hidden="true" />
          {t.severity.urgent}
        </span>
      );
    }
    return (
      <span className="severity-badge severity-moderate">
        <Info size={15} aria-hidden="true" />
        {t.severity.moderate}
      </span>
    );
  };

  const screens = [
    { id: 1, label: t.screen1 },
    { id: 2, label: t.screen2 },
    { id: 3, label: t.screen3 },
    { id: 4, label: t.screen4 },
    { id: 5, label: t.screen5 },
    { id: 6, label: t.screen6 }
  ];

  const currentStep = guide.steps[stepIdx] || guide.steps[0];
  const ageLabels = {
    all: { en: 'All Ages', ar: 'جميع الأعمار' },
    adult: { en: 'Adult', ar: 'بالغين' },
    child: { en: 'Child (1–8 yrs)', ar: 'أطفال (1–8 سنوات)' },
    infant: { en: 'Infant (<1 yr)', ar: 'رضع (< سنة)' },
    pregnancy: { en: 'Pregnancy', ar: 'الحمل' }
  };

  return (
    <article aria-label={guide.title[lang]}>
      {/* Top Action Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
        <button type="button" className="btn-secondary" style={{ minHeight: '42px', padding: '8px 12px' }} onClick={onBack}>
          {lang === 'ar' ? <ArrowRight size={18} /> : <ArrowLeft size={18} />}
          {t.back}
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn-secondary"
            style={{ minHeight: '42px', padding: '8px 12px' }}
            onClick={() => onToggleFavorite(guide.id)}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? 'Remove from saved guides' : 'Save guide'}
          >
            <Star size={18} fill={isFavorite ? '#F2A900' : 'none'} color={isFavorite ? '#F2A900' : '#142B45'} />
          </button>
          <button
            type="button"
            className="btn-emergency"
            style={{ minHeight: '42px', padding: '8px 14px', fontSize: '0.85rem' }}
            onClick={() => onOpenEmergencyMode(guide.id)}
          >
            <PhoneCall size={16} />
            {t.sos}
          </button>
        </div>
      </div>

      {/* Guide Header */}
      <div className="card" style={{ marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
          {renderSeverityBadge(guide.severity)}
          <span className="chip">{ageLabels[guide.ageGroup]?.[lang] || ageLabels.all[lang]}</span>
          {cat && (
            <span className="chip">
              <CategoryIcon name={cat.icon} size={14} />
              {cat.title[lang]}
            </span>
          )}
        </div>

        <h1 style={{ margin: '0 0 6px', fontSize: '1.35rem', fontWeight: 800, color: '#142B45', lineHeight: 1.25 }}>
          {guide.title[lang]}
        </h1>
        <p style={{ margin: 0, color: '#697586', fontSize: '0.94rem' }}>{guide.summary[lang]}</p>
      </div>

      {/* 6-Screen Navigation Tabs */}
      <div className="guide-screen-tabs" role="tablist" aria-label="Guide sections">
        {screens.map((s) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={screen === s.id}
            className={`guide-screen-tab ${screen === s.id ? 'active' : ''}`}
            onClick={() => setScreen(s.id)}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* SCREEN 1: IDENTIFY THE SITUATION */}
      {screen === 1 && (
        <section aria-label={t.screen1}>
          {/* Immediate DO THIS NOW callout visible without scrolling */}
          <div className="do-this-now-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
              <span className="do-this-now-label" style={{ marginBottom: 0 }}>
                <AlertTriangle size={14} />
                {t.doThisNow}
              </span>
              <button
                type="button"
                onClick={() => speakText(guide.doThisNow[lang])}
                style={{ color: '#DFFF00', fontWeight: 700, fontSize: '0.82rem', display: 'inline-flex', alignItems: 'center', gap: '5px', minHeight: '36px' }}
              >
                {speaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                {speaking ? t.stopReading : t.readAloud}
              </button>
            </div>
            <p className="do-this-now-text" style={{ fontSize: '1.1rem' }}>{guide.doThisNow[lang]}</p>
          </div>

          <div className="card" style={{ marginBottom: '12px' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', color: '#142B45', fontWeight: 800 }}>
              {t.criticalWarningSigns}
            </h2>
            <ul style={{ margin: 0, paddingInlineStart: '20px', display: 'grid', gap: '8px' }}>
              {guide.warningSigns[lang].map((w, i) => (
                <li key={i} style={{ fontWeight: 600, color: '#202A33' }}>{w}</li>
              ))}
            </ul>
          </div>

          {/* Medical Review Metadata */}
          <div className="card" style={{ background: '#F3F5F7', fontSize: '0.84rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
              <span className="status-safe-badge">
                <ShieldCheck size={14} />
                {t.medicalReviewStatus}: {t.reviewed}
              </span>
              <span style={{ color: '#697586', fontWeight: 600 }}>
                {t.reviewDate}: {guide.review.reviewedDate}
              </span>
            </div>
            <div style={{ color: '#202A33', fontWeight: 600 }}>
              {t.guidelineSource}: {guide.review.guidelineVersion}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '14px' }}>
            <button type="button" className="btn-primary" onClick={() => setScreen(2)}>
              {t.screen2}
              {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>
        </section>
      )}

      {/* SCREEN 2: FIRST ACTIONS (DO THIS NOW) */}
      {screen === 2 && (
        <section aria-label={t.screen2}>
          <div className="do-this-now-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
              <span className="do-this-now-label" style={{ marginBottom: 0 }}>
                <AlertTriangle size={15} />
                {t.doThisNow}
              </span>
              <button
                type="button"
                onClick={() => speakText(guide.doThisNow[lang])}
                style={{ color: '#DFFF00', fontWeight: 700, fontSize: '0.86rem', display: 'inline-flex', alignItems: 'center', gap: '6px', minHeight: '40px' }}
              >
                {speaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
                {speaking ? t.stopReading : t.readAloud}
              </button>
            </div>
            <p className="do-this-now-text">{guide.doThisNow[lang]}</p>
          </div>

          {guide.severity === 'critical' && (
            <button
              type="button"
              className="btn-emergency"
              style={{ width: '100%', marginBottom: '14px' }}
              onClick={() => onRequestCall({ label: `${t.callAmbulance} (${country.name[lang]})`, number: country.ambulance })}
            >
              <PhoneCall size={20} />
              {t.callAmbulance}: {country.ambulance}
            </button>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '12px' }}>
            <button type="button" className="btn-secondary" onClick={() => setScreen(1)}>
              {t.screen1}
            </button>
            <button type="button" className="btn-primary" onClick={() => setScreen(3)}>
              {t.screen3}
              {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>
        </section>
      )}

      {/* SCREEN 3: STEP-BY-STEP INSTRUCTIONS */}
      {screen === 3 && (
        <section aria-label={t.screen3}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
            <span style={{ fontWeight: 800, color: '#142B45', fontSize: '0.92rem' }}>
              {t.stepOf} {stepIdx + 1} {t.of} {guide.steps.length}
            </span>
            <button
              type="button"
              className="btn-secondary"
              style={{ minHeight: '38px', padding: '6px 12px', fontSize: '0.82rem' }}
              onClick={() => setViewAllSteps((v) => !v)}
            >
              <ListChecks size={16} />
              {viewAllSteps ? t.stepperView : t.viewAllSteps}
            </button>
          </div>

          {/* Progress Bar */}
          {!viewAllSteps && (
            <div style={{ height: '8px', background: '#DCE2E8', borderRadius: '999px', overflow: 'hidden', marginBottom: '14px' }}>
              <div
                style={{
                  height: '100%',
                  width: `${((stepIdx + 1) / guide.steps.length) * 100}%`,
                  background: '#16865B',
                  transition: 'width 0.2s ease'
                }}
              />
            </div>
          )}

          {!viewAllSteps && currentStep ? (
            <div className="card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
                <span className="chip" style={{ background: '#142B45', color: '#FFFFFF', border: 'none' }}>
                  {t.stepOf} {stepIdx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => speakText(`${currentStep.action[lang]}. ${currentStep.detail[lang]}`)}
                  style={{ color: '#142B45', fontWeight: 700, fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: '5px', minHeight: '38px' }}
                >
                  {speaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
                  {speaking ? t.stopReading : t.readAloud}
                </button>
              </div>

              <h2 style={{ margin: '0 0 8px', fontSize: '1.22rem', fontWeight: 800, color: '#142B45' }}>
                {currentStep.action[lang]}
              </h2>
              <p style={{ margin: 0, fontSize: '1.02rem', color: '#202A33' }}>
                {currentStep.detail[lang]}
              </p>

              <StepIllustration type={currentStep.illustration} />

              <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
                <button
                  type="button"
                  className="btn-secondary"
                  style={{ flex: 1 }}
                  disabled={stepIdx === 0}
                  onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                >
                  {t.prevStep}
                </button>
                {stepIdx < guide.steps.length - 1 ? (
                  <button
                    type="button"
                    className="btn-primary"
                    style={{ flex: 2 }}
                    onClick={() => setStepIdx((i) => Math.min(guide.steps.length - 1, i + 1))}
                  >
                    {t.nextStep}
                    {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                  </button>
                ) : (
                  <button type="button" className="btn-primary" style={{ flex: 2, background: '#16865B' }} onClick={() => setScreen(4)}>
                    {t.screen4}
                    {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: '10px' }}>
              {guide.steps.map((st, idx) => (
                <div key={idx} className="card">
                  <div style={{ fontWeight: 800, color: '#142B45', marginBottom: '4px' }}>
                    {idx + 1}. {st.action[lang]}
                  </div>
                  <div style={{ color: '#202A33', fontSize: '0.94rem' }}>{st.detail[lang]}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* SCREEN 4: WHAT NOT TO DO */}
      {screen === 4 && (
        <section aria-label={t.screen4}>
          <div className="what-not-card">
            <h2 style={{ margin: '0 0 10px', fontSize: '1.1rem', fontWeight: 800, color: '#D71920', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Ban size={20} />
              {t.whatNotToDoTitle}
            </h2>
            <div>
              {guide.whatNotToDo[lang].map((item, idx) => (
                <div key={idx} className="what-not-item">
                  <Ban size={18} color="#D71920" style={{ flexShrink: 0, marginTop: '3px' }} aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', marginTop: '14px' }}>
            <button type="button" className="btn-secondary" onClick={() => setScreen(3)}>
              {t.screen3}
            </button>
            <button type="button" className="btn-primary" onClick={() => setScreen(5)}>
              {t.screen5}
              {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>
        </section>
      )}

      {/* SCREEN 5: WHEN TO CALL EMERGENCY SERVICES */}
      {screen === 5 && (
        <section aria-label={t.screen5}>
          <div className="card" style={{ borderColor: '#D71920', borderWidth: '2px', marginBottom: '14px' }}>
            <h2 style={{ margin: '0 0 10px', fontSize: '1.08rem', fontWeight: 800, color: '#D71920', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <PhoneCall size={20} />
              {t.whenToCallTitle}
            </h2>
            <ul style={{ margin: 0, paddingInlineStart: '20px', display: 'grid', gap: '8px' }}>
              {guide.whenToCall[lang].map((item, idx) => (
                <li key={idx} style={{ fontWeight: 600, color: '#202A33' }}>{item}</li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            className="btn-emergency"
            style={{ width: '100%', marginBottom: '12px' }}
            onClick={() => onRequestCall({ label: `${t.callAmbulance} (${country.name[lang]})`, number: country.ambulance })}
          >
            <PhoneCall size={20} />
            {t.callAmbulance}: {country.ambulance}
          </button>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px' }}>
            <button type="button" className="btn-secondary" onClick={() => setScreen(4)}>
              {t.screen4}
            </button>
            <button type="button" className="btn-primary" onClick={() => setScreen(6)}>
              {t.screen6}
              {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>
        </section>
      )}

      {/* SCREEN 6: AFTERCARE */}
      {screen === 6 && (
        <section aria-label={t.screen6}>
          <div className="card" style={{ display: 'grid', gap: '14px' }}>
            <h2 style={{ margin: 0, fontSize: '1.08rem', fontWeight: 800, color: '#142B45', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle2 size={20} color="#16865B" />
              {t.aftercareTitle}
            </h2>

            <div>
              <div style={{ fontWeight: 800, color: '#142B45', fontSize: '0.9rem', marginBottom: '3px' }}>{t.monitorLabel}</div>
              <div style={{ color: '#202A33' }}>{guide.aftercare.monitor[lang]}</div>
            </div>

            <div>
              <div style={{ fontWeight: 800, color: '#D71920', fontSize: '0.9rem', marginBottom: '3px' }}>{t.complicationsLabel}</div>
              <div style={{ color: '#202A33' }}>{guide.aftercare.complications[lang]}</div>
            </div>

            <div>
              <div style={{ fontWeight: 800, color: '#142B45', fontSize: '0.9rem', marginBottom: '3px' }}>{t.evaluationLabel}</div>
              <div style={{ color: '#202A33' }}>{guide.aftercare.evaluation[lang]}</div>
            </div>

            <div style={{ background: '#F3F5F7', padding: '12px', borderRadius: '8px' }}>
              <div style={{ fontWeight: 800, color: '#142B45', fontSize: '0.9rem', marginBottom: '3px' }}>{t.tellRespondersLabel}</div>
              <div style={{ color: '#202A33' }}>{guide.aftercare.tellResponders[lang]}</div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-start', marginTop: '14px' }}>
            <button type="button" className="btn-secondary" onClick={() => setScreen(5)}>
              {t.screen5}
            </button>
          </div>
        </section>
      )}
    </article>
  );
}
