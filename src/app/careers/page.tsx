'use client';

import { motion } from 'motion/react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/layout/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import { Banknote, HeartPulse, Plane, Shield, GraduationCap, TrendingUp } from 'lucide-react';

const openPositions = [
  { title: 'Heavy Crane Operator', dept: 'Lifting Operations', type: 'Full-time', location: 'Duqm Operational Yard', color: '#F47920', desc: 'Operate high-capacity mobile and crawler cranes (Tadano/Liebherr) in compliance with safety codes and lift plans.' },
  { title: 'Operations & Dispatch Coordinator', dept: 'Operations HQ', type: 'Full-time', location: 'Muscat HQ', color: '#FF9F43', desc: 'Coordinate daily equipment mobilization, schedule operators, and handle cross-hire planning across Oman.' },
  { title: 'Heavy Diesel Mechanic', dept: 'Maintenance', type: 'Full-time', location: 'Sohar Service Center', color: '#E15A00', desc: 'Perform troubleshooting, preventative maintenance, and structural repair on Caterpillar, Komatsu, and JCB fleets.' },
  { title: 'HSE Officer', dept: 'Health & Safety', type: 'Full-time', location: 'Project Site / Travel', color: '#10B981', desc: 'Enforce safety compliance, execute tool-box talks, and perform site audits for critical lifting operations.' },
  { title: 'Logistics Coordinator', dept: 'Logistics', type: 'Full-time', location: 'Muscat / Sohar', color: '#FFB300', desc: 'Organize lowbed haulage schedules, acquire highway transit permits, and coordinate border logistics.' },
  { title: 'Account Manager', dept: 'Sales & Leasing', type: 'Full-time', location: 'Muscat HQ', color: '#F47920', desc: 'Manage relationships with EPC contractors, coordinate lease quotations, and source custom fleet specs.' },
];

const benefits = [
  { icon: Banknote, title: 'Competitive Salary', desc: 'Attractive, tax-free compensation package with yearly performance bonuses.', color: '#F47920' },
  { icon: HeartPulse, title: 'Health & Wellness', desc: 'Comprehensive medical insurance coverage for you and your dependents.', color: '#10B981' },
  { icon: Plane, title: 'Annual Air Tickets', desc: 'Annual paid vacation with return airfare to your home country.', color: '#38BDF8' },
  { icon: Shield, title: 'Safety Gear & Allowances', desc: 'Full premium PPE sets, tool stipends, and field deployment allowances.', color: '#FF9F43' },
  { icon: GraduationCap, title: 'OEM Training & Certs', desc: 'Fully funded OEM manufacturer courses and third-party safety credentials.', color: '#E15A00' },
  { icon: TrendingUp, title: 'Career Development', desc: 'Clear pathways to lead operations planner, HSE supervisor, or fleet superintendent.', color: '#FFB300' },
];

const DEPT_COLORS: Record<string, string> = {
  'Lifting Operations': '#F47920',
  'Operations HQ': '#FF9F43',
  'Maintenance': '#E15A00',
  'Health & Safety': '#10B981',
  'Logistics': '#FFB300',
  'Sales & Leasing': '#F47920',
};

export default function CareersPage() {
  return (
    <PageShell theme="careers" bgImage="/images/fleet/bulldozer.png">
      <PageHero
        tag="Careers"
        title={<>Keep Oman <span className="gradient-text">Moving</span> With Us</>}
        description="Join a disciplined operational team of operators, engineers, and planners servicing Muscat, Sohar, Duqm, and Salalah."
        cta={[
          { label: 'View Open Roles', href: '#positions', variant: 'primary' },
          { label: 'Send Your CV', href: '/contact', variant: 'outline' },
        ]}
      />

      {/* Cinematic equipment banner */}
      <div className="relative h-64 md:h-80 overflow-hidden mx-0 my-0">
        <div
          className="absolute inset-0 bg-cover bg-center animate-slow-pan"
          style={{
            backgroundImage: "url('/images/fleet/excavator_hero.png')",
            filter: 'grayscale(30%) sepia(10%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-transparent to-background/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-background/60" />
        {/* Floating text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm text-primary font-semibold uppercase tracking-[0.2em] mb-3"
          >
            Operating Across Oman
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-3xl md:text-5xl font-bold font-[family-name:var(--font-heading)] text-white"
          >
            Build Your Career <span className="gradient-text">On Site</span>
          </motion.h2>
        </div>
      </div>

      {/* Benefits */}
      <section className="section-spacing">
        <div className="container-wide">
          <SectionHeading title="Why HighCloud?" subtitle="We value safety, technical excellence, and long-term growth." centered gradient />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mt-20">
            {benefits.map((b, i) => {
              const IconComponent = b.icon;
              return (
                <motion.div key={b.title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <GlassCard hover3D className="text-center p-8 md:p-10 group">
                    <div
                      className="w-16 h-16 rounded-2xl mx-auto mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{ background: `${b.color}18`, border: `1px solid ${b.color}30`, color: b.color }}
                    >
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] mb-4">{b.title}</h3>
                    <p className="text-muted leading-relaxed">{b.desc}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider container-wide" />

      {/* Open Positions */}
      <section className="section-spacing" id="positions">
        <div className="container-wide">
          <SectionHeading title="Open Positions" subtitle="Join our fleet and yard teams — Oman-based roles." centered gradient />
          <div className="mt-20 space-y-5">
            {openPositions.map((pos, i) => {
              const deptColor = DEPT_COLORS[pos.dept] || '#F47920';
              return (
                <motion.div
                  key={pos.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                >
                  <GlassCard
                    className="group hover:border-primary/30 transition-all duration-400 p-0 overflow-hidden"
                  >
                    <div
                      className="h-1 w-full"
                      style={{ background: `linear-gradient(90deg, ${deptColor}, transparent)` }}
                    />
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-8 md:p-10">
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold font-[family-name:var(--font-heading)] group-hover:text-primary transition-colors leading-snug mb-3">
                          {pos.title}
                        </h3>
                        <p className="text-muted text-base mb-5 leading-relaxed">{pos.desc}</p>
                        <div className="flex flex-wrap gap-2.5">
                          <span
                            className="text-xs font-bold px-3 py-1.5 rounded-lg"
                            style={{ color: deptColor, background: `${deptColor}15`, border: `1px solid ${deptColor}25` }}
                          >
                            {pos.dept}
                          </span>
                          <span className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] text-muted border border-white/[0.06]">{pos.type}</span>
                          <span className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] text-muted border border-white/[0.06]">📍 {pos.location}</span>
                        </div>
                      </div>
                      <div className="flex-shrink-0">
                        <a href="/contact" className="magnetic-btn magnetic-btn-outline text-sm px-8 py-3 whitespace-nowrap">
                          Apply Now
                        </a>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="max-w-[1000px] w-[90%] mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-heading)] mb-8">
              Submit Your <span className="gradient-text">Credentials</span>
            </h2>
            <p className="text-muted text-xl mb-12 max-w-xl mx-auto leading-relaxed">Send us your certifications or operator licenses to be considered for upcoming contracts.</p>
            <a href="/contact" className="magnetic-btn magnetic-btn-primary text-white">Send CV & License</a>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
