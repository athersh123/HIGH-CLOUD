'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import { ArrowRight, Eye } from 'lucide-react';

const fleetItems = [
  {
    name: 'Excavators',
    image: '/images/fleet/excavator.jpg',
    specs: ['20T – 80T', 'CAT / Komatsu'],
    desc: 'CAT & Komatsu excavators for trenching, grading, and mass excavation.',
  },
  {
    name: 'Mobile Cranes',
    image: '/images/fleet/crane.jpg',
    specs: ['25T – 500T', 'Liebherr / Tadano'],
    desc: 'Liebherr & Tadano mobile cranes with certified operators.',
  },
  {
    name: 'Crawler Cranes',
    image: '/images/fleet/crane_project.png',
    specs: ['50T – 750T', 'Heavy Lift'],
    desc: 'Heavy-duty crawler cranes for offshore and infrastructure lifting.',
  },
  {
    name: 'JCB Backhoe Loaders',
    image: '/images/fleet/jcb.jpg',
    specs: ['3CX / 4CX', 'Multi-Purpose'],
    desc: 'Versatile backhoe loaders for construction & utility projects.',
  },
  {
    name: 'Forklifts',
    image: '/images/fleet/forklift.jpg',
    specs: ['3T – 25T', 'RT / Warehouse'],
    desc: 'Warehouse and rough-terrain forklifts for material handling.',
  },
  {
    name: 'Wheel Loaders',
    image: '/images/fleet/wheel_loader.png',
    specs: ['3m³ – 7m³', 'Volvo CE'],
    desc: 'High-performance loaders for aggregate and bulk material operations.',
  },
  {
    name: 'Bulldozers',
    image: '/images/fleet/bulldozer.png',
    specs: ['D6 – D10', 'CAT Class'],
    desc: 'CAT bulldozers for land clearing, grading, and road construction.',
  },
  {
    name: 'Generators',
    image: '/images/fleet/generator.png',
    specs: ['100 – 1250kVA', 'Prime / Standby'],
    desc: 'Prime and standby diesel generators for construction and oil & gas.',
  },
];

export default function FleetShowcaseSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="relative section-spacing" id="fleet-showcase">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(244,121,32,0.04)_0%,_transparent_55%)]" />

      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
        <SectionHeading
          title="Our Fleet"
          subtitle="Premium heavy equipment maintained to OEM standards, ready for rapid deployment across Oman."
          centered
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10 mt-16 items-stretch">
          {fleetItems.map((item, i) => {
            const isHovered = hoveredIndex === i;

            return (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: i * 0.08, duration: 0.55, ease: 'easeOut' }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="fleet-card group h-full"
              >
                {/* Image area */}
                <div className="fleet-card-image">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className={`object-cover transition-transform duration-700 ease-out ${
                      isHovered ? 'scale-110' : 'scale-100'
                    }`}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-10" />
                  <div className="absolute top-4 left-4 z-20">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-xs font-semibold text-white/90">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                      Available
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="fleet-card-body">
                  {/* Spec badges */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {item.specs.map((spec) => (
                      <span
                        key={spec}
                        className="inline-block px-2.5 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary-light text-xs font-semibold tracking-wide"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-white leading-snug mb-3 group-hover:text-primary transition-colors">
                    {item.name}
                  </h3>

                  <p className="text-muted text-sm leading-relaxed flex-1 line-clamp-3 mb-auto">
                    {item.desc}
                  </p>

                  {/* ── Action buttons — 16px gap, equal width, premium padding ── */}
                  <div className="fleet-card-actions">
                    <Link
                      href="/portfolio"
                      className="fleet-action-btn fleet-action-btn-outline"
                    >
                      <Eye className="w-4 h-4 shrink-0" />
                      <span>View Details</span>
                    </Link>
                    <Link
                      href="/contact"
                      className="fleet-action-btn fleet-action-btn-primary"
                    >
                      <span>Request Quote</span>
                      <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
