'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { MapPin, Wrench, Clock, CheckCircle2, Circle, ArrowRight, Calendar } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const featuredProjects = [
  {
    title: 'Port Construction – Oman',
    category: 'Marine & Ports',
    location: 'Duqm Special Economic Zone, Oman',
    equipment: 'Crawler Cranes (250T), Mobile Cranes, Excavators, Wheel Loaders',
    duration: '18 months',
    value: 'OMR 12M+ equipment deployment',
    status: 'Completed',
    image: '/images/fleet/crane_project.png',
  },
  {
    title: 'Oil & Gas Facility',
    category: 'Oil & Gas',
    location: 'Fahud Oil Field, Interior Oman',
    equipment: '500kVA Generators, Forklifts, Telehandlers, Light Towers',
    duration: 'Ongoing',
    value: 'OMR 8.5M+ rental contract',
    status: 'Ongoing',
    image: '/images/fleet/generator.png',
  },
  {
    title: 'Industrial Plant Expansion',
    category: 'Industrial',
    location: 'Sohar Industrial Port, Oman',
    equipment: 'Mobile Cranes (150T), JCB Backhoes, Heavy Forklifts, Compactors',
    duration: '24 months',
    value: 'OMR 9.8M+ project support',
    status: 'Ongoing',
    image: '/images/fleet/wheel_loader.png',
  },
  {
    title: 'Highway Infrastructure',
    category: 'Infrastructure',
    location: 'Muscat–Nizwa Highway Corridor',
    equipment: 'Excavators, Bulldozers, Compactors, Water Tankers, Motor Graders',
    duration: '14 months',
    value: 'OMR 6.2M+ fleet mobilization',
    status: 'Completed',
    image: '/images/fleet/bulldozer.png',
  },
];

export default function FeaturedProjectsSection() {
  return (
    <section className="relative section-spacing" id="projects">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(244,121,32,0.05)_0%,_transparent_60%)]" />
      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
        <SectionHeading
          title="Featured Projects"
          subtitle="Landmark deployments across ports, oil fields, highways, and industrial plants — delivered with zero compromise on safety."
          centered
          gradient
        />

        <div className="mt-14 md:mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {featuredProjects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="featured-project-card group"
            >
              {/* Image */}
              <div className="relative h-[260px] md:h-[290px] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/50 to-transparent" />

                {/* Status badge */}
                <div className="absolute top-5 left-5 z-10">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full backdrop-blur-md border text-xs font-bold uppercase tracking-wider ${
                    project.status === 'Completed'
                      ? 'bg-black/60 border-green-500/30 text-green-400'
                      : 'bg-black/60 border-primary/30 text-primary'
                  }`}>
                    {project.status === 'Completed'
                      ? <CheckCircle2 className="w-3.5 h-3.5" />
                      : <Circle className="w-3.5 h-3.5 animate-pulse" />
                    }
                    {project.status}
                  </span>
                </div>

                {/* Duration badge — top right */}
                <div className="absolute top-5 right-5 z-10">
                  <span className="project-duration-badge">
                    <Calendar className="w-3 h-3" />
                    {project.duration}
                  </span>
                </div>

                {/* Category — bottom of image */}
                <div className="absolute bottom-5 left-5 z-10">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-primary/90 bg-black/50 backdrop-blur-sm rounded-full px-3 py-1 border border-primary/20">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Body */}
              <div className="p-6 md:p-8 flex flex-col flex-1 justify-center">
                <h3 className="text-xl md:text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-5 group-hover:text-primary transition-colors leading-snug">
                  {project.title}
                </h3>

                <div className="space-y-5 flex-1">
                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-muted/60 mb-0.5">Location</div>
                      <span className="text-sm text-muted">{project.location}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Wrench className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-muted/60 mb-0.5">Equipment Used</div>
                      <span className="text-sm text-muted">{project.equipment}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Clock className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-widest text-muted/60 mb-0.5">Duration</div>
                      <span className="text-sm text-muted">{project.duration}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                  <span className="text-xs font-bold text-muted/50">
                    {project.value}
                  </span>
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-light transition-colors group/link"
                  >
                    View Case Study
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link href="/portfolio" className="magnetic-btn magnetic-btn-outline">
            View Full Portfolio
          </Link>
        </div>
      </div>
    </section>
  );
}
