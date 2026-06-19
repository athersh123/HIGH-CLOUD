'use client';

import { motion } from 'motion/react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import ScrollReveal from '@/components/animations/ScrollReveal';

const stats = [
  { target: 150, suffix: '+', label: 'Heavy Fleet Units' },
  { target: 500, suffix: '+', label: 'Projects Completed' },
  { target: 50, suffix: '+', label: 'Corporate Clients' },
  { target: 10, suffix: '+', label: 'Years in Oman' },
];

export default function HeroStatsBand() {
  return (
    <section className="relative py-16 md:py-24 border-y border-white/5 bg-black/50 backdrop-blur-md">
      <div className="container-max px-6">
        <ScrollReveal className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="hero-stat-card text-center"
            >
              <AnimatedCounter
                target={stat.target}
                suffix={stat.suffix}
                label={stat.label}
                duration={2.5}
                compact
              />
            </motion.div>
          ))}
        </ScrollReveal>
      </div>
    </section>
  );
}
