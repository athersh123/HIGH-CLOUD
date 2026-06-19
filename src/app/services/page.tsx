'use client';

import { motion } from 'motion/react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/layout/PageHero';
import GlassCard from '@/components/ui/GlassCard';
import SectionHeading from '@/components/ui/SectionHeading';
import { Construction, Cpu, ShieldAlert, Zap, Truck, Anchor, Compass, Wrench, Handshake } from 'lucide-react';

const services = [
  {
    icon: Construction, title: 'Cranes & Heavy Lifting', tagline: 'Lift with Precision',
    desc: 'Comprehensive lifting services with high-capacity mobile, crawler, and tower cranes managed by certified riggers.',
    features: ['Mobile cranes up to 500T', 'Crawler cranes & configurations', 'Tower crane rentals', 'Certified operators & riggers', 'Engineered lift planning', 'Third-party load testing'],
    image: '/images/fleet/crane.jpg',
    color: '#F47920',
  },
  {
    icon: Cpu, title: 'Earthmoving Equipment', tagline: 'Shift Earth Efficiently',
    desc: 'Powerful excavators, loaders, bulldozers, and graders for site preparation and mass excavation projects.',
    features: ['Heavy excavators (20T-50T)', 'Wheel loaders & attachments', 'Bulldozers & graders', 'Site prep & clearance', 'Experienced crew supply', 'Durable attachment options'],
    image: '/images/fleet/excavator.jpg',
    color: '#FF9F43',
  },
  {
    icon: ShieldAlert, title: 'Access & Lifting', tagline: 'Reach Safe Heights',
    desc: 'Safe elevated work platform solutions, including telehandlers, boom lifts, scissor lifts, and forklifts.',
    features: ['Telehandlers (3T-5T)', 'Rough terrain boom lifts', 'Electric & diesel scissor lifts', 'Industrial forklifts', 'Safe work platform bounds', 'Rigid safety inspections'],
    image: '/images/fleet/jcb.jpg',
    color: '#E15A00',
  },
  {
    icon: Zap, title: 'Power & Utilities', tagline: 'Energize Your Site',
    desc: 'Robust prime-power diesel generators, air compressors, light towers, and heavy welders.',
    features: ['Diesel generators (50-1000kVA)', 'Air compressors & tools', 'Mobile light towers', 'Heavy industrial welders', 'PDO compliance packaging', 'Auxiliary fuel tanks'],
    image: '/images/fleet/generator.png',
    color: '#10B981',
  },
  {
    icon: Truck, title: 'Logistics & Transport', tagline: 'Mobilize Cargo Quickly',
    desc: 'Specialized heavy haulage, including lowbed trailers, flatbeds, water tankers, and fuel delivery fleets.',
    features: ['Lowbed heavy trailers', 'Flatbed logistic trucks', 'Water tankers & sprays', 'Fuel delivery trucks', 'Over-dimensional load escort', 'Oman road permit assistance'],
    image: '/images/fleet/bulldozer.png',
    color: '#FFB300',
  },
  {
    icon: Anchor, title: 'Marine & Offshore Support', tagline: 'Navigate Cargo Smoothly',
    desc: 'Specialist marine equipment and logistics support, including tugboats, flat-top barges, and marine cranes.',
    features: ['Flat-top cargo barges', 'Industrial tugboat leases', 'Marine crane vessels', 'Jetty loadout support', 'Mooring & rigging gear', 'Port logistics clearance'],
    image: '/images/fleet/crane_project.png',
    color: '#38BDF8',
  },
  {
    icon: Compass, title: 'Lifting & Rigging Plans', tagline: 'Plan Before You Lift',
    desc: 'Engineered lift planning, AutoCAD sketches, rigging method statements, and certified personnel support.',
    features: ['AutoCAD lifting plans', 'Rigging calculations', 'Method statements', 'Risk assessments', 'Lifting supervisors', 'Rigging tool inspection'],
    image: '/images/fleet/forklift.jpg',
    color: '#F47920',
  },
  {
    icon: Wrench, title: 'Maintenance & Support', tagline: 'Zero Site Downtime',
    desc: '24/7 on-site repair services, certified preventative maintenance programs, and spare parts supply.',
    features: ['24/7 mobile field service', 'OEM mechanical diagnostic', 'On-site parts inventory', 'Preventative lubrication', 'Load testing certification', 'Fast dispatch service'],
    image: '/images/fleet/wheel_loader.png',
    color: '#FF9F43',
  },
  {
    icon: Handshake, title: 'Cross-Hire & Sourcing', tagline: 'Complete Your Spreads',
    desc: 'Strategic procurement and machinery cross-hire capabilities to complete complex equipment spreads.',
    features: ['Global partner sourcing', 'Specialty asset procurement', 'Contract coordination', 'Fleet audit assessments', 'Logistical centralization', 'Custom hire durations'],
    image: '/images/fleet/excavator_hero.png',
    color: '#E15A00',
  },
];

export default function ServicesPage() {
  return (
    <PageShell theme="services" bgImage="/images/fleet/wheel_loader.png">
      <PageHero
        tag="Our Services"
        title={<>Heavy Equipment & <span className="gradient-text">Logistics</span></>}
        description="Comprehensive machinery solutions and engineering support designed to keep Omani project sites running efficiently."
        cta={[
          { label: 'Request Quote', href: '/contact', variant: 'primary' },
          { label: 'View Fleet', href: '/#fleet', variant: 'outline' },
        ]}
      />

      <section className="section-spacing">
        <div className="container-wide flex flex-col gap-[220px]">
            {services.map((service, i) => {
              const IconComponent = service.icon;
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 48 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7 }}
                  className="w-full"
                >
                  <GlassCard className="p-0 overflow-hidden group">
                    <div className={`grid grid-cols-1 lg:grid-cols-2 ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                      {/* Equipment image panel */}
                      <div
                        className={`relative h-64 lg:h-auto min-h-[280px] overflow-hidden ${i % 2 === 1 ? 'lg:order-2' : ''}`}
                      >
                        <div
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                          style={{
                            backgroundImage: `url('${service.image}')`,
                            filter: 'grayscale(30%) sepia(15%)',
                          }}
                        />
                        {/* Overlay */}
                        <div
                          className="absolute inset-0"
                          style={{
                            background: `linear-gradient(${i % 2 === 1 ? '270deg' : '90deg'}, rgba(9,11,14,0.95) 0%, rgba(9,11,14,0.4) 100%)`,
                          }}
                        />
                        {/* Large icon watermark */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/5 select-none">
                          <IconComponent className="w-24 h-24 stroke-[1]" />
                        </div>
                        {/* Tagline badge */}
                        <div className="absolute bottom-6 left-6">
                          <span
                            className="text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full"
                            style={{ color: service.color, background: `${service.color}18`, border: `1px solid ${service.color}30` }}
                          >
                            {service.tagline}
                          </span>
                        </div>
                      </div>

                      {/* Content panel */}
                      <div className={`p-8 md:p-12 flex flex-col justify-center ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                        <div className="flex items-center gap-4 mb-6">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                            style={{ background: `${service.color}18`, border: `1px solid ${service.color}30` }}
                          >
                            <IconComponent className="w-5 h-5" style={{ color: service.color }} />
                          </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold font-[family-name:var(--font-heading)] group-hover:text-primary transition-colors duration-300">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    <p className="text-muted text-lg leading-relaxed mb-8">{service.desc}</p>

                    {/* Feature grid */}
                    <div className="grid grid-cols-2 gap-3 mb-10">
                      {service.features.map((feat, j) => (
                        <motion.div
                          key={feat}
                          initial={{ opacity: 0, x: 8 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.05 }}
                          className="flex items-center gap-2.5 p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] hover:border-primary/20 transition-colors duration-300"
                        >
                          <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: service.color }}>
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm text-muted">{feat}</span>
                        </motion.div>
                      ))}
                    </div>

                    <div>
                      <a href="/contact" className="magnetic-btn magnetic-btn-primary text-white text-sm">
                        Request Quote
                      </a>
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="max-w-[1000px] w-[90%] mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-heading)] mb-8">
              Need a Custom <span className="gradient-text">Fleet Spread</span>?
            </h2>
            <p className="text-muted text-xl mb-12 max-w-xl mx-auto leading-relaxed">Discuss mobilization schedules, specific crane configurations, or long-term lease discounts.</p>
            <a href="/contact" className="magnetic-btn magnetic-btn-primary text-white">Contact Sourcing Office</a>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
