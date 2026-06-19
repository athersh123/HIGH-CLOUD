'use client';

import { motion } from 'motion/react';
import type { ReactNode } from 'react';

interface PageHeroProps {
  tag?: string;
  title: ReactNode;
  description: string;
  cta?: { label: string; href: string; variant?: 'primary' | 'outline' }[];
  align?: 'center' | 'left';
}

export default function PageHero({
  tag,
  title,
  description,
  cta,
  align = 'center',
}: PageHeroProps) {
  const isCenter = align === 'center';

  return (
    <section className="relative overflow-hidden" style={{ paddingTop: '11rem', paddingBottom: '7rem' }}>
      {/* Subtle bottom fade into page content */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-0" />

      <div
        className={`relative z-10 max-w-[1400px] w-[90%] mx-auto px-4 ${isCenter ? 'text-center' : 'text-left'}`}
      >
        {/* Tag */}
        {tag && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className={`mb-8 ${isCenter ? 'flex justify-center' : ''}`}
          >
            <span className="inline-flex items-center gap-2 section-tag">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {tag}
            </span>
          </motion.div>
        )}

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className={`font-bold font-[family-name:var(--font-heading)] leading-[1.08] tracking-tight mb-8
            text-5xl sm:text-6xl md:text-7xl lg:text-8xl
            ${isCenter ? 'max-w-5xl mx-auto' : 'max-w-4xl'}
          `}
        >
          {title}
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.25 }}
          className={`text-xl md:text-2xl lg:text-[1.5rem] text-muted/85 leading-relaxed
            ${isCenter ? 'max-w-2xl mx-auto' : 'max-w-2xl'}
          `}
        >
          {description}
        </motion.p>

        {/* Optional CTA buttons */}
        {cta && cta.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className={`mt-12 flex flex-col sm:flex-row gap-4 ${isCenter ? 'justify-center' : ''}`}
          >
            {cta.map((btn) => (
              <a
                key={btn.label}
                href={btn.href}
                className={`magnetic-btn ${btn.variant === 'outline' ? 'magnetic-btn-outline' : 'magnetic-btn-primary text-white'}`}
              >
                {btn.label}
              </a>
            ))}
          </motion.div>
        )}

        {/* Decorative accent line below */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: 'easeOut' }}
          className={`mt-16 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent
            ${isCenter ? 'max-w-xs mx-auto' : 'max-w-xs'}
          `}
          style={{ transformOrigin: isCenter ? 'center' : 'left' }}
        />
      </div>
    </section>
  );
}
