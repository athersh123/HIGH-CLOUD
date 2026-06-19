'use client';

import { motion } from 'motion/react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Image from 'next/image';

const companyStats = [
  { target: 10, suffix: '+', label: 'Years Experience' },
  { target: 200, suffix: '+', label: 'Equipment Units' },
  { target: 500, suffix: '+', label: 'Projects Completed' },
  { target: 75, suffix: '+', label: 'Corporate Clients' },
];

const highlights = [
  { title: 'Oman-Wide Coverage', desc: 'Operations spanning all governorates — from Muscat and Sohar to Duqm, Salalah, and Fahud oilfields.' },
  { title: 'PDO & Safety Compliant', desc: 'Full compliance with PDO HSE standards, OCS operator cards, and NEBOSH-qualified safety officers on every site.' },
  { title: 'Tier-1 Equipment', desc: 'CAT, Liebherr, Komatsu, JCB, Grove — late-model machines maintained to OEM standards with telematics.' },
];

export default function CompanyAbout() {
  return (
    <section className="relative section-spacing" id="about">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_left,_rgba(244,121,32,0.06)_0%,_transparent_55%)]" />
      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-[20px] overflow-hidden h-[500px] lg:h-[650px]">
              <Image
                src="/images/fleet/crane_project.png"
                alt="HighCloud Trading LLC heavy equipment operations"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-black/60 via-transparent to-transparent" />
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-8 -right-4 lg:-right-8 glass-warm rounded-2xl p-8 border border-orange-500/25 shadow-[0_0_40px_rgba(244,121,32,0.15)]"
            >
              <div className="text-4xl font-bold font-[family-name:var(--font-heading)] gradient-text">10+</div>
              <div className="text-sm text-muted mt-2">Years Powering<br />Oman&apos;s Growth</div>
            </motion.div>

            {/* Accent glow */}
            <div className="absolute -top-10 -left-10 w-48 h-48 rounded-full bg-orange-500/8 blur-3xl pointer-events-none" />
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 60 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="h-1 rounded-full bg-gradient-to-r from-primary to-accent mb-10"
            />
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-8 leading-tight">
              About HighCloud Trading LLC
            </h2>
            <p className="text-muted text-lg leading-relaxed mb-7">
              HighCloud Trading LLC is Oman&apos;s trusted partner for heavy equipment rental, crane services, and logistics solutions. 
              Established in Muscat, we have grown to serve the nation&apos;s largest construction, oil &amp; gas, and infrastructure projects.
            </p>
            <p className="text-muted text-base leading-relaxed mb-12">
              Our fleet of 200+ machines — from 20-tonne excavators to 500-tonne crawler cranes — is maintained to the highest 
              OEM standards. Every machine is GPS-tracked, PDO-compliant, and operated by certified professionals.
            </p>

            {/* Highlights */}
            <div className="space-y-6 mb-14">
              {highlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="flex gap-5"
                >
                  <div className="w-1.5 shrink-0 rounded-full bg-gradient-to-b from-orange-500 to-orange-700 mt-1" />
                  <div>
                    <div className="font-semibold text-foreground mb-1.5 text-lg">{h.title}</div>
                    <div className="text-sm text-muted leading-relaxed">{h.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-10 border-t border-white/8">
              {companyStats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.08 }}
                >
                  <AnimatedCounter target={s.target} suffix={s.suffix} label={s.label} duration={2.5} />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
