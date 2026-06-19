'use client';

import { motion } from 'motion/react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/layout/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';

const industries = [
  {
    icon: '🏗️', name: 'Construction & Infrastructure', color: '#F47920',
    borderClass: 'sector-border-construction',
    image: '/images/fleet/excavator_hero.png',
    desc: 'Leasing comprehensive machinery spreads to support highway expansion, airport additions, and civil construction in Muscat, Sohar, and Salalah.',
    solutions: ['Mobile Crane setups', 'Crawler crane spreads', 'Excavator & loader fleets', 'Utility diesel generators', 'Compactor & grader assets', 'Lowbed permit logistics'],
    statTarget: 40, statSuffix: '+', statLabel: 'Civil Projects',
  },
  {
    icon: '🛢️', name: 'Oil & Gas', color: '#FF9F43',
    borderClass: 'sector-border-oil',
    image: '/images/fleet/generator.png',
    desc: 'Providing safety-certified, PDO-compliant equipment lease schedules and transportation in upstream desert drilling locations.',
    solutions: ['PDO-compliant diesel gensets', 'Zone-rated air compressors', 'Telescopic handlers', 'Lowbed rig-move transports', 'Auxiliary water & fuel tankers', 'Engineered lifting method statements'],
    statTarget: 99, statSuffix: '%', statLabel: 'PDO Compliance',
  },
  {
    icon: '📦', name: 'Logistics & Warehousing', color: '#FFB300',
    borderClass: 'sector-border-logistics',
    image: '/images/fleet/forklift.jpg',
    desc: 'Optimizing terminal supply chains, container movements, and warehouse setups at Oman\'s major economic zones.',
    solutions: ['High-capacity diesel forklifts', 'Reachstackers & yard trucks', 'Tow tractors & utility setups', 'Electric scissor lifts', 'Storage handling structures', 'Warehouse logistic sweeps'],
    statTarget: 20, statSuffix: '+', statLabel: 'Warehouse Assets',
  },
  {
    icon: '🛠️', name: 'Maintenance & Facilities', color: '#E15A00',
    borderClass: 'sector-border-maintenance',
    image: '/images/fleet/jcb.jpg',
    desc: 'Supplying modular power utilities, light towers, and aerial lifts to support industrial factory shutdowns and refinery turnaround operations.',
    solutions: ['Electric/Diesel scissor lifts', 'Articulated boom platforms', 'Silent utility generators', 'Mobile light tower sweeps', 'Welding machinery spreads', 'Air compressors & manifolds'],
    statTarget: 30, statSuffix: '+', statLabel: 'Industrial Shutdowns',
  },
  {
    icon: '🚢', name: 'Marine & Offshore', color: '#38BDF8',
    borderClass: 'sector-border-marine',
    image: '/images/fleet/crane_project.png',
    desc: 'Delivering flat-top barges, quayside lifts, and offshore rigging equipment to handle terminal loadouts and cargo operations.',
    solutions: ['Flat-top cargo barges', 'Industrial tugboat lease structures', 'Offshore heavy rigging', 'Quayside marine cranes', 'Mooring winch setups', 'Custom maritime transport'],
    statTarget: 15, statSuffix: '+', statLabel: 'Quayside Operations',
  },
  {
    icon: '⚡', name: 'Power & Utilities', color: '#10B981',
    borderClass: 'sector-border-power',
    image: '/images/fleet/generator.png',
    desc: 'Establishing synchronized backup electrical networks, emergency power packages, and grid development support machinery.',
    solutions: ['Synchronized genset packages', 'High-capacity load banks', 'Step-up transformer blocks', 'Air distribution networks', 'Fuel logistics planning', '24/7 technical operator teams'],
    statTarget: 50, statSuffix: 'MW+', statLabel: 'Power Grids',
  },
];

export default function IndustriesPage() {
  return (
    <PageShell theme="industries" bgImage="/images/fleet/generator.png">
      <PageHero
        tag="Industries"
        title={<>Sectors We <span className="gradient-text">Power</span></>}
        description="Deep operational expertise across industries that demand absolute fleet uptime, PDO safety compliance, and rapid mobilization across Oman."
        cta={[
          { label: 'Get a Quote', href: '/contact', variant: 'primary' },
          { label: 'Our Portfolio', href: '/portfolio', variant: 'outline' },
        ]}
      />

      <section className="section-spacing">
        <div className="container-wide flex flex-col gap-[80px]">
          {industries.map((ind, i) => (
            <motion.div
              key={ind.name}
              initial={{ opacity: 0, y: 48 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
            >
              <GlassCard className={`p-0 overflow-hidden group ${ind.borderClass}`}>
                <div className="grid grid-cols-1 lg:grid-cols-3">
                  {/* Image panel */}
                  <div className="relative h-56 lg:h-auto min-h-[240px] overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${ind.image}')`,
                        filter: 'grayscale(40%) sepia(10%)',
                      }}
                    />
                    <div
                      className="absolute inset-0"
                      style={{ background: `linear-gradient(90deg, rgba(9,11,14,0.0) 0%, rgba(9,11,14,0.85) 100%)` }}
                    />
                    {/* Icon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-6xl opacity-20 select-none">{ind.icon}</span>
                    </div>
                  </div>

                  {/* Main content */}
                  <div className="p-8 md:p-10 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
                          style={{ background: `${ind.color}18`, border: `1px solid ${ind.color}30` }}
                        >
                          {ind.icon}
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-heading)] group-hover:text-primary transition-colors">
                          {ind.name}
                        </h2>
                      </div>
                      <p className="text-muted text-lg leading-relaxed mb-8">{ind.desc}</p>
                    </div>
                    {/* Animated stat */}
                    <div className="flex items-center gap-4">
                      <AnimatedCounter
                        target={ind.statTarget}
                        suffix={ind.statSuffix}
                        label={ind.statLabel}
                      />
                      <a href="/contact" className="magnetic-btn magnetic-btn-primary text-white text-sm ml-auto">
                        Request Quote
                      </a>
                    </div>
                  </div>

                  {/* Solutions panel */}
                  <div className="p-8 md:p-10 border-t lg:border-t-0 lg:border-l border-white/[0.05] bg-white/[0.01]">
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-muted mb-6">Core Deliveries</h4>
                    <div className="space-y-3">
                      {ind.solutions.map((sol, j) => (
                        <motion.div
                          key={sol}
                          initial={{ opacity: 0, x: 12 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.06 }}
                          className="flex items-center gap-3 py-2.5 px-3 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] transition-colors border border-white/[0.03]"
                        >
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ backgroundColor: ind.color }} />
                          <span className="text-sm text-muted">{sol}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-spacing">
        <div className="max-w-[1000px] w-[90%] mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-heading)] mb-8">
              Custom operational <span className="gradient-text">scenarios</span>?
            </h2>
            <p className="text-muted text-xl mb-12 max-w-xl mx-auto leading-relaxed">We engineer rigging frameworks and mobilize specialized fleets for all industrial sectors in Oman.</p>
            <a href="/contact" className="magnetic-btn magnetic-btn-primary text-white">Contact Dispatch Office</a>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
