'use client';

import { motion } from 'motion/react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const stats = [
  { target: 150, suffix: '+', label: 'Fleet Units', icon: '🏗️', desc: 'Premium heavy equipment ready to deploy' },
  { target: 24, suffix: '/7', label: 'Support', icon: '📞', desc: 'Round-the-clock technical assistance' },
  { target: 99, suffix: '%', label: 'Availability', icon: '✅', desc: 'Guaranteed uptime across all assets' },
  { target: 10, suffix: '+', label: 'Years Experience', icon: '🏆', desc: 'Proven track record in Oman' },
  { target: 1000, suffix: '+', label: 'Projects Completed', icon: '📋', desc: 'Landmark deliveries across sectors' },
  { target: 50, suffix: '+', label: 'Certified Operators', icon: '👷', desc: 'PDO & OEM trained personnel' },
];

export default function EquipmentStatsSection() {
  return (
    <section className="relative py-20 md:py-28" id="stats">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(244,121,32,0.06)_0%,_transparent_65%)]" />
      <div className="absolute inset-0 bg-grid opacity-[0.03]" />

      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-tag mb-6 inline-flex">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            By The Numbers
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] gradient-text mt-6 mb-4">
            Equipment Statistics
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Numbers that demonstrate HighCloud&apos;s capacity, reliability, and commitment to Oman&apos;s industrial growth.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ delay: i * 0.08, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="stat-premium-card group"
            >
              {/* Orange glow top accent */}
              <div className="stat-card-accent" />

              {/* Animated background pulse */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{ background: 'radial-gradient(ellipse at top center, rgba(244,121,32,0.06) 0%, transparent 65%)' }}
              />

              <div className="relative z-10 flex flex-col items-center text-center p-6 md:p-8">
                {/* Icon */}
                <div className="text-3xl mb-4 transition-transform duration-400 group-hover:scale-110">
                  {stat.icon}
                </div>

                {/* Animated counter */}
                <div className="mb-2">
                  <AnimatedCounter
                    target={stat.target}
                    suffix={stat.suffix}
                    label={stat.label}
                    duration={2.5}
                    compact
                  />
                </div>

                {/* Separator */}
                <div className="w-8 h-px bg-primary/30 my-3 group-hover:w-16 transition-all duration-500" />

                {/* Description */}
                <p className="text-xs text-muted/70 leading-relaxed max-w-[160px] group-hover:text-muted transition-colors duration-300">
                  {stat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-28 pt-12 border-t border-white/5 flex flex-col sm:flex-row items-center justify-center gap-5 text-center"
        >
          <p className="text-muted text-sm">
            Ready to add these assets to your next project?
          </p>
          <a
            href="#contact"
            className="magnetic-btn magnetic-btn-primary text-white text-sm px-8 py-3.5"
          >
            Request a Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
