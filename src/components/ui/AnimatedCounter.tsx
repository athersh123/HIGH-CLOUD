'use client';

import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useTransform, animate, useInView } from 'motion/react';

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  compact?: boolean;
}

export default function AnimatedCounter({
  target,
  suffix = '',
  prefix = '',
  duration = 2,
  label,
  compact = false,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (isInView && !hasAnimated.current) {
      hasAnimated.current = true;
      animate(count, target, {
        duration,
        ease: 'easeOut',
      });
    }
  }, [isInView, target, duration, count]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div className={`font-black font-[family-name:var(--font-heading)] gradient-text mb-2 tracking-tight ${
        compact ? 'text-3xl md:text-4xl' : 'text-5xl md:text-6xl lg:text-7xl mb-3'
      }`}>
        {prefix}
        <motion.span>{rounded}</motion.span>
        {suffix}
      </div>
      <span className={`font-semibold tracking-wider text-muted uppercase ${compact ? 'text-xs' : 'text-sm'}`}>{label}</span>
    </div>
  );
}
