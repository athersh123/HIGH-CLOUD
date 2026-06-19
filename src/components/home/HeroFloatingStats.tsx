'use client';

import { motion } from 'motion/react';
import GlassCard from '@/components/ui/GlassCard';

interface StatItem {
  value: string;
  label: string;
  sub: string;
}

const stats: StatItem[] = [
  { value: '150+', label: 'Heavy Fleet Units', sub: 'PDO-compliant equipment' },
  { value: '10+', label: 'Years in Oman', sub: 'Unmatched local expertise' },
  { value: '99%', label: 'Fleet Availability', sub: 'Zero project delays' },
  { value: '24/7', label: 'Support Coverage', sub: 'Rapid dispatch response' },
];

export default function HeroFloatingStats() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-12 max-w-5xl mx-auto w-full relative z-20">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 + index * 0.12, ease: 'easeOut' }}
        >
          <GlassCard
            hover3D
            glowColor="rgba(244, 121, 32, 0.15)"
            className="p-5 md:p-6 text-center h-full flex flex-col justify-center border border-white/5 bg-black/30 backdrop-blur-md hover:border-primary/30 transition-all group"
          >
            <div className="text-3xl md:text-4xl font-extrabold font-[family-name:var(--font-heading)] text-primary group-hover:scale-105 transition-transform duration-300">
              {stat.value}
            </div>
            <div className="text-sm font-bold text-foreground mt-1 mb-0.5 tracking-wide">
              {stat.label}
            </div>
            <div className="text-xs text-muted">
              {stat.sub}
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
}
