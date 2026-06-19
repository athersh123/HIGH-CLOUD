'use client';

import { motion } from 'motion/react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/layout/PageHero';
import SectionHeading from '@/components/ui/SectionHeading';
import GlassCard from '@/components/ui/GlassCard';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import ScrollReveal from '@/components/animations/ScrollReveal';
import { Wrench, Handshake, ShieldCheck, Award } from 'lucide-react';

const timeline = [
  { year: '2016', title: 'Founded in Muscat', desc: 'HighCloud Trading LLC was established with a focus on local transportation supply and small equipment hire.', img: '/images/fleet/wheel_loader.png' },
  { year: '2018', title: 'First Infrastructure Contract', desc: 'Secured major highway support contracts, supplying earthmoving fleets for civil infrastructure.', img: '/images/fleet/excavator.jpg' },
  { year: '2020', title: 'Duqm Branch Expansion', desc: 'Opened a dedicated operational yard in Duqm Special Economic Zone, supporting port construction and warehouse setups.', img: '/images/fleet/crane.jpg' },
  { year: '2022', title: 'PDO Safety Compliance', desc: 'Achieved full safety certification from Petroleum Development Oman, expanding operations into remote oilfield zones.', img: '/images/fleet/generator.png' },
  { year: '2024', title: 'Marine Logistics Launch', desc: 'Added specialized flat-top barges and heavy marine cranes, establishing offshore supply support capabilities.', img: '/images/fleet/crane_project.png' },
  { year: '2026', title: 'One Partner. Every Project.', desc: 'Expanded the heavy fleet to 150+ units, serving construction, oil & gas, and marine infrastructure across Oman.', img: '/images/fleet/excavator_hero.png' },
];

const values = [
  { icon: Wrench, title: 'Reliability First', desc: 'We maintain our fleet to strict OEM standards to guarantee maximum uptime on your project site.' },
  { icon: Handshake, title: 'Partnership Focus', desc: 'We build long-term relationships, adapting our lease frameworks to align with project milestones.' },
  { icon: ShieldCheck, title: 'Zero-Harm HSE', desc: 'Safety is non-negotiable. All operations adhere strictly to local and international health and safety codes.' },
  { icon: Award, title: 'In-Country Value', desc: 'We are committed to developing Omani talent, supporting local supply chains, and driving national growth.' },
];

const team = [
  { name: 'Salim Al-Harthy', role: 'CEO & Founder', bio: '20+ years of expertise in GCC construction, heavy logistics, and machinery procurement.', initial: 'SA' },
  { name: 'Ahmed Al-Masrouri', role: 'Chief Operating Officer', bio: 'Former logistics supervisor at Petroleum Development Oman (PDO), expert in remote field logistics.', initial: 'AA' },
  { name: 'Faisal Al-Kharusi', role: 'Head of Maintenance', bio: 'Certified mechanical engineer with 15 years specializing in Caterpillar and Liebherr OEM fleets.', initial: 'FA' },
  { name: 'Saeed Al-Balushi', role: 'HSE Director', bio: 'Lead safety auditor with extensive experience in ISO compliance and construction safety management.', initial: 'SB' },
  { name: 'Mubarak Al-Shuaili', role: 'Operations & Dispatch Planner', bio: 'Manages mobilization and crane scheduling across Muscat, Sohar, Duqm, and Salalah hubs.', initial: 'MS' },
  { name: 'Mariam Al-Hinai', role: 'Head of Client Relations', bio: 'Coordinates major contract setups and accounts for industrial zones and refinery developers.', initial: 'MH' },
];

const STATS = [
  { target: 150, suffix: '+', label: 'Heavy Units' },
  { target: 24, suffix: '/7', label: 'Support Coverage' },
  { target: 99, suffix: '%', label: 'Fleet Availability' },
  { target: 10, suffix: '+', label: 'Years in Oman' },
];

export default function AboutPage() {
  return (
    <PageShell theme="about" bgImage="/images/fleet/crane_project.png">
      <PageHero
        tag="About Us"
        title={<>Building the <span className="gradient-text">Future</span> of Oman&apos;s Infrastructure</>}
        description="HighCloud Trading LLC supplies, leases, and manages complex heavy machinery spreads for forward-thinking civil, petroleum, and marine developers in Oman."
        cta={[
          { label: 'Get a Quote', href: '/contact', variant: 'primary' },
          { label: 'Explore Services', href: '/services', variant: 'outline' },
        ]}
      />

      {/* Mission & Vision — with slow-zoom image backdrop */}
      <section className="section-spacing">
        <div className="container-wide relative">
          {/* Background image accent */}
          <div
            className="absolute inset-0 rounded-3xl bg-cover bg-center opacity-[0.06]"
            style={{ backgroundImage: "url('/images/fleet/crane_project.png')", filter: 'grayscale(70%)' }}
          />
          <ScrollReveal className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 relative z-10">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <GlassCard className="h-full p-8 md:p-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white text-2xl mb-8 shadow-lg">
                  🎯
                </div>
                <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-heading)] mb-6 gradient-text">Our Mission</h3>
                <p className="text-muted text-lg leading-relaxed">
                  To equip construction, logistics, and oil & gas projects with certified, dependable heavy machinery, while enforcing elite HSE standards to secure zero-incident operation.
                </p>
              </GlassCard>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <GlassCard className="h-full p-8 md:p-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent to-accent-light flex items-center justify-center text-white text-2xl mb-8 shadow-lg">
                  🔭
                </div>
                <h3 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-heading)] mb-6 gradient-text-accent">Our Vision</h3>
                <p className="text-muted text-lg leading-relaxed">
                  To stand as the leading heavy equipment partner in Oman, recognized for operational discipline, technical modernization, and absolute partnership support.
                </p>
              </GlassCard>
            </motion.div>
          </ScrollReveal>
        </div>
      </section>

      {/* Stats strip */}
      <section className="py-20 px-6">
        <div className="container-wide">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-16">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <AnimatedCounter target={stat.target} suffix={stat.suffix} label={stat.label} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider container-wide" />

      {/* Values */}
      <section className="section-spacing">
        <div className="container-wide">
          <SectionHeading title="Our Core Values" subtitle="The operational principles that guide our yard and site teams every day." centered gradient />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mt-20">
            {values.map((val, i) => {
              const IconComponent = val.icon;
              return (
                <motion.div key={val.title} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                  <GlassCard hover3D className="h-full text-center p-8 md:p-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/10 flex items-center justify-center mx-auto mb-6 text-primary">
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-semibold font-[family-name:var(--font-heading)] mb-4">{val.title}</h3>
                    <p className="text-muted leading-relaxed">{val.desc}</p>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="section-divider container-wide" />

      {/* Timeline — cinematic with image side panels */}
      <section className="section-spacing">
        <div className="container-max">
          <SectionHeading title="Our Journey" subtitle="Key milestones that shaped our fleet operations in Oman." centered gradient />
          <div className="mt-20 relative">
            {/* Vertical axis line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/25 to-transparent" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.65 }}
                  className={`relative flex items-center pl-10 md:pl-0 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-3 md:left-1/2 w-4 h-4 rounded-full bg-primary border-2 border-primary/30 glow-primary -translate-x-1/2 z-10" />

                  <div className={`md:w-[46%] ${i % 2 === 0 ? 'md:pr-14 md:text-right' : 'md:pl-14'}`}>
                    <GlassCard className="overflow-hidden group">
                      {/* Image top strip */}
                      <div
                        className="h-32 bg-cover bg-center relative overflow-hidden"
                        style={{ backgroundImage: `url('${item.img}')` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/80" />
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-primary/10" />
                        {/* Year badge */}
                        <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-primary/90 text-white text-xs font-bold tracking-wider">
                          {item.year}
                        </div>
                      </div>
                      <div className="p-8">
                        <h4 className="text-xl font-bold font-[family-name:var(--font-heading)] mb-3 group-hover:text-primary transition-colors">{item.title}</h4>
                        <p className="text-muted leading-relaxed">{item.desc}</p>
                      </div>
                    </GlassCard>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="section-divider container-wide" />

      {/* Team */}
      <section className="section-spacing">
        <div className="container-wide">
          <SectionHeading title="Leadership Team" subtitle="The operational directors steering HighCloud Trading forward." centered gradient />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 mt-20">
            {team.map((member, i) => (
              <motion.div key={member.name} initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <GlassCard hover3D className="text-center p-8 md:p-10 group">
                  {/* Gradient avatar */}
                  <div className="relative w-24 h-24 mx-auto mb-6">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary via-accent to-accent-light flex items-center justify-center text-white text-2xl font-bold shadow-xl group-hover:scale-105 transition-transform duration-300">
                      {member.initial}
                    </div>
                    {/* Glow ring */}
                    <div className="absolute inset-0 rounded-full border-2 border-primary/20 group-hover:border-primary/50 transition-colors duration-300 scale-110" />
                  </div>
                  <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-semibold mb-4 tracking-wide">{member.role}</p>
                  <p className="text-muted leading-relaxed">{member.bio}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-spacing">
        <div className="max-w-[1000px] w-[90%] mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-heading)] mb-8">
              Partner with <span className="gradient-text">HighCloud</span> Today
            </h2>
            <p className="text-muted text-xl mb-12 leading-relaxed max-w-xl mx-auto">Discuss equipment sourcing, operational support, or technical requirements with our experts.</p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <a href="/contact" className="magnetic-btn magnetic-btn-primary text-white">Get a Quote</a>
              <a href="/services" className="magnetic-btn magnetic-btn-outline">Explore Equipment Specs</a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageShell>
  );
}
