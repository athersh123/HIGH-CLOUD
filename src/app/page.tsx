'use client';

import dynamic from 'next/dynamic';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticleField from '@/components/ui/ParticleField';
import MouseFollower from '@/components/ui/MouseFollower';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

import DustParticles from '@/components/ui/DustParticles';
import PageTransition from '@/components/animations/PageTransition';
import FleetShowcaseSection from '@/components/home/FleetShowcaseSection';
import CompanyOverviewSection from '@/components/home/CompanyOverviewSection';
import ServicesSection from '@/components/home/ServicesSection';
import FeaturedProjectsSection from '@/components/home/FeaturedProjectsSection';
import IndustriesSection from '@/components/home/IndustriesSection';
import WhyChooseSection from '@/components/home/WhyChooseSection';
import FleetAnalyticsDashboard from '@/components/home/FleetAnalyticsDashboard';
import ContactSection from '@/components/home/ContactSection';
import OemEcosystemSection from '@/components/home/OemEcosystemSection';

import { testimonials } from '@/data/site';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-background" />,
});

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.93]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 140]);
  // Parallax depth layers
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const fgY = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <PageTransition>
    <main className="relative">
      <MouseFollower />
      <Navbar />

      {/* ===== HERO — cinematic, minimal, above the fold ===== */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
        className="relative min-h-screen flex items-center overflow-hidden"
        id="hero"
      >
        {/* BG layer — deepest, most parallax */}
        <motion.div
          style={{ y: bgY }}
          className="absolute inset-0 -top-20 bg-cover bg-center bg-no-repeat"
          aria-hidden="true"
          role="presentation"
        >
          <div
            className="absolute inset-0 animate-parallax-drift"
            style={{ backgroundImage: "url('/images/hero_bg.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
        </motion.div>

        {/* Dark cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/98 via-black/85 to-black/55 z-[1]" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/75 z-[1]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_20%,_rgba(0,0,0,0.85)_100%)] z-[1] pointer-events-none" />

        {/* Industrial orange lighting — right-side radial */}
        <motion.div
          className="absolute inset-0 z-[1] pointer-events-none"
          animate={{ opacity: [0.12, 0.22, 0.12] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{ background: 'radial-gradient(ellipse at 78% 42%, rgba(244,121,32,0.22) 0%, transparent 52%)' }}
        />
        {/* Secondary warm fill */}
        <motion.div
          className="absolute inset-0 z-[1] pointer-events-none"
          animate={{ opacity: [0.08, 0.14, 0.08] }}
          transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          style={{ background: 'radial-gradient(ellipse at 20% 70%, rgba(255,159,67,0.12) 0%, transparent 50%)' }}
        />

        {/* Mid parallax — 3D scene */}
        <motion.div style={{ y: midY }} className="absolute inset-0 z-[2]">
          <HeroScene />
        </motion.div>

        {/* Foreground elements */}
        <motion.div style={{ y: fgY }} className="absolute inset-0 z-[2] pointer-events-none">
          <div className="absolute inset-0 bg-grid opacity-[0.05]" />
          <DustParticles />
          <ParticleField className="absolute inset-0" count={45} />
        </motion.div>

        {/* Hero content — premium spacing */}
        <div className="relative z-10 container-max px-6 md:px-10 pt-36 md:pt-40 pb-28 md:pb-32 w-full">
          <div className="max-w-[820px] relative flex flex-col">
            {/* Animated radial orange glow behind heading */}
            <motion.div
              className="absolute -top-20 -left-20 w-[420px] h-[420px] rounded-full pointer-events-none z-[-1]"
              style={{
                background: 'radial-gradient(circle, rgba(244,121,32,0.20) 0%, rgba(244,121,32,0.04) 55%, transparent 100%)',
                filter: 'blur(60px)'
              }}
              animate={{
                scale: [1, 1.15, 1],
                opacity: [0.7, 0.9, 0.7],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Eyebrow tag */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="mb-8"
            >
              <span className="section-tag">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                Muscat · Sohar · Duqm · Salalah
              </span>
            </motion.div>

            {/* Heading - 4 lines with staggered reveal */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.75rem] font-bold font-[family-name:var(--font-heading)] leading-[1.12] tracking-[-0.02em] text-white flex flex-col gap-1 md:gap-2">
              {/* Line 1 */}
              <motion.span
                initial={{ opacity: 0, x: -60, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                OMAN&apos;S TRUSTED
              </motion.span>

              {/* Line 2 */}
              <motion.span
                initial={{ opacity: 0, x: -60, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                HEAVY EQUIPMENT
              </motion.span>

              {/* Line 3 - orange glow */}
              <motion.span
                initial={{ opacity: 0, x: -60, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                <span className="relative inline-block text-primary glow-text">
                  &amp; LOGISTICS
                  <span className="absolute -inset-x-6 inset-y-1 bg-primary/10 blur-3xl rounded-full z-[-1] pointer-events-none animate-pulse-glow" />
                </span>
              </motion.span>

              {/* Line 4 - orange glow */}
              <motion.span
                initial={{ opacity: 0, x: -60, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                <span className="relative inline-block text-primary glow-text">
                  PARTNER
                  <span className="absolute -inset-x-6 inset-y-1 bg-primary/10 blur-3xl rounded-full z-[-1] pointer-events-none animate-pulse-glow" />
                </span>
              </motion.span>
            </h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 md:mt-10 text-lg sm:text-xl md:text-[21px] md:leading-[1.75] text-white/85 leading-relaxed font-normal max-w-[640px] [text-shadow:0_2px_24px_rgba(0,0,0,0.8)]"
            >
              Providing cranes, excavators, loaders, forklifts, earthmoving equipment and industrial rental solutions across Oman.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 md:mt-12 flex flex-col sm:flex-row items-start sm:items-center gap-4 md:gap-5"
            >
              <a href="#contact" className="magnetic-btn magnetic-btn-primary text-white text-center min-w-[200px]">
                Request Quote
              </a>
              <a href="#fleet" className="magnetic-btn magnetic-btn-outline text-center min-w-[200px]">
                Explore Fleet
              </a>
            </motion.div>

            {/* Animated Stat Cards */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="mt-10 md:mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-5"
            >
              {[
                { value: '150+', label: 'Fleet Units' },
                { value: '24/7', label: 'Support' },
                { value: '99%', label: 'Availability' },
                { value: '10+', label: 'Years Experience' },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 1.6 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="hero-stat-card group flex flex-col items-center justify-center text-center h-[82px] px-3 py-0"
                >
                  <div className="text-xl sm:text-2xl font-bold font-[family-name:var(--font-heading)] text-primary glow-counter leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs text-muted/70 font-medium uppercase tracking-wider leading-tight mt-1.5">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] text-muted/40 tracking-[0.3em] uppercase font-medium">Discover More</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-white/12 flex items-start justify-center pt-1.5"
          >
            <div className="w-1 h-2 rounded-full bg-primary/70" />
          </motion.div>
        </motion.div>
      </motion.section>

      <div className="section-divider" />

      {/* ===== 2. FLEET SHOWCASE SECTION ===== */}
      <div id="fleet">
        <FleetShowcaseSection />
      </div>

      <div className="section-divider" />

      {/* ===== 3. COMPANY OVERVIEW SECTION ===== */}
      <CompanyOverviewSection />

      <div className="section-divider" />

      {/* ===== 4. SERVICES SECTION ===== */}
      <ServicesSection />

      <div className="section-divider" />

      {/* ===== FEATURED PROJECTS (after Services) ===== */}
      <FeaturedProjectsSection />

      <div className="section-divider" />

      {/* ===== 5. INDUSTRIES SECTION ===== */}
      <IndustriesSection />

      <div className="section-divider" />

      {/* ===== WHY CHOOSE HIGHCLOUD SECTION ===== */}
      <WhyChooseSection />

      <div className="section-divider" />

      {/* ===== 8. TESTIMONIALS SECTION ===== */}
      <section className="relative section-spacing overflow-hidden" id="testimonials">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(244,121,32,0.06)_0%,_transparent_60%)]" />
        <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
          <SectionHeading
            title="What Contractors Say"
            subtitle="Hear from regional project directors who rely on HighCloud to complete operations."
            centered
            gradient
          />

          <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <GlassCard hover3D glowColor="rgba(244, 121, 32, 0.15)" className="h-full p-10 md:p-12 relative flex flex-col justify-between group">
                  {/* Decorative quote mark */}
                  <div className="absolute top-6 right-8 text-white/[0.03] text-8xl font-serif select-none pointer-events-none group-hover:text-primary/[0.05] transition-colors duration-500">
                    &ldquo;
                  </div>

                  <div>
                    <div className="flex gap-1 mb-6">
                      {[...Array(t.rating)].map((_, j) => (
                        <span key={j} className="text-warning text-lg">★</span>
                      ))}
                    </div>
                    <p className="text-foreground/90 text-lg md:text-xl leading-relaxed mb-8 italic font-medium">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-6">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-black text-base">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-base text-foreground">{t.name}</div>
                      <div className="text-xs text-muted font-medium">{t.role}</div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ===== OEM ECOSYSTEM ===== */}
      <OemEcosystemSection />

      <div className="section-divider" />

      {/* ===== 9. FLEET ANALYTICS DASHBOARD SECTION ===== */}
      <FleetAnalyticsDashboard />

      <div className="section-divider" />

      {/* ===== 10. CONTACT CTA + FORM SECTION ===== */}
      <ContactSection />

      <Footer />
    </main>
    </PageTransition>
  );
}
