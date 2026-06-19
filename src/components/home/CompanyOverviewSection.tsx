'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const stats = [
  { target: 150, suffix: '+', label: 'Fleet Units' },
  { target: 24, suffix: '/7', label: 'Support Coverage' },
  { target: 99, suffix: '%', label: 'Fleet Availability' },
  { target: 10, suffix: '+', label: 'Years in Oman' },
];

const highlights = [
  'Oman-wide service coverage across all governorates',
  'PDO-approved safety protocols & certified operators',
  'ISO 9001 quality management systems',
  'Full maintenance & technical support programs',
];

function CheckIcon() {
  return (
    <svg
      className="w-5 h-5 text-primary flex-shrink-0 mt-0.5"
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle cx="12" cy="12" r="11" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M7.5 12.5l3 3 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CompanyOverviewSection() {
  return (
    <section className="relative section-spacing" id="about">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center_left,_rgba(244,121,32,0.06)_0%,_transparent_55%)]" />

      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
          >
            <SectionHeading
              title="About HighCloud"
              subtitle="Powering Oman's largest projects with world-class equipment and uncompromising safety."
            />

            <p className="text-muted text-lg leading-relaxed mt-8 mb-10 max-w-xl">
              HighCloud Trading LLC is a leading heavy equipment rental and logistics
              company based in Muscat, Oman. We provide comprehensive fleet solutions
              for construction, oil &amp; gas, marine, and infrastructure projects
              across the Sultanate.
            </p>

            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 + i * 0.1, duration: 0.45 }}
                  className="about-highlight"
                >
                  <CheckIcon />
                  <span className="text-foreground/90 text-base leading-relaxed font-medium">
                    {item}
                  </span>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-10"
            >
              <Link href="/about" className="magnetic-btn magnetic-btn-primary text-white">
                Learn More About Us
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="relative rounded-3xl overflow-hidden h-[340px] md:h-[380px] border border-white/8 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.6)] group">
              <Image
                src="/images/fleet/crane.jpg"
                alt="HighCloud Heavy Equipment Fleet"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-transparent to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#090B0E]/50 to-transparent" />
              <div className="absolute bottom-6 left-6 z-10">
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-sm font-semibold text-white">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  150+ Units Active
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                >
                  <GlassCard
                    hover3D
                    glowColor="rgba(244, 121, 32, 0.12)"
                    className="p-6 text-center hero-stat-card !p-6"
                  >
                    <AnimatedCounter
                      target={stat.target}
                      suffix={stat.suffix}
                      label={stat.label}
                      duration={2.2}
                      compact
                    />
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
