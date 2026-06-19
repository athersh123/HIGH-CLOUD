'use client';

import { motion } from 'motion/react';

const LOCATIONS = [
  { name: 'Muscat', label: 'HQ', cx: 72, cy: 38, color: '#F47920', delay: 0, primary: true },
  { name: 'Sohar', label: 'Service Hub', cx: 58, cy: 25, color: '#FF9F43', delay: 0.5, primary: false },
  { name: 'Duqm', label: 'Operational Yard', cx: 68, cy: 64, color: '#FF9F43', delay: 1.0, primary: false },
  { name: 'Salalah', label: 'Southern Base', cx: 40, cy: 88, color: '#FFB300', delay: 1.5, primary: false },
];

const ROUTE_PATHS = [
  { d: 'M 72 38 Q 65 30 58 25', delay: 2.0 },
  { d: 'M 72 38 Q 70 51 68 64', delay: 2.5 },
  { d: 'M 72 38 Q 56 63 40 88', delay: 3.0 },
  { d: 'M 58 25 Q 63 44 68 64', delay: 3.5 },
];

const LAT_LINES = [15, 22, 30, 38, 46, 55, 65, 75, 85, 94];
const LON_LINES = [10, 22, 35, 48, 62, 75, 88, 100, 112];

const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 0.5,
  delay: Math.random() * 10,
  duration: 10 + Math.random() * 12,
}));

export default function ContactScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Hex grid */}
      <div className="absolute inset-0 bg-hex-grid animate-hex-scroll opacity-40" />

      {/* HQ Muscat orange radial glow */}
      <motion.div
        className="absolute pointer-events-none"
        style={{
          right: '22%',
          top: '25%',
          width: 400,
          height: 400,
          background: 'radial-gradient(ellipse, rgba(244,121,32,0.18) 0%, transparent 65%)',
          transform: 'translate(50%, -50%)',
        }}
        animate={{ opacity: [0.10, 0.25, 0.10], scale: [0.9, 1.1, 0.9] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Main Oman SVG map */}
      <div className="absolute inset-0 flex items-center justify-end pr-[8%] pointer-events-none">
        <motion.svg
          viewBox="0 0 200 130"
          className="w-[min(55vw,520px)] h-auto opacity-80"
          aria-hidden="true"
        >
          {/* Lat/lon grid lines */}
          {LAT_LINES.map((y) => (
            <motion.line
              key={`lat-${y}`}
              x1="0" y1={y} x2="200" y2={y}
              stroke="rgba(244,121,32,0.04)"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 1 }}
            />
          ))}
          {LON_LINES.map((x) => (
            <motion.line
              key={`lon-${x}`}
              x1={x} y1="0" x2={x} y2="130"
              stroke="rgba(244,121,32,0.04)"
              strokeWidth="0.5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1, duration: 1 }}
            />
          ))}

          {/* Oman map outline — animated draw */}
          <motion.path
            d="M 62 12 Q 72 8 85 10 T 105 18 T 125 22 T 148 32 T 162 50 T 168 72 T 158 92 T 140 106 T 118 112 T 95 108 T 72 100 T 55 85 T 45 68 T 42 52 T 48 36 T 62 20 Z"
            fill="rgba(244,121,32,0.04)"
            stroke="rgba(244,121,32,0.18)"
            strokeWidth="1.2"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 3.5, ease: 'easeInOut' }}
          />

          {/* Inner terrain lines */}
          <motion.path
            d="M 70 30 Q 90 25 110 35 T 140 55 T 145 80 T 120 100"
            fill="none"
            stroke="rgba(244,121,32,0.06)"
            strokeWidth="0.8"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 4, delay: 1, ease: 'easeInOut' }}
          />

          {/* Route connection lines between cities */}
          {ROUTE_PATHS.map((route, i) => (
            <motion.path
              key={i}
              d={route.d}
              fill="none"
              stroke="rgba(244,121,32,0.22)"
              strokeWidth="0.8"
              strokeDasharray="4 3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ delay: route.delay, duration: 1.5, ease: 'easeInOut' }}
            />
          ))}

          {/* Traveling dot along Muscat→Duqm route */}
          <motion.circle
            r="1.5"
            fill="#F47920"
            opacity={0.7}
            animate={{
              offsetDistance: ['0%', '100%'],
            }}
            style={{
              offsetPath: "path('M 72 38 Q 70 51 68 64')",
            } as React.CSSProperties}
            transition={{ duration: 3, delay: 4, repeat: Infinity, repeatDelay: 2 }}
          />

          {/* Location markers */}
          {LOCATIONS.map((loc) => (
            <g key={loc.name}>
              {/* Pulsing ring 1 */}
              <motion.circle
                cx={loc.cx} cy={loc.cy}
                r={loc.primary ? 12 : 8}
                fill="none"
                stroke={loc.color}
                strokeWidth="0.6"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 2.2, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 3, repeat: Infinity, delay: loc.delay }}
              />
              {/* Pulsing ring 2 */}
              <motion.circle
                cx={loc.cx} cy={loc.cy}
                r={loc.primary ? 7 : 4.5}
                fill="none"
                stroke={loc.color}
                strokeWidth="0.8"
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: [1, 1.8, 1], opacity: [0.7, 0, 0.7] }}
                transition={{ duration: 3, repeat: Infinity, delay: loc.delay + 0.5 }}
              />
              {/* Center dot */}
              <motion.circle
                cx={loc.cx} cy={loc.cy}
                r={loc.primary ? 3 : 1.8}
                fill={loc.color}
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: loc.delay + 0.3, duration: 0.5, type: 'spring' }}
              />
              {/* City name */}
              <motion.text
                x={loc.cx + (loc.cx > 60 ? -6 : 5)}
                y={loc.cy - 5}
                fill={loc.color}
                fontSize="4.5"
                fontWeight="bold"
                textAnchor={loc.cx > 60 ? 'end' : 'start'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.8 }}
                transition={{ delay: loc.delay + 0.8, duration: 0.8 }}
              >
                {loc.name}
              </motion.text>
              {/* City sub-label */}
              <motion.text
                x={loc.cx + (loc.cx > 60 ? -6 : 5)}
                y={loc.cy + 1.5}
                fill="rgba(244,121,32,0.4)"
                fontSize="3"
                textAnchor={loc.cx > 60 ? 'end' : 'start'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: loc.delay + 1.2, duration: 0.8 }}
              >
                {loc.label}
              </motion.text>
            </g>
          ))}

          {/* Distance markers */}
          <motion.text x="65" y="52" fill="rgba(244,121,32,0.3)" fontSize="3" textAnchor="middle"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }}>
            ~280 km
          </motion.text>
          <motion.text x="56" y="74" fill="rgba(244,121,32,0.3)" fontSize="3" textAnchor="middle"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}>
            ~630 km
          </motion.text>
        </motion.svg>
      </div>

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            bottom: '-4px',
            width: p.size,
            height: p.size,
            background: 'rgba(244,121,32,0.45)',
          }}
          animate={{ y: [0, -200], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}

      {/* Scan line */}
      <div className="scan-line-container" />
    </div>
  );
}
