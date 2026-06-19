'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import SectionHeading from '@/components/ui/SectionHeading';

const manufacturers = [
  {
    name: 'Caterpillar',
    short: 'CAT',
    tagline: 'Earthmoving & Power Systems',
    specialization: 'Excavators · Bulldozers · Motor Graders',
    image: '/images/fleet/excavator.jpg',
    accent: '#FFCD11',
  },
  {
    name: 'Komatsu',
    short: 'Komatsu',
    tagline: 'Heavy Construction Equipment',
    specialization: 'Hydraulic Excavators · Wheel Loaders',
    image: '/images/fleet/excavator_hero.png',
    accent: '#FFD700',
  },
  {
    name: 'JCB',
    short: 'JCB',
    tagline: 'Backhoe & Loader Solutions',
    specialization: 'Backhoe Loaders · Telehandlers · Compactors',
    image: '/images/fleet/jcb.jpg',
    accent: '#F47920',
  },
  {
    name: 'Volvo CE',
    short: 'Volvo CE',
    tagline: 'Construction Equipment',
    specialization: 'Wheel Loaders · Articulated Haulers',
    image: '/images/fleet/wheel_loader.png',
    accent: '#003057',
  },
  {
    name: 'Liebherr',
    short: 'Liebherr',
    tagline: 'Cranes & Lifting Solutions',
    specialization: 'Crawler Cranes · Tower Cranes',
    image: '/images/fleet/crane_project.png',
    accent: '#FFD100',
  },
  {
    name: 'Grove',
    short: 'Grove',
    tagline: 'Mobile Crane Excellence',
    specialization: 'All-Terrain · Rough-Terrain Cranes',
    image: '/images/fleet/crane.jpg',
    accent: '#E15A00',
  },
  {
    name: 'Tadano',
    short: 'Tadano',
    tagline: 'All-Terrain Lifting',
    specialization: 'All-Terrain · Truck-Mounted Cranes',
    image: '/images/services/crane_lifting.png',
    accent: '#1B4F8A',
  },
];

export default function OemEcosystemSection() {
  return (
    <section className="relative py-20 md:py-28 lg:py-32" id="brands">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(244,121,32,0.07)_0%,_transparent_65%)]" />
      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
        <SectionHeading
          title="Premium OEM Ecosystem"
          subtitle="Trusted global manufacturers — maintained to OEM standards for reliability across Oman's toughest projects."
          centered
          gradient
        />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted text-base max-w-3xl mx-auto mt-6 leading-relaxed"
        >
          From CAT excavators to Liebherr cranes, our fleet is sourced from tier-one OEMs with certified
          maintenance programs — giving PDO, port operators, and EPC contractors equipment they can trust.
        </motion.p>

        {/* OEM Image Cards Grid */}
        <div className="mt-14 md:mt-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6">
          {manufacturers.map((brand, i) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ delay: i * 0.07, duration: 0.55 }}
              className="oem-image-card group"
            >
              {/* Background image */}
              <div className="oem-image-bg">
                <Image
                  src={brand.image}
                  alt={`${brand.name} equipment`}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
              </div>

              {/* Gradient overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20 z-10" />
              <div
                className="absolute inset-0 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `radial-gradient(ellipse at bottom center, ${brand.accent}25 0%, transparent 65%)`,
                }}
              />

              {/* Top accent strip */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px] z-20 opacity-70 group-hover:opacity-100 transition-opacity duration-400"
                style={{ background: `linear-gradient(90deg, transparent, ${brand.accent}, transparent)` }}
              />

              {/* Content */}
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-5">
                {/* OEM Badge */}
                <div className="flex items-center gap-2 mb-3">
                  <div
                    className="px-2.5 py-1 rounded-md text-[10px] font-black tracking-widest uppercase text-black"
                    style={{ background: brand.accent }}
                  >
                    OEM
                  </div>
                  <div className="w-1 h-1 rounded-full bg-white/30" />
                  <span className="text-[10px] font-semibold text-white/50 uppercase tracking-wider">
                    Certified
                  </span>
                </div>

                {/* Brand name */}
                <h3 className="text-lg md:text-xl font-black font-[family-name:var(--font-heading)] text-white leading-tight mb-1 group-hover:text-white transition-colors drop-shadow-lg">
                  {brand.name}
                </h3>

                {/* Tagline */}
                <p className="text-xs font-semibold uppercase tracking-wider mb-2 transition-colors duration-300"
                  style={{ color: brand.accent }}>
                  {brand.tagline}
                </p>

                {/* Specialization — reveals on hover */}
                <p className="text-[11px] text-white/55 leading-relaxed max-h-0 overflow-hidden group-hover:max-h-10 group-hover:text-white/70 transition-all duration-500 ease-out">
                  {brand.specialization}
                </p>
              </div>
            </motion.div>
          ))}

          {/* Trust summary card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.55 }}
            className="oem-trust-summary-card group"
          >
            <div className="relative z-10 flex flex-col items-center justify-center text-center gap-3 p-6 h-full">
              {/* Animated ring */}
              <div className="relative w-16 h-16 mb-1">
                <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-0 rounded-full border border-primary/50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-black font-[family-name:var(--font-heading)] gradient-text">7+</span>
                </div>
              </div>
              <p className="text-sm font-semibold text-foreground leading-snug">
                Tier-One OEM Partners
              </p>
              <p className="text-xs text-muted leading-relaxed">
                OEM-certified parts & service support across Oman
              </p>
              <span className="mt-2 inline-block text-[10px] font-bold uppercase tracking-widest text-primary/80 border border-primary/20 rounded-full px-3 py-1">
                PDO-Ready Fleet
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
