import React from 'react';
import { PhoneCall, X } from 'lucide-react';
import { UI_TEXT } from '../data/translations';

export function CallConfirmModal({ target, lang, onClose }) {
  if (!target) return null;
  const t = UI_TEXT[lang];

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="confirm-call-title">
      <div className="modal-panel">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
          <h2 id="confirm-call-title" style={{ margin: 0, fontSize: '1.15rem', color: '#D71920', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <PhoneCall size={22} />
            {t.confirmCallTitle}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancel}
            style={{ minWidth: '40px', minHeight: '40px', borderRadius: '8px', background: '#F3F5F7', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <X size={20} />
          </button>
        </div>

        <p style={{ margin: '0 0 8px', color: '#202A33', fontWeight: 600 }}>
          {t.confirmCallBody}
        </p>
        <div style={{ background: '#F3F5F7', padding: '14px', borderRadius: '10px', marginBottom: '18px', border: '1px solid #DCE2E8' }}>
          <div style={{ fontWeight: 700, color: '#142B45', fontSize: '0.95rem' }}>{target.label}</div>
          <div style={{ fontWeight: 800, color: '#D71920', fontSize: '1.6rem', letterSpacing: '0.03em' }}>{target.number}</div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button type="button" className="btn-secondary" style={{ flex: 1 }} onClick={onClose}>
            {t.cancel}
          </button>
          <a
            href={`tel:${target.number}`}
            className="btn-emergency"
            style={{ flex: 1 }}
            onClick={onClose}
          >
            <PhoneCall size={18} />
            {t.confirmCallAction}
          </a>
        </div>
      </div>
    </div>
  );
}
