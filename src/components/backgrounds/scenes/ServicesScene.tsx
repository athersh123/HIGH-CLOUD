'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const EQUIPMENT_SLIDES = [
  { src: '/images/fleet/crane.jpg', label: 'Cranes & Heavy Lifting' },
  { src: '/images/fleet/excavator.jpg', label: 'Excavators' },
  { src: '/images/fleet/jcb.jpg', label: 'JCB & Telehandlers' },
  { src: '/images/fleet/forklift.jpg', label: 'Forklifts' },
  { src: '/images/fleet/wheel_loader.png', label: 'Wheel Loaders' },
  { src: '/images/fleet/bulldozer.png', label: 'Bulldozers' },
];

const SLIDE_DURATION = 5000;

// Animated equipment SVG silhouettes floating in the background
const CraneSilhouette = ({ style }: { style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 120 180"
    className="animate-equipment-float"
    style={style}
    aria-hidden="true"
  >
    {/* Crane mast */}
    <rect x="55" y="80" width="8" height="95" fill="rgba(244,121,32,0.07)" />
    {/* Boom arm */}
    <line x1="59" y1="85" x2="105" y2="40" stroke="rgba(244,121,32,0.07)" strokeWidth="4" />
    {/* Counter-boom */}
    <line x1="59" y1="85" x2="20" y2="110" stroke="rgba(244,121,32,0.07)" strokeWidth="3" />
    {/* Hook line */}
    <line x1="95" y1="50" x2="95" y2="75" stroke="rgba(244,121,32,0.05)" strokeWidth="1.5" />
    {/* Hook */}
    <path d="M91 75 Q91 82 95 82 Q99 82 99 75" fill="none" stroke="rgba(244,121,32,0.05)" strokeWidth="2" />
    {/* Base */}
    <rect x="38" y="170" width="42" height="10" rx="2" fill="rgba(244,121,32,0.07)" />
    {/* Wheels */}
    <ellipse cx="48" cy="180" rx="7" ry="5" fill="rgba(244,121,32,0.05)" />
    <ellipse cx="70" cy="180" rx="7" ry="5" fill="rgba(244,121,32,0.05)" />
  </svg>
);

const ExcavatorSilhouette = ({ style }: { style?: React.CSSProperties }) => (
  <svg
    viewBox="0 0 150 100"
    className="animate-equipment-float"
    style={{ ...style, animationDelay: '3s', animationDuration: '15s' }}
    aria-hidden="true"
  >
    {/* Body */}
    <rect x="30" y="45" width="70" height="40" rx="4" fill="rgba(244,121,32,0.06)" />
    {/* Cab */}
    <rect x="55" y="25" width="40" height="25" rx="3" fill="rgba(244,121,32,0.07)" />
    {/* Boom */}
    <path d="M35 50 L10 25" stroke="rgba(244,121,32,0.07)" strokeWidth="6" strokeLinecap="round" />
    {/* Arm */}
    <path d="M10 25 L0 50" stroke="rgba(244,121,32,0.06)" strokeWidth="5" strokeLinecap="round" />
    {/* Bucket */}
    <path d="M0 50 L-5 65 L10 68 L15 55 Z" fill="rgba(244,121,32,0.06)" />
    {/* Tracks */}
    <rect x="25" y="82" width="80" height="14" rx="6" fill="rgba(244,121,32,0.08)" />
  </svg>
);

const FLOATING_PARTICLES = Array.from({ length: 25 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 1,
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 10,
}));

export default function ServicesScene() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % EQUIPMENT_SLIDES.length);
    }, SLIDE_DURATION);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Equipment crossfade slideshow */}
      <AnimatePresence>
        <motion.div
          key={currentSlide}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${EQUIPMENT_SLIDES[currentSlide].src}')`,
            filter: 'grayscale(70%) sepia(20%)',
          }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 0.13, scale: 1.08 }}
          exit={{ opacity: 0, scale: 1.12 }}
          transition={{ duration: 2, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {/* Deep cinematic overlay — left-heavy */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/98 via-background/88 to-background/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background/90" />

      {/* Orange ambient spotlight that drifts */}
      <motion.div
        className="absolute top-0 left-0 w-[70%] h-[70%] pointer-events-none"
        animate={{
          x: ['-10%', '15%', '-10%'],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: 'radial-gradient(ellipse at 20% 40%, rgba(244,121,32,0.2) 0%, transparent 60%)',
        }}
      />

      {/* Hex grid overlay */}
      <div className="absolute inset-0 bg-hex-grid animate-hex-scroll opacity-40" />

      {/* Floating equipment silhouettes */}
      <div className="absolute left-[5%] bottom-[15%] w-24 h-40 opacity-100">
        <CraneSilhouette />
      </div>
      <div className="absolute right-[8%] top-[20%] w-32 h-24 opacity-100">
        <ExcavatorSilhouette />
      </div>
      <div className="absolute left-[30%] top-[10%] w-16 h-32 opacity-60">
        <CraneSilhouette style={{ animationDelay: '5s', animationDuration: '16s' }} />
      </div>

      {/* Current slide label */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`label-${currentSlide}`}
          className="absolute bottom-12 right-12 pointer-events-none"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 0.4, x: 0 }}
          exit={{ opacity: 0, x: -10 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-mono text-primary/60 uppercase tracking-[0.3em]">
            {EQUIPMENT_SLIDES[currentSlide].label}
          </span>
        </motion.div>
      </AnimatePresence>

      {/* Slide progress dots */}
      <div className="absolute bottom-8 right-12 flex gap-1.5 pointer-events-none">
        {EQUIPMENT_SLIDES.map((_, i) => (
          <motion.div
            key={i}
            className="rounded-full bg-primary/30"
            animate={{
              width: i === currentSlide ? 20 : 4,
              opacity: i === currentSlide ? 0.8 : 0.2,
            }}
            style={{ height: 4 }}
            transition={{ duration: 0.4 }}
          />
        ))}
      </div>

      {/* Floating dust particles */}
      {FLOATING_PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: 'rgba(244,121,32,0.4)',
          }}
          animate={{ y: [0, -40, 0], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity }}
        />
      ))}

      {/* Scan line */}
      <div className="scan-line-container" />
    </div>
  );
}
