'use client';

import { motion } from 'motion/react';

const ROLES = [
  { label: 'Crane Operator', x: '20%', y: '28%', delay: 0.2 },
  { label: 'HSE Officer', x: '62%', y: '22%', delay: 0.8 },
  { label: 'Field Engineer', x: '42%', y: '48%', delay: 1.4 },
  { label: 'Dispatcher', x: '15%', y: '62%', delay: 2.0 },
  { label: 'Mechanic', x: '68%', y: '60%', delay: 2.6 },
  { label: 'Planner', x: '38%', y: '72%', delay: 3.2 },
  { label: 'Account Mgr', x: '78%', y: '38%', delay: 1.0 },
];

const ORG_LINES = [
  { x1: '20%', y1: '28%', x2: '42%', y2: '48%' },
  { x1: '62%', y1: '22%', x2: '42%', y2: '48%' },
  { x1: '42%', y1: '48%', x2: '15%', y2: '62%' },
  { x1: '42%', y1: '48%', x2: '68%', y2: '60%' },
  { x1: '42%', y1: '48%', x2: '38%', y2: '72%' },
  { x1: '62%', y1: '22%', x2: '78%', y2: '38%' },
];

const DEPT_RINGS = [
  { x: '20%', y: '28%', color: '#F47920', delay: 0 },
  { x: '62%', y: '22%', color: '#10B981', delay: 0.5 },
  { x: '42%', y: '48%', color: '#FF9F43', delay: 1 },
  { x: '15%', y: '62%', color: '#F47920', delay: 1.5 },
  { x: '68%', y: '60%', color: '#FFB300', delay: 2 },
  { x: '38%', y: '72%', color: '#F47920', delay: 2.5 },
  { x: '78%', y: '38%', color: '#10B981', delay: 3 },
];

const PARTICLES = Array.from({ length: 35 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 0.5,
  delay: Math.random() * 12,
  duration: 10 + Math.random() * 14,
  startY: `${50 + Math.random() * 50}%`,
}));

export default function CareersScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Bulldozer image — slow rightward pan */}
      <div
        className="absolute inset-0 bg-cover bg-top animate-slow-pan"
        style={{
          backgroundImage: "url('/images/fleet/bulldozer.png')",
          opacity: 0.08,
          filter: 'grayscale(70%) sepia(20%)',
        }}
      />

      {/* Deep overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/85 to-background" />

      {/* Orange ambient glow — top center */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[50%] pointer-events-none"
        animate={{ opacity: [0.10, 0.20, 0.10] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(ellipse at 50% 0%, rgba(244,121,32,0.2) 0%, transparent 65%)',
        }}
      />

      {/* Hex grid */}
      <div className="absolute inset-0 bg-hex-grid animate-hex-scroll opacity-40" />

      {/* Org-chart connection lines SVG */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
        {ORG_LINES.map((line, i) => (
          <motion.line
            key={i}
            x1={line.x1} y1={line.y1}
            x2={line.x2} y2={line.y2}
            stroke="rgba(244,121,32,0.10)"
            strokeWidth="1"
            strokeDasharray="6 6"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ delay: 0.5 + i * 0.3, duration: 1.5, ease: 'easeInOut' }}
          />
        ))}
      </svg>

      {/* Pulsing radar rings */}
      {DEPT_RINGS.map((ring, i) => (
        <div
          key={i}
          className="absolute pointer-events-none"
          style={{ left: ring.x, top: ring.y, transform: 'translate(-50%, -50%)' }}
        >
          {[0, 1, 2].map((j) => (
            <motion.div
              key={j}
              className="absolute rounded-full border"
              style={{ borderColor: `${ring.color}25` }}
              animate={{
                width: [8, 40],
                height: [8, 40],
                opacity: [0.6, 0],
                x: ['-50%'],
                y: ['-50%'],
              }}
              transition={{
                duration: 3,
                delay: ring.delay + j * 1,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </div>
      ))}

      {/* Org chart nodes + role labels */}
      {ROLES.map((role, i) => (
        <motion.div
          key={role.label}
          className="absolute pointer-events-none flex flex-col items-center gap-1.5"
          style={{ left: role.x, top: role.y, transform: 'translate(-50%, -50%)' }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: role.delay, duration: 0.7, type: 'spring', stiffness: 200 }}
        >
          {/* Node dot */}
          <div
            className="w-3.5 h-3.5 rounded-full border-2 border-primary/50 bg-primary/20 animate-orbit-glow"
            style={{ animationDelay: `${role.delay}s` }}
          />
          {/* Role label */}
          <span className="text-[8px] text-primary/40 font-mono uppercase tracking-wider whitespace-nowrap">
            {role.label}
          </span>
        </motion.div>
      ))}

      {/* Floating rising particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.startY,
            width: p.size,
            height: p.size,
            background: 'rgba(244,121,32,0.5)',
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
