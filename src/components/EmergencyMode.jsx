import React, { useState } from 'react';
import {
  PhoneCall,
  MapPin,
  Share2,
  HeartPulse,
  ShieldAlert,
  ArrowLeft,
  ArrowRight,
  Flame,
  AlertOctagon,
  UserCheck
} from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { GUIDES_BY_ID } from '../data/guides';

export function EmergencyMode({
  lang,
  country,
  activeGuideId,
  iceContacts,
  onRequestCall,
  onOpenGuide,
  onReturnNormal
}) {
  const [locStatus, setLocStatus] = useState('');
  const [coords, setCoords] = useState(null);
  const t = UI_TEXT[lang];
  const activeGuide = activeGuideId ? GUIDES_BY_ID[activeGuideId] : null;

  function handleGetLocation() {
    if (!navigator.geolocation) {
      setLocStatus(t.locationDenied);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lng = pos.coords.longitude.toFixed(5);
        setCoords({ lat, lng });
        const text = `${lat}, ${lng}`;
        setLocStatus(`${t.locationCopied} ${text}`);
        if (navigator.clipboard) {
          navigator.clipboard.writeText(`https://maps.google.com/?q=${lat},${lng}`).catch(() => {});
        }
      },
      () => {
        setLocStatus(t.locationDenied);
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  const nearestErUrl = coords
    ? `https://www.google.com/maps/search/emergency+hospital/@${coords.lat},${coords.lng},14z`
    : 'https://www.google.com/maps/search/nearest+emergency+hospital';

  return (
    <div className="emergency-mode-surface" aria-label={t.emergencyModeTitle}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px', marginBottom: '14px' }}>
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: '#DFFF00', color: '#142B45', padding: '4px 10px', borderRadius: '6px', fontWeight: 800, fontSize: '0.82rem', marginBottom: '6px' }}>
            <ShieldAlert size={16} />
            {t.emergencyModeTitle}
          </div>
          <div style={{ color: '#C7D4E2', fontSize: '0.86rem' }}>{t.emergencyModeSub}</div>
        </div>

        <button
          type="button"
          onClick={onReturnNormal}
          style={{
            minHeight: '44px',
            padding: '8px 14px',
            borderRadius: '8px',
            background: 'rgba(255,255,255,0.14)',
            color: '#FFFFFF',
            fontWeight: 700,
            border: '1px solid rgba(255,255,255,0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          {lang === 'ar' ? <ArrowRight size={16} /> : <ArrowLeft size={16} />}
          {t.returnNormal}
        </button>
      </div>

      {/* Active Guide Immediate Summary if launched from a guide */}
      {activeGuide && (
        <div style={{ background: '#142B45', border: '2px solid #DFFF00', borderRadius: '12px', padding: '14px', marginBottom: '16px' }}>
          <div style={{ fontWeight: 800, color: '#DFFF00', fontSize: '0.82rem', marginBottom: '4px' }}>
            {activeGuide.title[lang]}
          </div>
          <div style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '8px' }}>
            {activeGuide.doThisNow[lang]}
          </div>
          <button
            type="button"
            onClick={() => onOpenGuide(activeGuide.id)}
            style={{ color: '#DFFF00', fontWeight: 700, textDecoration: 'underline', fontSize: '0.88rem' }}
          >
            {t.screen3} →
          </button>
        </div>
      )}

      {/* Primary Emergency Call Actions (Require explicit confirmation modal) */}
      <div style={{ display: 'grid', gap: '10px', marginBottom: '16px' }}>
        <button
          type="button"
          className="btn-emergency"
          style={{ width: '100%', fontSize: '1.1rem', minHeight: '60px', border: '2px solid #FFFFFF' }}
          onClick={() => onRequestCall({ label: `${t.callAmbulance} (${country.name[lang]})`, number: country.ambulance })}
        >
          <PhoneCall size={22} />
          {t.callAmbulance}: {country.ambulance}
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px' }}>
          <button
            type="button"
            style={{ minHeight: '50px', padding: '10px 14px', borderRadius: '8px', background: '#1E3D60', color: '#FFFFFF', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: '1px solid rgba(255,255,255,0.25)' }}
            onClick={() => onRequestCall({ label: `${t.callFire} (${country.name[lang]})`, number: country.fire })}
          >
            <Flame size={18} color="#F2A900" />
            {t.callFire}: {country.fire}
          </button>
          <button
            type="button"
            style={{ minHeight: '50px', padding: '10px 14px', borderRadius: '8px', background: '#1E3D60', color: '#FFFFFF', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', border: '1px solid rgba(255,255,255,0.25)' }}
            onClick={() => onRequestCall({ label: `${t.callPoison} (${country.name[lang]})`, number: country.poison })}
          >
            <AlertOctagon size={18} color="#DFFF00" />
            {t.callPoison}
          </button>
        </div>
      </div>

      {/* Location & Nearest ER */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px', marginBottom: '16px' }}>
        <button
          type="button"
          onClick={handleGetLocation}
          style={{ minHeight: '48px', padding: '10px 14px', borderRadius: '8px', background: '#FFFFFF', color: '#142B45', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <Share2 size={18} />
          {t.shareLocation}
        </button>

        <a
          href={nearestErUrl}
          target="_blank"
          rel="noopener noreferrer"
          style={{ minHeight: '48px', padding: '10px 14px', borderRadius: '8px', background: '#DFFF00', color: '#142B45', fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
        >
          <MapPin size={18} />
          {t.nearestER} ({t.onlineOnly})
        </a>
      </div>

      {locStatus && (
        <div style={{ background: 'rgba(255,255,255,0.12)', padding: '10px 12px', borderRadius: '8px', fontSize: '0.88rem', marginBottom: '16px', color: '#DFFF00' }}>
          {locStatus}
        </div>
      )}

      {/* CPR & AED Quick Age-Specific Pathway */}
      <div style={{ background: '#142B45', borderRadius: '12px', padding: '14px', marginBottom: '14px', border: '1px solid rgba(255,255,255,0.2)' }}>
        <div style={{ fontWeight: 800, marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <HeartPulse size={20} color="#D71920" />
          {t.cprQuickLaunch}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          <button
            type="button"
            onClick={() => onOpenGuide('cardiac-arrest')}
            style={{ minHeight: '46px', borderRadius: '8px', background: '#FFFFFF', color: '#142B45', fontWeight: 800, fontSize: '0.86rem' }}
          >
            {t.adult}
          </button>
          <button
            type="button"
            onClick={() => onOpenGuide('peds-child-cpr')}
            style={{ minHeight: '46px', borderRadius: '8px', background: '#FFFFFF', color: '#142B45', fontWeight: 800, fontSize: '0.86rem' }}
          >
            {t.child}
          </button>
          <button
            type="button"
            onClick={() => onOpenGuide('peds-infant-cpr')}
            style={{ minHeight: '46px', borderRadius: '8px', background: '#FFFFFF', color: '#142B45', fontWeight: 800, fontSize: '0.86rem' }}
          >
            {t.infant}
          </button>
        </div>
      </div>

      {/* Personal ICE Contacts Shortcuts */}
      {iceContacts.length > 0 && (
        <div style={{ background: '#142B45', borderRadius: '12px', padding: '14px', border: '1px solid rgba(255,255,255,0.2)' }}>
          <div style={{ fontWeight: 800, marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <UserCheck size={18} color="#DFFF00" />
            {t.iceContacts}
          </div>
          <div style={{ display: 'grid', gap: '8px' }}>
            {iceContacts.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => onRequestCall({ label: c.name, number: c.phone })}
                style={{ minHeight: '44px', padding: '8px 12px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontWeight: 700 }}
              >
                <span>{c.name}</span>
                <span>{c.phone}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ marginTop: '14px', fontSize: '0.78rem', color: '#C7D4E2' }}>
        {country.notes[lang]}
      </div>
    </div>
  );
}
