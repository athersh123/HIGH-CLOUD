'use client';

import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';

const TIMELINE_NODES = [
  { year: '2016', x: '50%', delay: 0 },
  { year: '2018', x: '52%', delay: 0.6 },
  { year: '2020', x: '48%', delay: 1.2 },
  { year: '2022', x: '51%', delay: 1.8 },
  { year: '2024', x: '49%', delay: 2.4 },
  { year: '2026', x: '50%', delay: 3.0 },
];

const FLOATING_STATS = [
  { label: '150+', sub: 'Units', x: '8%', delay: 0, duration: 14 },
  { label: '99%', sub: 'Uptime', x: '78%', delay: 2, duration: 18 },
  { label: '10yr', sub: 'In Oman', x: '22%', delay: 4, duration: 16 },
  { label: '24/7', sub: 'Support', x: '65%', delay: 6, duration: 12 },
  { label: 'PDO', sub: 'Certified', x: '88%', delay: 1, duration: 20 },
];

const PARTICLES = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  startY: `${60 + Math.random() * 40}%`,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 12,
  duration: 10 + Math.random() * 14,
}));

export default function AboutScene() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Construction project image — slow zoom */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
        style={{
          backgroundImage: "url('/images/fleet/crane_project.png')",
          opacity: 0.12,
          filter: 'grayscale(60%) sepia(30%)',
          transformOrigin: 'center center',
        }}
      />

      {/* Deep dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

      {/* Right-side orange radial glow emitter */}
      <motion.div
        className="absolute top-0 right-0 w-[60%] h-[60%] pointer-events-none"
        animate={{ opacity: [0.08, 0.18, 0.08] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(ellipse at 80% 30%, rgba(244,121,32,0.25) 0%, transparent 65%)',
        }}
      />

      {/* Bottom ambient glow */}
      <div
        className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(244,121,32,0.04) 0%, transparent 100%)' }}
      />

      {/* Hex grid overlay */}
      <div className="absolute inset-0 bg-hex-grid animate-hex-scroll opacity-60" />

      {/* Timeline vertical axis + nodes */}
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        {/* Vertical line */}
        <motion.div
          className="absolute w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent"
          style={{ left: '50%', top: '10%', bottom: '10%' }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={{ scaleY: 1, opacity: 1 }}
          transition={{ duration: 3, ease: 'easeOut' }}
        />

        {TIMELINE_NODES.map((node, i) => (
          <motion.div
            key={node.year}
            className="absolute flex flex-col items-center gap-1"
            style={{ left: node.x, top: `${15 + i * 12}%`, transform: 'translateX(-50%)' }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.7, 0.4], scale: [0, 1.2, 1] }}
            transition={{ delay: node.delay, duration: 1.2, repeat: Infinity, repeatDelay: 8 }}
          >
            <div className="w-2.5 h-2.5 rounded-full bg-primary animate-orbit-glow" />
            <span className="text-[9px] text-primary/50 font-mono font-bold tracking-wider">{node.year}</span>
          </motion.div>
        ))}
      </div>

      {/* Floating stat labels */}
      {FLOATING_STATS.map((stat) => (
        <motion.div
          key={stat.label}
          className="absolute flex flex-col items-center pointer-events-none"
          style={{ left: stat.x, bottom: '5%' }}
          animate={{ y: [0, -120, -240], opacity: [0, 0.35, 0] }}
          transition={{
            duration: stat.duration,
            delay: stat.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <div className="text-primary font-bold font-mono text-lg leading-none">{stat.label}</div>
          <div className="text-muted/40 text-[9px] font-medium uppercase tracking-widest">{stat.sub}</div>
        </motion.div>
      ))}

      {/* Rising dust particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            bottom: '-4px',
            width: p.size,
            height: p.size,
            background: 'rgba(244,121,32,0.5)',
          }}
          animate={{ y: [0, -300], opacity: [0, 0.6, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Scan line — industrial feel */}
      <div className="scan-line-container" />
    </div>
  );
}
