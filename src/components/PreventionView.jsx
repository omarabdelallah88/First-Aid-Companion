import React, { useState } from 'react';
import { CheckSquare, Square, ShieldCheck, BookOpen, PackageCheck } from 'lucide-react';
import { UI_TEXT } from '../data/translations';
import { FIRST_AID_KITS, PREVENTION_GUIDES, LEARNING_MODULES } from '../data/preventionData';

export function PreventionView({ lang, kitChecked, onToggleKitItem }) {
  const [subTab, setSubTab] = useState('kits');
  const [selectedKitId, setSelectedKitId] = useState('kit-home');
  const t = UI_TEXT[lang];

  const activeKit = FIRST_AID_KITS.find((k) => k.id === selectedKitId) || FIRST_AID_KITS[0];

  return (
    <section aria-label={t.preventionTitle}>
      <h1 style={{ margin: '0 0 12px', fontSize: '1.3rem', fontWeight: 800, color: '#142B45' }}>
        {t.preventionTitle}
      </h1>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
        <button
          type="button"
          className={`guide-screen-tab ${subTab === 'kits' ? 'active' : ''}`}
          onClick={() => setSubTab('kits')}
        >
          <PackageCheck size={16} />
          {t.kitsTab}
        </button>
        <button
          type="button"
          className={`guide-screen-tab ${subTab === 'safety' ? 'active' : ''}`}
          onClick={() => setSubTab('safety')}
        >
          <ShieldCheck size={16} />
          {t.safetyTab}
        </button>
        <button
          type="button"
          className={`guide-screen-tab ${subTab === 'learn' ? 'active' : ''}`}
          onClick={() => setSubTab('learn')}
        >
          <BookOpen size={16} />
          {t.learnTab}
        </button>
      </div>

      {subTab === 'kits' && (
        <div>
          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '10px', marginBottom: '10px' }}>
            {FIRST_AID_KITS.map((kit) => (
              <button
                key={kit.id}
                type="button"
                className={`guide-screen-tab ${selectedKitId === kit.id ? 'active' : ''}`}
                onClick={() => setSelectedKitId(kit.id)}
              >
                {kit.title[lang]}
              </button>
            ))}
          </div>

          <div className="card">
            <h2 style={{ margin: '0 0 12px', fontSize: '1.08rem', fontWeight: 800, color: '#142B45' }}>
              {activeKit.title[lang]}
            </h2>
            <div style={{ display: 'grid', gap: '10px' }}>
              {activeKit.items.map((item) => {
                const checked = Boolean(kitChecked[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => onToggleKitItem(item.id)}
                    style={{
                      textAlign: 'start',
                      padding: '12px',
                      borderRadius: '10px',
                      border: `1.5px solid ${checked ? '#16865B' : '#DCE2E8'}`,
                      background: checked ? '#EDF8F3' : '#FFFFFF',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '10px'
                    }}
                  >
                    {checked ? (
                      <CheckSquare size={22} color="#16865B" style={{ flexShrink: 0, marginTop: '2px' }} />
                    ) : (
                      <Square size={22} color="#697586" style={{ flexShrink: 0, marginTop: '2px' }} />
                    )}
                    <div>
                      <div style={{ fontWeight: 700, color: '#142B45', textDecoration: checked ? 'line-through' : 'none' }}>
                        {item.name[lang]}
                      </div>
                      <div style={{ fontSize: '0.86rem', color: '#697586', marginTop: '3px' }}>
                        {item.purpose[lang]}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {subTab === 'safety' && (
        <div style={{ display: 'grid', gap: '12px' }}>
          {PREVENTION_GUIDES.map((g) => (
            <div key={g.id} className="card">
              <h2 style={{ margin: '0 0 8px', fontSize: '1.05rem', fontWeight: 800, color: '#142B45' }}>
                {g.title[lang]}
              </h2>
              <ul style={{ margin: 0, paddingInlineStart: '20px', display: 'grid', gap: '6px' }}>
                {g.tips[lang].map((tip, idx) => (
                  <li key={idx} style={{ color: '#202A33', fontSize: '0.94rem' }}>{tip}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {subTab === 'learn' && (
        <div style={{ display: 'grid', gap: '12px' }}>
          {LEARNING_MODULES.map((m) => (
            <div key={m.id} className="card">
              <h2 style={{ margin: '0 0 6px', fontSize: '1.06rem', fontWeight: 800, color: '#142B45' }}>
                {m.title[lang]}
              </h2>
              <p style={{ margin: 0, color: '#202A33', fontSize: '0.95rem', lineHeight: 1.55 }}>
                {m.summary[lang]}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
