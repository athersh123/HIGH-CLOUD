'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import { portfolio } from '@/data/site';
import Link from 'next/link';

const gridSpans = [
  'md:col-span-2 lg:col-span-2 h-[450px]',
  'md:col-span-1 lg:col-span-1 h-[450px]',
  'md:col-span-1 lg:col-span-1 h-[450px]',
  'md:col-span-2 lg:col-span-2 h-[450px]',
  'md:col-span-2 lg:col-span-2 h-[450px]',
  'md:col-span-1 lg:col-span-1 h-[450px]',
];

export default function ProjectsGallery() {
  return (
    <section className="relative section-spacing" id="projects">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(244,121,32,0.04)_0%,_transparent_60%)]" />
      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 rounded-full bg-gradient-to-r from-primary to-accent mx-auto mb-8"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-6">
            Featured Projects
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Landmark deployments across Oman&apos;s highways, industrial plants, oil fields, and port developments.
          </p>
        </motion.div>

        {/* Bento-style grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolio.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className={`group ${gridSpans[i] || 'h-[450px]'}`}
            >
              <div className="premium-card overflow-hidden h-full flex flex-col relative">
                {/* Image */}
                <div className="absolute inset-0 z-0">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 opacity-60 group-hover:opacity-80"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                </div>

                {/* Category badge */}
                <div className="absolute top-6 left-6 z-10">
                  <span className="text-xs font-bold tracking-wider uppercase px-4 py-2 rounded-lg bg-black/60 text-orange-400 border border-orange-500/30 backdrop-blur-md">
                    {project.category}
                  </span>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 inset-x-0 p-10 z-10 flex flex-col justify-end">
                  <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-heading)] text-white mb-3 group-hover:text-orange-400 transition-colors leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-muted text-base leading-relaxed mb-6 max-w-xl">{project.desc}</p>

                  {/* Tags / Stats bar */}
                  <div className="pt-5 border-t border-white/10 flex items-center justify-between">
                    <div className="flex flex-wrap items-center gap-2">
                      {project.tags?.map((tag) => (
                        <span key={tag} className="text-xs font-semibold text-orange-400 tracking-wider uppercase bg-orange-500/10 px-2 py-1 rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/contact" className="magnetic-btn magnetic-btn-outline">
            Partner With Us For Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
