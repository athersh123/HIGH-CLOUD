'use client';

import { motion } from 'motion/react';

const SECTORS = [
  {
    id: 'construction',
    label: 'Construction',
    color: '#F47920',
    gradient: 'from-[#F47920]/10 via-transparent',
    position: 'top-0 left-0',
    size: 'w-[55%] h-[55%]',
    delay: 0,
  },
  {
    id: 'oil',
    label: 'Oil & Gas',
    color: '#FF9F43',
    gradient: 'from-[#FF9F43]/10 via-transparent',
    position: 'top-0 right-0',
    size: 'w-[55%] h-[55%]',
    delay: 1.5,
  },
  {
    id: 'marine',
    label: 'Marine',
    color: '#38BDF8',
    gradient: 'from-[#38BDF8]/8 via-transparent',
    position: 'bottom-0 left-0',
    size: 'w-[55%] h-[55%]',
    delay: 3,
  },
  {
    id: 'logistics',
    label: 'Logistics',
    color: '#FFB300',
    gradient: 'from-[#FFB300]/8 via-transparent',
    position: 'bottom-0 right-0',
    size: 'w-[55%] h-[55%]',
    delay: 4.5,
  },
];

// SVG icon for each sector
const CraneIcon = () => (
  <svg viewBox="0 0 80 120" fill="none" aria-hidden="true" className="w-full h-full">
    <rect x="36" y="55" width="6" height="60" fill="rgba(244,121,32,0.15)" />
    <line x1="39" y1="58" x2="72" y2="20" stroke="rgba(244,121,32,0.15)" strokeWidth="4" strokeLinecap="round" />
    <line x1="39" y1="58" x2="12" y2="78" stroke="rgba(244,121,32,0.12)" strokeWidth="3" strokeLinecap="round" />
    <line x1="65" y1="28" x2="65" y2="50" stroke="rgba(244,121,32,0.10)" strokeWidth="1.5" />
    <rect x="22" y="110" width="35" height="8" rx="2" fill="rgba(244,121,32,0.15)" />
    <ellipse cx="30" cy="118" rx="6" ry="4" fill="rgba(244,121,32,0.12)" />
    <ellipse cx="50" cy="118" rx="6" ry="4" fill="rgba(244,121,32,0.12)" />
  </svg>
);

const DerrickIcon = () => (
  <svg viewBox="0 0 80 120" fill="none" aria-hidden="true" className="w-full h-full">
    <polygon points="40,5 8,115 72,115" fill="none" stroke="rgba(255,159,67,0.15)" strokeWidth="3" />
    <line x1="40" y1="5" x2="40" y2="115" stroke="rgba(255,159,67,0.12)" strokeWidth="2" />
    <line x1="18" y1="50" x2="62" y2="50" stroke="rgba(255,159,67,0.10)" strokeWidth="2" />
    <line x1="25" y1="80" x2="55" y2="80" stroke="rgba(255,159,67,0.10)" strokeWidth="2" />
    <line x1="40" y1="5" x2="60" y2="0" stroke="rgba(255,159,67,0.12)" strokeWidth="2" />
    <rect x="55" y="-5" width="20" height="8" rx="2" fill="rgba(255,159,67,0.10)" />
  </svg>
);

const AnchorIcon = () => (
  <svg viewBox="0 0 80 80" fill="none" aria-hidden="true" className="w-full h-full">
    <circle cx="40" cy="18" r="10" stroke="rgba(56,189,248,0.18)" strokeWidth="3" />
    <line x1="40" y1="28" x2="40" y2="72" stroke="rgba(56,189,248,0.15)" strokeWidth="3" />
    <path d="M20 42 Q12 55 20 68 Q28 76 40 72 Q52 76 60 68 Q68 55 60 42" fill="none" stroke="rgba(56,189,248,0.15)" strokeWidth="2.5" />
    <line x1="24" y1="42" x2="56" y2="42" stroke="rgba(56,189,248,0.12)" strokeWidth="2.5" />
    <path d="M36 5 Q38 0 40 5 Q42 0 44 5" stroke="rgba(56,189,248,0.15)" strokeWidth="2" fill="none" />
  </svg>
);

const WarehouseIcon = () => (
  <svg viewBox="0 0 100 80" fill="none" aria-hidden="true" className="w-full h-full">
    <rect x="5" y="35" width="90" height="42" fill="rgba(255,179,0,0.08)" stroke="rgba(255,179,0,0.14)" strokeWidth="2" />
    <polygon points="5,35 50,5 95,35" fill="rgba(255,179,0,0.06)" stroke="rgba(255,179,0,0.14)" strokeWidth="2" />
    <rect x="38" y="52" width="24" height="25" fill="rgba(255,179,0,0.10)" />
    <rect x="12" y="45" width="18" height="14" fill="rgba(255,179,0,0.06)" stroke="rgba(255,179,0,0.10)" strokeWidth="1" />
    <rect x="70" y="45" width="18" height="14" fill="rgba(255,179,0,0.06)" stroke="rgba(255,179,0,0.10)" strokeWidth="1" />
    <line x1="50" y1="5" x2="50" y2="35" stroke="rgba(255,179,0,0.10)" strokeWidth="1.5" />
  </svg>
);

const SECTOR_ICONS = [CraneIcon, DerrickIcon, AnchorIcon, WarehouseIcon];

const FLOATERS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 0.5,
  delay: Math.random() * 10,
  duration: 8 + Math.random() * 14,
  color: ['rgba(244,121,32,0.4)', 'rgba(255,159,67,0.3)', 'rgba(56,189,248,0.3)', 'rgba(255,179,0,0.3)'][
    Math.floor(Math.random() * 4)
  ],
}));

export default function IndustriesScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Hex grid — full background */}
      <div className="absolute inset-0 bg-hex-grid animate-hex-scroll" />

      {/* 4 Diagonal sector color zones */}
      {SECTORS.map((sector, i) => {
        const Icon = SECTOR_ICONS[i];
        return (
          <motion.div
            key={sector.id}
            className={`absolute ${sector.position} ${sector.size}`}
            animate={{ opacity: [0.06, 0.14, 0.06] }}
            transition={{ duration: 5 + i, repeat: Infinity, ease: 'easeInOut', delay: sector.delay }}
            style={{
              background: `radial-gradient(ellipse at ${i < 2 ? '30%' : '70%'} ${i % 2 === 0 ? '30%' : '70%'}, ${sector.color}20 0%, transparent 65%)`,
            }}
          >
            {/* Sector icon */}
            <motion.div
              className="absolute w-16 h-20"
              style={{
                top: i < 2 ? '20%' : '30%',
                left: i % 2 === 0 ? '15%' : 'auto',
                right: i % 2 === 1 ? '15%' : 'auto',
              }}
              animate={{ y: [0, -8, 0], opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Icon />
            </motion.div>

            {/* Sector label */}
            <motion.span
              className="absolute text-[9px] font-mono font-bold uppercase tracking-[0.25em]"
              style={{
                color: `${sector.color}60`,
                top: i < 2 ? '8%' : 'auto',
                bottom: i >= 2 ? '8%' : 'auto',
                left: i % 2 === 0 ? '8%' : 'auto',
                right: i % 2 === 1 ? '8%' : 'auto',
              }}
              animate={{ opacity: [0.3, 0.7, 0.3] }}
              transition={{ duration: 4, repeat: Infinity, delay: sector.delay }}
            >
              {sector.label}
            </motion.span>
          </motion.div>
        );
      })}

      {/* Center cross-hair / convergence point */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <motion.div
          className="w-2 h-2 rounded-full bg-primary/30"
          animate={{ scale: [1, 2, 1], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute w-16 h-16 rounded-full border border-primary/10"
          animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
      </div>

      {/* Diagonal dividing lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        <motion.line
          x1="0" y1="50%" x2="100%" y2="50%"
          stroke="rgba(244,121,32,0.04)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 4, ease: 'easeInOut' }}
        />
        <motion.line
          x1="50%" y1="0" x2="50%" y2="100%"
          stroke="rgba(244,121,32,0.04)" strokeWidth="1"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }}
          transition={{ duration: 4, delay: 0.5, ease: 'easeInOut' }}
        />
      </svg>

      {/* Floating particles — sector colors */}
      {FLOATERS.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: p.color,
          }}
          animate={{ y: [0, -25, 0], opacity: [0, 0.6, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity }}
        />
      ))}

      {/* Industrial scan line */}
      <div className="scan-line-container" />
    </div>
  );
}
