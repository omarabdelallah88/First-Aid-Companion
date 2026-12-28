import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, X, AlertTriangle, AlertCircle, Info, ChevronRight, ChevronLeft } from 'lucide-react';
import { searchGuides } from '../utils/search';
import { UI_TEXT } from '../data/translations';

export function SearchBar({ lang, onSelectGuide, offlineOnly = false, downloadedCategories = null }) {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const t = UI_TEXT[lang];

  const results = useMemo(() => {
    if (!query.trim()) return [];
    return searchGuides(query, { offlineOnly, downloadedCategories });
  }, [query, offlineOnly, downloadedCategories]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const renderSeverityIcon = (sev) => {
    if (sev === 'critical') return <AlertTriangle size={14} aria-hidden="true" />;
    if (sev === 'urgent') return <AlertCircle size={14} aria-hidden="true" />;
    return <Info size={14} aria-hidden="true" />;
  };

  return (
    <div className="search-wrapper" ref={wrapperRef}>
      <div className="search-box">
        <Search size={20} color="#142B45" aria-hidden="true" />
        <label htmlFor="universal-search-input" className="sr-only">
          {t.searchPlaceholder}
        </label>
        <input
          id="universal-search-input"
          type="search"
          className="search-input"
          value={query}
          placeholder={t.searchPlaceholder}
          onFocus={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="search-clear-btn"
            aria-label="Clear search"
            onClick={() => {
              setQuery('');
              setOpen(false);
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {open && query.trim().length > 0 && (
        <div className="search-dropdown" role="listbox" aria-label="Search results">
          {results.length === 0 ? (
            <div style={{ padding: '16px', color: '#697586', fontSize: '0.92rem' }}>
              {t.noSearchResults}
            </div>
          ) : (
            results.map((guide) => (
              <button
                key={guide.id}
                type="button"
                className="search-result-item"
                role="option"
                onClick={() => {
                  onSelectGuide(guide.id);
                  setOpen(false);
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, color: '#142B45', fontSize: '0.96rem' }}>
                    {guide.title[lang]}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: '#697586', marginTop: '2px' }}>
                    {guide.summary[lang]}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                  <span className={`severity-badge severity-${guide.severity}`}>
                    {renderSeverityIcon(guide.severity)}
                    {t.severity[guide.severity]}
                  </span>
                  {lang === 'ar' ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
                </div>
              </button>
            ))
          )}
        </div>
      )}
    </div>
  );
}
