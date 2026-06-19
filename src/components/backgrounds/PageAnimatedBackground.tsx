'use client';

import dynamic from 'next/dynamic';
import { motion } from 'motion/react';

const AboutScene = dynamic(() => import('./scenes/AboutScene'), { ssr: false });
const ServicesScene = dynamic(() => import('./scenes/ServicesScene'), { ssr: false });
const IndustriesScene = dynamic(() => import('./scenes/IndustriesScene'), { ssr: false });
const PortfolioScene = dynamic(() => import('./scenes/PortfolioScene'), { ssr: false });
const CareersScene = dynamic(() => import('./scenes/CareersScene'), { ssr: false });
const ContactScene = dynamic(() => import('./scenes/ContactScene'), { ssr: false });

export type PageTheme =
  | 'about'
  | 'services'
  | 'industries'
  | 'portfolio'
  | 'careers'
  | 'contact'
  | 'blog';

interface PageAnimatedBackgroundProps {
  theme: PageTheme;
  image?: string;
}

export default function PageAnimatedBackground({ theme, image }: PageAnimatedBackgroundProps) {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none film-grain" aria-hidden="true">
      {/* Real photo base layer — higher opacity for impact */}
      {image && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${image}')`,
            opacity: 0.11,
            filter: 'grayscale(60%) sepia(25%)',
          }}
        />
      )}

      {/* Deep dark base — less crushing than before so images breathe */}
      <div className="absolute inset-0 bg-gradient-to-b from-background/92 via-background/88 to-background/95" />

      {/* Per-theme accent glow — top radial */}
      <motion.div
        className="absolute inset-0 opacity-40"
        animate={{ opacity: [0.28, 0.48, 0.28] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: `radial-gradient(ellipse at 50% 0%, ${accentForTheme(theme)} 0%, transparent 55%)`,
        }}
      />

      {/* Side glow — unique per theme */}
      <motion.div
        className="absolute inset-0"
        animate={{ opacity: [0.15, 0.30, 0.15] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        style={{
          background: `radial-gradient(ellipse at ${sideGlowPosition(theme)}, ${accentForTheme(theme)} 0%, transparent 50%)`,
        }}
      />

      {/* Subtle grid */}
      <div className="absolute inset-0 bg-grid opacity-[0.045]" />

      {/* Scene layer */}
      {theme === 'about' && <AboutScene />}
      {theme === 'services' && <ServicesScene />}
      {theme === 'industries' && <IndustriesScene />}
      {theme === 'portfolio' && <PortfolioScene />}
      {theme === 'careers' && <CareersScene />}
      {(theme === 'contact' || theme === 'blog') && <ContactScene />}
    </div>
  );
}

function accentForTheme(theme: PageTheme): string {
  const map: Record<PageTheme, string> = {
    about:      'rgba(244,121,32,0.18)',
    services:   'rgba(255,159,67,0.16)',
    industries: 'rgba(225,90,0,0.16)',
    portfolio:  'rgba(255,192,72,0.14)',
    careers:    'rgba(244,121,32,0.14)',
    contact:    'rgba(16,185,129,0.12)',
    blog:       'rgba(244,121,32,0.10)',
  };
  return map[theme];
}

function sideGlowPosition(theme: PageTheme): string {
  const map: Record<PageTheme, string> = {
    about:      '90% 40%',
    services:   '10% 50%',
    industries: '50% 100%',
    portfolio:  '80% 20%',
    careers:    '15% 60%',
    contact:    '85% 45%',
    blog:       '50% 80%',
  };
  return map[theme];
}
