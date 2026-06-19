'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/layout/PageHero';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const categories = ['All', 'Lifting', 'Transport', 'Power', 'Earthmoving', 'Marine'];

const projects = [
  {
    title: 'Muscat Airport Runway Expansion',
    category: 'Earthmoving',
    image: '/images/fleet/excavator_hero.png',
    desc: 'Supplied a coordinated fleet of 12 heavy excavators, loaders, and compactors for primary tarmac preparation.',
    tech: ['Excavators', 'Loaders', 'Muscat', 'Infrastructure'],
    result: 'Completed 15 days ahead of schedule',
    tall: true,
  },
  {
    title: 'Duqm Refinery Module Lift',
    category: 'Lifting',
    image: '/images/fleet/crane.jpg',
    desc: 'Overhead structural steel positioning and rigging lift configurations using 300T and 500T mobile crane complexes.',
    tech: ['Mobile Cranes', 'Lifting Plans', 'Duqm', 'Oil & Gas'],
    result: 'Zero incidents over 120 critical lifts',
    tall: false,
  },
  {
    title: 'PDO Fahud Temporary Grid',
    category: 'Power',
    image: '/images/fleet/generator.png',
    desc: 'Leased synchronized diesel genset layout providing 10MW continuous power for drilling support facilities.',
    tech: ['Gensets', '10MW Capacity', 'Fahud', 'PDO'],
    result: '99.98% electrical uptime record',
    tall: false,
  },
  {
    title: 'Sohar Steel Plant Shutdown',
    category: 'Lifting',
    image: '/images/fleet/crane_project.png',
    desc: 'Rigging supervisor crews and telescopic handlers deployed for high-elevation structural steel swap outs during shutdown.',
    tech: ['Rigging Crews', 'Telehandlers', 'Sohar', 'Industrial'],
    result: 'Completed in a tight 48-hour window',
    tall: true,
  },
  {
    title: 'Salalah LNG Pipeline Haulage',
    category: 'Transport',
    image: '/images/fleet/bulldozer.png',
    desc: 'Logistic mobilization of over-dimensional gas pipe structures across remote terrains with lowbed trailers.',
    tech: ['Heavy Trailers', 'Logistic Escorts', 'Salalah', 'Pipeline'],
    result: '150 heavy loads mobilized safely',
    tall: false,
  },
  {
    title: 'Port of Sohar Dredging Support',
    category: 'Marine',
    image: '/images/fleet/crane_project.png',
    desc: 'Barge leasing and heavy quayside crane setups assisting loading of maritime rock anchors.',
    tech: ['Flat-top Barges', 'Marine Cranes', 'Sohar', 'Marine'],
    result: '50,000 tons of material dispatched',
    tall: false,
  },
  {
    title: 'Ibri Solar Farm Site Grading',
    category: 'Earthmoving',
    image: '/images/fleet/wheel_loader.png',
    desc: 'Mobilized bulldozers, motor graders, and water tankers for flat site preparation across a 2-square-km desert tract.',
    tech: ['Bulldozers', 'Graders', 'Ibri', 'Renewables'],
    result: '100% terrain specification matched',
    tall: true,
  },
  {
    title: 'Mina Al Fahal Refinery Refit',
    category: 'Lifting',
    image: '/images/fleet/forklift.jpg',
    desc: 'Supplied high-reach articulated scissor lifts and diesel lighting arrays for day/night refinery maintenance shutdown.',
    tech: ['Scissor Lifts', 'Light Towers', 'Muscat', 'Refinery'],
    result: 'Supported 300+ maintenance workers',
    tall: false,
  },
  {
    title: 'Duqm Jetty Cargo Loadout',
    category: 'Marine',
    image: '/images/fleet/crane.jpg',
    desc: 'Flat-top barge supply and rigging equipment for maritime shipping of heavy concrete breakwater modules.',
    tech: ['Barges', 'Rigging Winches', 'Duqm', 'Maritime'],
    result: 'Loadout of 120 concrete blocks',
    tall: false,
  },
];

const STAT_ITEMS = [
  { target: 9, suffix: '', label: 'Projects' },
  { target: 5, suffix: '', label: 'Sectors' },
  { target: 400, suffix: '+', label: 'Equipment Days' },
  { target: 0, suffix: 'LTI', label: 'Lost Time Incidents' },
];

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <PageShell theme="portfolio" bgImage="/images/fleet/crane.jpg">
      <PageHero
        tag="Portfolio"
        title={<>Our <span className="gradient-text">Projects</span></>}
        description="Major contract deployments where HighCloud Trading LLC supplied machinery and logistics solutions across Oman."
        cta={[
          { label: 'Submit RFQ', href: '/contact', variant: 'primary' },
          { label: 'Our Services', href: '/services', variant: 'outline' },
        ]}
      />

      {/* Stats strip */}
      <section className="py-16 px-6">
        <div className="container-wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
            {STAT_ITEMS.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <AnimatedCounter target={s.target} suffix={s.suffix} label={s.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider container-wide" />

      <section className="section-spacing">
        <div className="container-wide">
          {/* Filter tabs */}
          <div className="flex flex-wrap gap-3 justify-center mb-20">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer border ${
                  activeFilter === cat
                    ? 'bg-gradient-to-r from-primary to-accent text-white border-transparent shadow-lg shadow-primary/20'
                    : 'glass text-muted hover:text-foreground border-white/8 hover:border-primary/25'
                }`}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
              >
                {cat}
              </motion.button>
            ))}
          </div>
 
          {/* Masonry grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="masonry-grid"
            >
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.title}
                  className="masonry-item group"
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: idx * 0.05 }}
                >
                  <div className="rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.025] hover:border-primary/25 transition-all duration-500 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1">
                    {/* Project image */}
                    <div
                      className={`relative overflow-hidden ${project.tall ? 'h-64' : 'h-48'}`}
                    >
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                        style={{
                          backgroundImage: `url('${project.image}')`,
                          filter: 'grayscale(50%) sepia(15%)',
                          opacity: 0.7,
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/90" />
                      {/* Category badge */}
                      <div className="absolute top-4 left-4">
                        <span className="text-xs font-bold text-primary bg-primary/15 border border-primary/25 px-3 py-1 rounded-full backdrop-blur-sm">
                          {project.category}
                        </span>
                      </div>
                    </div>
 
                    {/* Content */}
                    <div className="p-8">
                      <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] mb-3 group-hover:text-primary transition-colors leading-snug">
                        {project.title}
                      </h3>
                      <p className="text-muted leading-relaxed mb-5 text-base">{project.desc}</p>

                      {/* Result badge */}
                      <div className="flex items-center gap-2 mb-5 p-3 rounded-xl bg-success/5 border border-success/15">
                        <svg className="w-4 h-4 text-success flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm text-success font-medium">{project.result}</span>
                      </div>

                      {/* Tech tags */}
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((t) => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.04] text-muted border border-white/[0.06]">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="section-spacing">
        <div className="max-w-[1000px] w-[90%] mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-heading)] mb-8">
              Need a Sourcing <span className="gradient-text">Estimate</span>?
            </h2>
            <p className="text-muted text-xl mb-12 max-w-xl mx-auto leading-relaxed">Tell us your specific equipment requirements and we will build a comprehensive mobilization plan.</p>
            <a href="/contact" className="magnetic-btn magnetic-btn-primary text-white">Submit RFQ Inquiry</a>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
