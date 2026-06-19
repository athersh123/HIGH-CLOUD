'use client';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import PageTransition from '@/components/animations/PageTransition';
import PageAnimatedBackground, { type PageTheme } from '@/components/backgrounds/PageAnimatedBackground';
import type { ReactNode } from 'react';

interface PageShellProps {
  children: ReactNode;
  theme: PageTheme;
  bgImage?: string;
  showFooter?: boolean;
}

export default function PageShell({
  children,
  theme,
  bgImage,
  showFooter = true,
}: PageShellProps) {
  return (
    <PageTransition>
      <main className="relative min-h-screen">
        <PageAnimatedBackground theme={theme} image={bgImage} />
        <Navbar />
        {children}
        {showFooter && <Footer />}
      </main>
    </PageTransition>
  );
}
