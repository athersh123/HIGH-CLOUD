'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

const PROJECT_IMAGES = [
  { src: '/images/fleet/crane_project.png', x: '5%', y: '8%', w: 280, h: 180, speed: 0.12, delay: 0 },
  { src: '/images/fleet/excavator_hero.png', x: '62%', y: '5%', w: 220, h: 150, speed: 0.06, delay: 0.3 },
  { src: '/images/fleet/crane.jpg', x: '35%', y: '50%', w: 200, h: 130, speed: 0.18, delay: 0.6 },
  { src: '/images/fleet/bulldozer.png', x: '70%', y: '55%', w: 240, h: 155, speed: 0.09, delay: 0.9 },
  { src: '/images/fleet/generator.png', x: '2%', y: '60%', w: 180, h: 120, speed: 0.15, delay: 0.2 },
];

const GHOST_CARDS = [
  { x: '8%', y: '15%', w: 260, h: 160, speed: 0.1, variant: 'construction' },
  { x: '60%', y: '10%', w: 200, h: 130, speed: 0.06, variant: 'lifting' },
  { x: '40%', y: '45%', w: 180, h: 120, speed: 0.14, variant: 'transport' },
  { x: '75%', y: '50%', w: 220, h: 140, speed: 0.08, variant: 'marine' },
  { x: '5%', y: '58%', w: 160, h: 110, speed: 0.12, variant: 'power' },
  { x: '25%', y: '20%', w: 140, h: 90, speed: 0.16, variant: 'earthmoving' },
];

const STATS = [
  { value: '9', label: 'Projects' },
  { value: '5', label: 'Sectors' },
  { value: '400+', label: 'Deployments' },
  { value: '150+', label: 'Units Deployed' },
];

const PARTICLES = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  x: `${Math.random() * 100}%`,
  y: `${Math.random() * 100}%`,
  size: Math.random() * 2 + 1,
  delay: Math.random() * 10,
  duration: 8 + Math.random() * 12,
}));

function ParallaxImageTile({
  src, x, y, w, h, speed, delay, scrollY,
}: {
  src: string; x: string; y: string; w: number; h: number; speed: number; delay: number;
  scrollY: ReturnType<typeof useScroll>['scrollY'];
}) {
  const yTranslate = useTransform(scrollY, [0, 1000], [0, speed * 400]);

  return (
    <motion.div
      className="absolute rounded-xl overflow-hidden pointer-events-none"
      style={{ left: x, top: y, width: w, height: h, y: yTranslate }}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, duration: 1.2 }}
    >
      <div
        className="w-full h-full bg-cover bg-center animate-slow-zoom"
        style={{
          backgroundImage: `url('${src}')`,
          opacity: 0.12,
          filter: 'grayscale(80%) sepia(20%)',
        }}
      />
      {/* Card frame */}
      <div className="absolute inset-0 border border-primary/8 rounded-xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/60 rounded-xl" />
    </motion.div>
  );
}

export default function PortfolioScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden">
      {/* Hex grid */}
      <div className="absolute inset-0 bg-hex-grid animate-hex-scroll opacity-50" />

      {/* Orange ambient glow — top */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[40%] pointer-events-none"
        animate={{ opacity: [0.08, 0.16, 0.08] }}
        transition={{ duration: 8, repeat: Infinity }}
        style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(244,121,32,0.18) 0%, transparent 60%)' }}
      />

      {/* Parallax project image tiles */}
      {PROJECT_IMAGES.map((img, i) => (
        <ParallaxImageTile key={i} {...img} scrollY={scrollY} />
      ))}

      {/* Ghost card layer — parallax at different depth */}
      {GHOST_CARDS.map((card, i) => {
        const yT = useTransform(scrollY, [0, 1000], [0, card.speed * 300]);
        return (
          <motion.div
            key={i}
            className="absolute rounded-2xl border border-primary/5 bg-primary/[0.015] pointer-events-none"
            style={{ left: card.x, top: card.y, width: card.w, height: card.h, y: yT }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.15, duration: 1 }}
          >
            <div className="absolute top-2 left-3 text-[7px] text-primary/25 font-mono uppercase tracking-wider">
              {card.variant}
            </div>
          </motion.div>
        );
      })}

      {/* Floating stat belt */}
      <motion.div
        className="absolute top-20 left-1/2 -translate-x-1/2 stat-strip pointer-events-none"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 0.6, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
      >
        {STATS.map((stat, i) => (
          <div key={stat.label} className="flex items-center gap-2">
            {i > 0 && <div className="stat-strip-divider" />}
            <div className="text-center">
              <div className="text-primary font-bold text-base font-mono leading-none">{stat.value}</div>
              <div className="text-muted/50 text-[8px] uppercase tracking-wider mt-0.5">{stat.label}</div>
            </div>
          </div>
        ))}
      </motion.div>

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            background: 'rgba(244,121,32,0.45)',
          }}
          animate={{ y: [0, -30, 0], opacity: [0, 0.5, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity }}
        />
      ))}

      {/* Scan line */}
      <div className="scan-line-container" />
    </div>
  );
}
