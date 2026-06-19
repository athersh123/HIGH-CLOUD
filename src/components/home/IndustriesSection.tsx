'use client';

import { motion } from 'motion/react';
import Link from 'next/link';
import { industries } from '@/data/site';
import { Fuel, Building2, Landmark, Ship, Warehouse, Zap, ArrowRight, type LucideIcon } from 'lucide-react';

const industryIconMap: Record<string, LucideIcon> = {
  'Construction & Infrastructure': Building2,
  'Oil & Gas': Fuel,
  'Logistics & Warehousing': Warehouse,
  'Maintenance & Facilities': Landmark,
  'Marine & Offshore': Ship,
  'Power & Utilities': Zap,
};

const accentColors = [
  { border: 'rgba(244,121,32,0.35)', glow: 'rgba(244,121,32,0.08)', icon: '#F47920', tag: 'from-orange-500/20 to-red-500/10' },
  { border: 'rgba(56,189,248,0.30)', glow: 'rgba(56,189,248,0.06)', icon: '#38BDF8', tag: 'from-blue-500/15 to-cyan-500/8' },
  { border: 'rgba(251,191,36,0.30)', glow: 'rgba(251,191,36,0.06)', icon: '#FBBF24', tag: 'from-yellow-500/15 to-orange-400/8' },
  { border: 'rgba(20,184,166,0.30)', glow: 'rgba(20,184,166,0.06)', icon: '#14B8A6', tag: 'from-teal-500/15 to-blue-500/8' },
  { border: 'rgba(168,85,247,0.30)', glow: 'rgba(168,85,247,0.06)', icon: '#A855F7', tag: 'from-purple-500/15 to-pink-500/8' },
  { border: 'rgba(16,185,129,0.30)', glow: 'rgba(16,185,129,0.06)', icon: '#10B981', tag: 'from-green-500/15 to-emerald-500/8' },
];

export default function IndustriesSection() {
  return (
    <section className="relative section-spacing" id="industries">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(244,121,32,0.05)_0%,_transparent_60%)]" />
      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 rounded-full bg-gradient-to-r from-primary to-accent mx-auto mb-8"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-6">
            Industries We Serve
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Specialized heavy equipment fleets tailored to Oman&apos;s key industrial sectors.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {industries.map((industry, i) => {
            const Icon = industryIconMap[industry.name] || Zap;
            const accent = accentColors[i % accentColors.length];
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ delay: i * 0.09, duration: 0.6 }}
                className="industry-premium-card group"
              >
                {/* Hover gradient bloom */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(ellipse at top left, ${accent.glow} 0%, transparent 65%)` }}
                />

                <div className="relative z-10 flex flex-col h-full p-8 md:p-10">
                  {/* Icon */}
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-all duration-400 group-hover:scale-110 shrink-0"
                    style={{
                      background: `${accent.icon}15`,
                      border: `1px solid ${accent.icon}30`,
                    }}
                  >
                    <Icon className="w-7 h-7" style={{ color: accent.icon }} />
                  </div>

                  {/* Title */}
                  <h3
                    className="text-xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-4 leading-snug transition-colors duration-300"
                    style={{ '--hover-color': accent.icon } as React.CSSProperties}
                  >
                    <span className="group-hover:text-[var(--hover-color)] transition-colors duration-300">
                      {industry.name}
                    </span>
                  </h3>

                  {/* Description */}
                  <p className="text-muted text-[15px] leading-relaxed flex-1 mb-6">
                    {industry.desc}
                  </p>

                  {/* Divider */}
                  <div className="h-px bg-white/5 mb-5" />

                  {/* CTA */}
                  <Link
                    href="/industries"
                    className="inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group/cta"
                    style={{ color: `${accent.icon}CC` }}
                  >
                    <span className="group-hover/cta:text-white transition-colors duration-300">
                      Explore Fleet
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-1.5"
                      style={{ color: accent.icon }}
                    />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
