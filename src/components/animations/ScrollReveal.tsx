'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';
import type { ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
}

export default function ScrollReveal({
  children,
  className = '',
  y = 48,
  stagger = 0.08,
}: ScrollRevealProps) {
  const ref = useScrollReveal<HTMLDivElement>({ y, stagger });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
