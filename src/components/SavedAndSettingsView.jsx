import React, { useState } from 'react';
import {
  Star,
  Clock,
  Download,
  CheckCircle2,
  Trash2,
  Globe,
  Type,
  Phone,
  Plus,
  ShieldCheck
} from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { CATEGORIES } from '../data/categoriesMeta';
import { GUIDES_BY_ID, getGuidesByCategory } from '../data/guides';
import { COUNTRIES } from '../data/countries';

export function SavedAndSettingsView({
  lang,
  setLang,
  countryCode,
  setCountryCode,
  textSize,
  setTextSize,
  favorites,
  recentIds,
  downloadedCats,
  onToggleDownloadCat,
  iceContacts,
  onAddIceContact,
  onRemoveIceContact,
  onOpenGuide
}) {
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const t = UI_TEXT[lang];

  function handleAddContact(e) {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    onAddIceContact({ id: Date.now().toString(), name: newName.trim(), phone: newPhone.trim() });
    setNewName('');
    setNewPhone('');
  }

  return (
    <section aria-label={t.savedTitle} style={{ display: 'grid', gap: '16px' }}>
      <h1 style={{ margin: 0, fontSize: '1.3rem', fontWeight: 800, color: '#142B45' }}>
        {t.savedTitle}
      </h1>

      {/* Favorite Guides */}
      <div className="card">
        <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 800, color: '#142B45', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Star size={18} color="#F2A900" fill="#F2A900" />
          {t.favorites}
        </h2>
        {favorites.length === 0 ? (
          <p style={{ margin: 0, color: '#697586', fontSize: '0.92rem' }}>{t.noFavorites}</p>
        ) : (
          <div style={{ display: 'grid', gap: '8px' }}>
            {favorites.map((id) => {
              const g = GUIDES_BY_ID[id];
              if (!g) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenGuide(id)}
                  style={{
                    textAlign: 'start',
                    padding: '12px',
                    borderRadius: '8px',
                    background: '#F3F5F7',
                    fontWeight: 700,
                    color: '#142B45',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between'
                  }}
                >
                  <span>{g.title[lang]}</span>
                  <span className={`severity-badge severity-${g.severity}`}>{t.severity[g.severity]}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Recently Accessed */}
      {recentIds.length > 0 && (
        <div className="card">
          <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 800, color: '#142B45', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clock size={18} />
            {t.recentlyAccessed}
          </h2>
          <div style={{ display: 'grid', gap: '8px' }}>
            {recentIds.map((id) => {
              const g = GUIDES_BY_ID[id];
              if (!g) return null;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onOpenGuide(id)}
                  style={{
                    textAlign: 'start',
                    padding: '10px 12px',
                    borderRadius: '8px',
                    border: '1px solid #DCE2E8',
                    fontWeight: 600,
                    color: '#142B45'
                  }}
                >
                  {g.title[lang]}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Offline Category Downloads */}
      <div className="card">
        <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 800, color: '#142B45', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Download size={18} color="#16865B" />
          {t.offlineDownloads}
        </h2>
        <div style={{ display: 'grid', gap: '8px' }}>
          {CATEGORIES.map((cat) => {
            const isDl = downloadedCats.includes(cat.id);
            const count = getGuidesByCategory(cat.id).length;
            return (
              <div
                key={cat.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '10px',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  background: '#F3F5F7'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: '#142B45', fontSize: '0.92rem' }}>{cat.title[lang]}</div>
                  <div style={{ fontSize: '0.78rem', color: '#697586' }}>{count} {t.guidesCount}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleDownloadCat(cat.id)}
                  style={{
                    minHeight: '38px',
                    padding: '6px 12px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.8rem',
                    background: isDl ? '#EDF8F3' : '#142B45',
                    color: isDl ? '#16865B' : '#FFFFFF',
                    border: isDl ? '1px solid #16865B' : 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px'
                  }}
                >
                  {isDl ? <CheckCircle2 size={15} /> : <Download size={15} />}
                  {isDl ? t.downloaded : t.download}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Personal Emergency Contacts (ICE) */}
      <div className="card">
        <h2 style={{ margin: '0 0 10px', fontSize: '1.05rem', fontWeight: 800, color: '#142B45', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Phone size={18} />
          {t.iceContacts}
        </h2>
        <form onSubmit={handleAddContact} style={{ display: 'grid', gap: '8px', marginBottom: '12px' }}>
          <input
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder={t.contactName}
            style={{ minHeight: '44px', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #DCE2E8' }}
          />
          <input
            type="tel"
            value={newPhone}
            onChange={(e) => setNewPhone(e.target.value)}
            placeholder={t.contactPhone}
            style={{ minHeight: '44px', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #DCE2E8' }}
          />
          <button type="submit" className="btn-primary" style={{ minHeight: '44px' }}>
            <Plus size={18} />
            {t.addContact}
          </button>
        </form>

        {iceContacts.length > 0 && (
          <div style={{ display: 'grid', gap: '8px' }}>
            {iceContacts.map((c) => (
              <div
                key={c.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: '1px solid #DCE2E8'
                }}
              >
                <div>
                  <div style={{ fontWeight: 700, color: '#142B45' }}>{c.name}</div>
                  <div style={{ fontSize: '0.86rem', color: '#697586' }}>{c.phone}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onRemoveIceContact(c.id)}
                  aria-label={t.delete}
                  style={{ minWidth: '40px', minHeight: '40px', borderRadius: '8px', background: '#FDF2F2', color: '#D71920', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Settings: Language, Country, Accessibility Text Size */}
      <div className="card" style={{ display: 'grid', gap: '14px' }}>
        <h2 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 800, color: '#142B45', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Globe size={18} />
          {t.settingsTitle}
        </h2>

        <div>
          <label htmlFor="lang-select" style={{ display: 'block', fontWeight: 700, marginBottom: '6px', fontSize: '0.9rem' }}>
            {t.languageLabel}
          </label>
          <select
            id="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            style={{ width: '100%', minHeight: '46px', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #142B45', fontWeight: 700 }}
          >
            <option value="en">English (LTR)</option>
            <option value="ar">العربية (RTL)</option>
          </select>
        </div>

        <div>
          <label htmlFor="country-select" style={{ display: 'block', fontWeight: 700, marginBottom: '6px', fontSize: '0.9rem' }}>
            {t.countryLabel}
          </label>
          <select
            id="country-select"
            value={countryCode}
            onChange={(e) => setCountryCode(e.target.value)}
            style={{ width: '100%', minHeight: '46px', padding: '8px 12px', borderRadius: '8px', border: '1.5px solid #142B45', fontWeight: 700 }}
          >
            {COUNTRIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.flag} {c.name[lang]} — Ambulance {c.ambulance}
              </option>
            ))}
          </select>
        </div>

        <div>
          <div style={{ fontWeight: 700, marginBottom: '6px', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Type size={16} />
            {t.textSizeLabel}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
            {[
              { id: 'normal', label: t.textNormal },
              { id: 'large', label: t.textLarge },
              { id: 'xlarge', label: t.textXLarge }
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTextSize(opt.id)}
                className={textSize === opt.id ? 'btn-primary' : 'btn-secondary'}
                style={{ minHeight: '44px', padding: '6px 8px', fontSize: '0.86rem' }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ background: '#F3F5F7', padding: '12px', borderRadius: '8px', fontSize: '0.82rem', color: '#202A33', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
          <ShieldCheck size={18} color="#16865B" style={{ flexShrink: 0, marginTop: '2px' }} />
          <span>{t.disclaimer}</span>
        </div>
      </div>
    </section>
  );
}
