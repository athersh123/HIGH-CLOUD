'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const services = [
  {
    title: 'Heavy Equipment Rental',
    desc: 'Complete fleet solutions including excavators, wheel loaders, bulldozers, and compactors for construction and earthmoving projects.',
    image: '/images/services/heavy_equipment.png',
  },
  {
    title: 'Crane Rental & Lifting',
    desc: 'High-capacity mobile, crawler, and tower cranes with certified riggers and engineered lift plans.',
    image: '/images/services/crane_lifting.png',
  },
  {
    title: 'Earthmoving Solutions',
    desc: 'Powerful earthmoving equipment for site preparation, mass excavation, land clearing, and road construction.',
    image: '/images/services/earthmoving.png',
  },
  {
    title: 'Generator Rental',
    desc: 'Prime and standby diesel generators from 100kVA to 1250kVA for construction sites and oilfield operations.',
    image: '/images/services/generator.png',
  },
  {
    title: 'Logistics & Transportation',
    desc: 'Specialized heavy haulage with lowbed trailers, flatbeds, water tankers, and fuel delivery vehicles.',
    image: '/images/services/logistics.png',
  },
  {
    title: 'Marine & Offshore Support',
    desc: 'Marine equipment and logistics support including tugboats, flat-top barges, and marine cranes.',
    image: '/images/services/marine_offshore.png',
  },
  {
    title: 'Maintenance & Technical Support',
    desc: '24/7 on-site repair services, certified preventative maintenance programs, and spare parts supply.',
    image: '/images/services/maintenance.jpg',
  },
];

export default function ServicesSection() {
  return (
    <section className="relative section-spacing" id="services">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_rgba(244,121,32,0.05)_0%,_transparent_60%)]" />
      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 60 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 rounded-full bg-gradient-to-r from-primary to-accent mx-auto mb-8"
          />
          <h2 className="text-4xl md:text-6xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-7">
            Our Services
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            End-to-end heavy equipment and logistics solutions for construction, oil &amp; gas, marine, and industrial projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10 items-stretch">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="service-card group h-full"
            >
              <div className="service-card-inner h-full">
                <div className="relative h-[200px] w-full overflow-hidden flex-shrink-0">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover service-image"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/50 to-transparent service-overlay opacity-70 z-10" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                </div>

                <div className="service-card-content">
                  <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] mb-3 text-foreground group-hover:text-primary transition-colors duration-300 leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-5 service-card-desc">
                    {service.desc}
                  </p>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary/80 group-hover:text-primary transition-colors duration-300 mt-auto"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-14"
        >
          <Link href="/services" className="magnetic-btn magnetic-btn-primary text-white">
            View All Services
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
