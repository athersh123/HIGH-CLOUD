'use client';

import { motion } from 'motion/react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  gradient?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  centered = false,
  gradient = false,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className={centered ? 'text-center' : ''}
    >
      {/* Decorative line */}
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: 60 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`h-1 rounded-full bg-gradient-to-r from-primary to-accent mb-6 ${
          centered ? 'mx-auto' : ''
        }`}
      />

      <h2
        className={`text-5xl md:text-7xl font-bold font-[family-name:var(--font-heading)] mb-4 leading-tight ${
          gradient ? 'gradient-text' : ''
        }`}
      >
        {title}
      </h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className={`text-muted text-lg max-w-2xl leading-relaxed ${
            centered ? 'mx-auto' : ''
          }`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
