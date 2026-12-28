import React from 'react';
import {
  Flame,
  Droplets,
  Wind,
  HeartPulse,
  Brain,
  Bone,
  Zap,
  AlertOctagon,
  ShieldAlert,
  Eye,
  Baby,
  Bug,
  HeartHandshake,
  Stethoscope,
  Activity
} from 'lucide-react';

const ICON_MAP = {
  Flame,
  Droplets,
  Wind,
  HeartPulse,
  Brain,
  Bone,
  Zap,
  AlertOctagon,
  ShieldAlert,
  Eye,
  Baby,
  Bug,
  HeartHandshake,
  Stethoscope,
  Activity,
  Lungs: Wind
};

export function CategoryIcon({ name, size = 22, className = '' }) {
  const IconComp = ICON_MAP[name] || Activity;
  return <IconComp size={size} className={className} aria-hidden="true" />;
}

export function StepIllustration({ type }) {
  if (!type) return null;

  const commonBox = {
    width: '100%',
    maxWidth: '280px',
    height: '120px',
    borderRadius: '10px',
    background: '#F3F5F7',
    border: '1px solid #DCE2E8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '12px 0'
  };

  if (type === 'burn-cool') {
    return (
      <div style={commonBox} aria-hidden="true">
        <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
          <rect x="20" y="14" width="60" height="12" rx="4" fill="#142B45" />
          <path d="M50 26V40" stroke="#142B45" strokeWidth="6" strokeLinecap="round" />
          <path d="M40 44C38 54 34 62 34 72M50 44C50 56 50 64 50 74M60 44C62 54 66 62 66 72" stroke="#2B8CBE" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="85" y="54" width="90" height="20" rx="10" fill="#F2A900" fillOpacity="0.25" stroke="#142B45" strokeWidth="2.5" />
          <text x="130" y="42" textAnchor="middle" fill="#142B45" fontSize="13" fontWeight="800">20 MIN COOL WATER</text>
        </svg>
      </div>
    );
  }

  if (type === 'bleeding-pressure') {
    return (
      <div style={commonBox} aria-hidden="true">
        <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
          <rect x="40" y="56" width="140" height="20" rx="10" fill="#FFFFFF" stroke="#142B45" strokeWidth="2.5" />
          <rect x="85" y="44" width="50" height="14" rx="3" fill="#D71920" fillOpacity="0.2" stroke="#D71920" strokeWidth="2" />
          <path d="M110 12V38M110 38L100 28M110 38L120 28" stroke="#D71920" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          <text x="110" y="88" textAnchor="middle" fill="#142B45" fontSize="11" fontWeight="800">FIRM DIRECT PRESSURE</text>
        </svg>
      </div>
    );
  }

  if (type === 'cpr' || type === 'cpr-infant') {
    return (
      <div style={commonBox} aria-hidden="true">
        <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
          <rect x="30" y="54" width="160" height="20" rx="8" fill="#FFFFFF" stroke="#142B45" strokeWidth="2.5" />
          <circle cx="110" cy="64" r="10" fill="#D71920" fillOpacity="0.2" stroke="#D71920" strokeWidth="2" />
          <path d="M110 14V46M110 46L101 37M110 46L119 37" stroke="#D71920" strokeWidth="4" strokeLinecap="round" />
          <text x="110" y="87" textAnchor="middle" fill="#142B45" fontSize="11" fontWeight="800">
            {type === 'cpr-infant' ? '30 (2 FINGERS) : 2 BREATHS' : '30 COMPRESSIONS : 2 BREATHS'}
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'choking-back' || type === 'choking-infant') {
    return (
      <div style={commonBox} aria-hidden="true">
        <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
          <circle cx="65" cy="36" r="14" stroke="#142B45" strokeWidth="3" fill="#FFFFFF" />
          <path d="M78 44L145 52" stroke="#142B45" strokeWidth="8" strokeLinecap="round" />
          <path d="M110 14L104 38M104 38L97 30M104 38L113 31" stroke="#D71920" strokeWidth="3.5" strokeLinecap="round" />
          <text x="110" y="80" textAnchor="middle" fill="#142B45" fontSize="11" fontWeight="800">
            5 BACK BLOWS + 5 THRUSTS
          </text>
        </svg>
      </div>
    );
  }

  if (type === 'stroke-fast') {
    return (
      <div style={commonBox} aria-hidden="true">
        <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
          {['F', 'A', 'S', 'T'].map((letter, idx) => (
            <g key={letter} transform={`translate(${16 + idx * 50}, 18)`}>
              <rect width="38" height="38" rx="8" fill={letter === 'T' ? '#D71920' : '#142B45'} />
              <text x="19" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">{letter}</text>
            </g>
          ))}
          <text x="110" y="76" textAnchor="middle" fill="#142B45" fontSize="11" fontWeight="800">FACE · ARMS · SPEECH · TIME</text>
        </svg>
      </div>
    );
  }

  if (type === 'recovery-position') {
    return (
      <div style={commonBox} aria-hidden="true">
        <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
          <circle cx="52" cy="48" r="12" fill="#FFFFFF" stroke="#142B45" strokeWidth="3" />
          <path d="M64 48H135L162 66" stroke="#142B45" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M115 48L130 68" stroke="#16865B" strokeWidth="5" strokeLinecap="round" />
          <text x="110" y="84" textAnchor="middle" fill="#142B45" fontSize="11" fontWeight="800">SIDE RECOVERY POSITION</text>
        </svg>
      </div>
    );
  }

  if (type === 'epipen') {
    return (
      <div style={commonBox} aria-hidden="true">
        <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
          <rect x="35" y="45" width="120" height="24" rx="12" fill="#FFFFFF" stroke="#142B45" strokeWidth="2.5" />
          <rect x="92" y="14" width="14" height="28" rx="4" fill="#D71920" />
          <path d="M99 42V48" stroke="#142B45" strokeWidth="3" />
          <text x="110" y="84" textAnchor="middle" fill="#142B45" fontSize="11" fontWeight="800">OUTER MID-THIGH (3–10 SEC)</text>
        </svg>
      </div>
    );
  }

  return (
    <div style={commonBox} aria-hidden="true">
      <svg viewBox="0 0 220 90" width="220" height="90" fill="none">
        <rect x="40" y="42" width="140" height="18" rx="6" fill="#FFFFFF" stroke="#142B45" strokeWidth="2.5" />
        <line x1="70" y1="36" x2="70" y2="66" stroke="#16865B" strokeWidth="4" />
        <line x1="150" y1="36" x2="150" y2="66" stroke="#16865B" strokeWidth="4" />
        <text x="110" y="83" textAnchor="middle" fill="#142B45" fontSize="11" fontWeight="800">IMMOBILIZE IN POSITION FOUND</text>
      </svg>
    </div>
  );
}
