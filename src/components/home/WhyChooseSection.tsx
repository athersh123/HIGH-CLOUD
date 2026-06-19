'use client';

import { type ReactNode } from 'react';
import { motion } from 'motion/react';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';

/* ──────────────────────────────────────────────────────────
   Inline SVG icons — industrial style, no emoji
   ────────────────────────────────────────────────────────── */

const icons: Record<string, ReactNode> = {
  clock: (
    <svg
      className="w-12 h-12"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="24" cy="24" r="20" />
      <path d="M24 12v12l8 4" />
      <path d="M24 4v2" strokeWidth="3" />
      <path d="M24 42v2" strokeWidth="3" />
      <path d="M4 24H6" strokeWidth="3" />
      <path d="M42 24h2" strokeWidth="3" />
    </svg>
  ),
  truck: (
    <svg
      className="w-12 h-12"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="2" y="14" width="28" height="18" rx="2" />
      <path d="M30 22h8l6 6v4h-14V22z" />
      <circle cx="14" cy="36" r="4" />
      <circle cx="38" cy="36" r="4" />
      <path d="M10 14V10a2 2 0 012-2h14a2 2 0 012 2v4" />
    </svg>
  ),
  cog: (
    <svg
      className="w-12 h-12"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="24" cy="24" r="8" />
      <path d="M24 4l2 5h-4l2-5z" />
      <path d="M24 44l-2-5h4l-2 5z" />
      <path d="M4 24l5-2v4l-5-2z" />
      <path d="M44 24l-5 2v-4l5 2z" />
      <path d="M9.86 9.86l4.24 2.83-2.83 2.83-1.41-5.66z" />
      <path d="M38.14 38.14l-4.24-2.83 2.83-2.83 1.41 5.66z" />
      <path d="M9.86 38.14l2.83-4.24 2.83 2.83-5.66 1.41z" />
      <path d="M38.14 9.86l-2.83 4.24-2.83-2.83 5.66-1.41z" />
    </svg>
  ),
  shield: (
    <svg
      className="w-12 h-12"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M24 4L6 12v12c0 11.11 7.68 21.47 18 24 10.32-2.53 18-12.89 18-24V12L24 4z" />
      <path d="M16 24l5 5 11-11" strokeWidth="3" />
    </svg>
  ),
  badge: (
    <svg
      className="w-12 h-12"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="8" y="6" width="32" height="36" rx="4" />
      <path d="M16 6V4a4 4 0 018 0v2" />
      <path d="M24 6V4" />
      <line x1="16" y1="18" x2="32" y2="18" />
      <line x1="16" y1="24" x2="28" y2="24" />
      <line x1="16" y1="30" x2="24" y2="30" />
      <circle cx="30" cy="34" r="6" fill="none" />
      <path d="M28 34l2 2 4-4" />
    </svg>
  ),
  price: (
    <svg
      className="w-12 h-12"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 26L22 4l22 4-4 22-18 18L4 26z" />
      <circle cx="34" cy="14" r="4" />
      <path d="M18 22v10" strokeWidth="2.5" />
      <path d="M14 26c0-2.21 1.79-4 4-4s4 1.79 4 4-1.79 4-4 4" />
      <path d="M22 28c0 2.21-1.79 4-4 4s-4-1.79-4-4" />
    </svg>
  ),
};

const reasons = [
  {
    title: '24/7 Support',
    desc: 'Round-the-clock technical support and emergency response teams stationed across Oman.',
    icon: 'clock',
  },
  {
    title: 'Fast Mobilization',
    desc: 'Equipment deployed within 24–48 hours from our strategically located yards.',
    icon: 'truck',
  },
  {
    title: 'Modern Fleet',
    desc: 'Late-model equipment from CAT, Komatsu, Liebherr, and JCB maintained to OEM standards.',
    icon: 'cog',
  },
  {
    title: 'Certified Operators',
    desc: 'OPITO and third-party certified operators with extensive Oman project experience.',
    icon: 'shield',
  },
  {
    title: 'PDO Approved',
    desc: 'Full compliance with Petroleum Development Oman HSE requirements and IVMS tracking.',
    icon: 'badge',
  },
  {
    title: 'Competitive Pricing',
    desc: 'Transparent day-rate and monthly rental structures with flexible contract terms.',
    icon: 'price',
  },
];

export default function WhyChooseSection() {
  return (
    <section className="relative section-spacing" id="why-choose">
      {/* Background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_rgba(244,121,32,0.05)_0%,_transparent_60%)]" />

      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
        <SectionHeading
          title="Why Choose HighCloud"
          subtitle="Industry-leading reliability, safety, and performance for every project scale."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mt-16">
          {reasons.map((reason, i) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.55, ease: 'easeOut' }}
            >
              <GlassCard
                hover3D
                glowColor="rgba(244, 121, 32, 0.12)"
                className="p-8 lg:p-10 h-full group"
              >
                {/* Icon in orange-tinted circle */}
                <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-7 group-hover:bg-primary/15 group-hover:border-primary/35 transition-all duration-400 text-primary">
                  {icons[reason.icon]}
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-3 group-hover:text-primary-light transition-colors duration-300 leading-snug">
                  {reason.title}
                </h3>

                {/* Description */}
                <p className="text-muted text-sm leading-relaxed">
                  {reason.desc}
                </p>

                {/* Decorative bottom accent line */}
                <div className="mt-6 h-[2px] w-12 rounded-full bg-gradient-to-r from-primary/60 to-transparent group-hover:w-20 transition-all duration-500" />
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
