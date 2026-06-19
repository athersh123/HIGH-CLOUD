'use client';

import { motion } from 'motion/react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/layout/PageHero';
import { MapPin, Phone, Mail, Clock, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const offices = [
  {
    city: 'Muscat HQ',
    address: 'HighCloud Plaza, Ghala Industrial Area, Muscat, Sultanate of Oman',
    phone: '+968 9696 8436',
    email: 'muscat@highcloud.com.om',
  },
  {
    city: 'Duqm Branch',
    address: 'Operations Yard Sector 3, Duqm Special Economic Zone, Duqm, Oman',
    phone: '+968 9696 8436',
    email: 'duqm@highcloud.com.om',
  },
  {
    city: 'Sohar Hub',
    address: 'Warehouse Block 5, Sohar Industrial Port, Sohar, Oman',
    phone: '+968 9696 8436',
    email: 'sohar@highcloud.com.om',
  },
];

const faqs = [
  {
    q: 'How quickly can equipment be mobilized?',
    a: 'Mobilization timelines depend on permit requirements and location. Standard fleets in Muscat or Sohar can be dispatched within 24–48 hours. Over-dimensional crawler cranes or remote oilfield setups require 3–7 days for permit clearances.',
  },
  {
    q: 'Are your operators PDO certified?',
    a: 'Yes. All operators and riggers hold certified licenses, standard health cards, and Petroleum Development Oman (PDO) pass credentials where required.',
  },
  {
    q: 'Do you provide maintenance during long-term leases?',
    a: 'Absolutely. All long-term rentals include scheduled preventive servicing and 24/7 emergency mechanical dispatch on site.',
  },
  {
    q: 'Can you assist with engineered lifting plans?',
    a: 'Yes. Our rigging planners design AutoCAD lift configurations, execute load calculations, and supply full method statements for complex double-crane lifts.',
  },
  {
    q: 'Do you offer trading or purchase options?',
    a: 'Yes, alongside leasing, we buy and sell quality pre-owned heavy equipment, complete with detailed maintenance histories.',
  },
];

const equipmentCategories = [
  'Cranes & Heavy Lifting',
  'Earthmoving Equipment',
  'Access & Lifting',
  'Power & Utilities',
  'Logistics & Transport',
  'Marine & Offshore Support',
  'Lifting & Rigging Plans',
  'Maintenance & Support',
  'Cross-Hire & Sourcing',
];

function FaqItem({ faq, i }: { faq: typeof faqs[0]; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: i * 0.06 }}
      className="faq-item group"
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-6 text-left p-8"
      >
        <span className="text-base md:text-lg font-semibold font-[family-name:var(--font-heading)] text-foreground group-hover:text-primary transition-colors duration-300 leading-snug pr-4">
          {faq.q}
        </span>
        <span className={`shrink-0 w-8 h-8 rounded-full border border-primary/30 flex items-center justify-center transition-all duration-300 ${open ? 'bg-primary/20 rotate-180 border-primary/60' : 'bg-white/[0.03]'}`}>
          <ChevronDown className="w-4 h-4 text-primary" />
        </span>
      </button>
      <div className={`overflow-hidden transition-all duration-400 ${open ? 'max-h-60' : 'max-h-0'}`}>
        <p className="px-8 pb-8 text-muted text-base leading-relaxed">
          {faq.a}
        </p>
      </div>
    </motion.div>
  );
}

export default function ContactPage() {
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
   const formData = {
  formType: "fleet",

  name: (document.getElementById('name') as HTMLInputElement)?.value,
  email: (document.getElementById('email') as HTMLInputElement)?.value,
  company: (document.getElementById('company') as HTMLInputElement)?.value,
  duration: (document.getElementById('lease-duration') as HTMLSelectElement)?.value,
  equipment: (document.getElementById('service') as HTMLSelectElement)?.value,
  message: (document.getElementById('message') as HTMLTextAreaElement)?.value,
};
    try {
      await fetch(
        'https://script.google.com/macros/s/AKfycbz-elhH5ghtE2k2ILA3p5rM2Ino9EMictJeGZYFppIS0mED2lK4QxK_ThvKMahcGV13/exec',
        { method: 'POST', mode: 'no-cors', body: JSON.stringify(formData) }
      );
      alert('Inquiry Submitted Successfully!');
    } catch (error) {
      console.error(error);
      alert('Failed to send request');
    }
  };

  return (
    <PageShell theme="contact" bgImage="/images/fleet/excavator_hero.png">
      <PageHero
        tag="Contact Us"
        title={<>Request a <span className="gradient-text">Quote</span></>}
        description="Ready to secure your equipment spread? Our dispatch and logistics teams are ready to configure your mobilization."
      />

      {/* ── Quick contact strip ── */}
      <section className="py-16 px-6">
        <div className="max-w-[1400px] w-[90%] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: Phone, label: 'Hotline', value: '+968 9696 8436', sub: '24/7 Emergency Line', href: 'tel:+96896968436' },
              { icon: Mail, label: 'Email', value: 'info@highcloudoman.com', sub: 'Reply within 2 hours', href: 'mailto:info@highcloudoman.com' },
              { icon: Clock, label: 'Operating Hours', value: 'Sun–Thu, 8AM–5PM', sub: 'GST · Emergency 24/7', href: '#' },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="contact-page-info-card group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-widest text-muted/60 mb-1">{item.label}</div>
                    <div className="font-bold text-foreground text-base leading-snug">{item.value}</div>
                    <div className="text-xs text-muted/70 mt-1">{item.sub}</div>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="section-divider max-w-[1400px] w-[90%] mx-auto" />

      {/* ── Main: Form + Sidebar ── */}
      <section className="py-20 md:py-28 px-6">
        <div className="max-w-[1400px] w-[90%] mx-auto">

          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-4">
              Submit Fleet Inquiry
            </h2>
            <p className="text-muted text-lg max-w-xl leading-relaxed">
              Fill in your project details and we&apos;ll prepare a tailored equipment quotation within 2 hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-14 lg:gap-20 items-start">

            {/* ── Form (left, wider) ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <div className="contact-form-card">
                <form className="space-y-8" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-6">
                    <div className="contact-field-group">
                      <label htmlFor="name" className="contact-field-label">Full Name *</label>
                      <input id="name" type="text" required placeholder="Ahmed Al-Kharusi" className="contact-field-input" />
                    </div>
                    <div className="contact-field-group">
                      <label htmlFor="email" className="contact-field-label">Business Email *</label>
                      <input id="email" type="email" required placeholder="ahmed@company.om" className="contact-field-input" />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-6">
                    <div className="contact-field-group">
                      <label htmlFor="company" className="contact-field-label">Company Name</label>
                      <input id="company" type="text" placeholder="Your Construction Firm" className="contact-field-input" />
                    </div>
                    <div className="contact-field-group">
                      <label htmlFor="lease-duration" className="contact-field-label">Lease Duration</label>
                      <select id="lease-duration" className="contact-field-input">
                        <option value="" className="bg-surface">Select Duration</option>
                        <option value="daily" className="bg-surface">Daily Rental</option>
                        <option value="weekly" className="bg-surface">Weekly Rental</option>
                        <option value="monthly" className="bg-surface">Monthly Rental</option>
                        <option value="long-term" className="bg-surface">Long-term (6+ Months)</option>
                        <option value="purchase" className="bg-surface">Purchase Inquiry</option>
                      </select>
                    </div>
                  </div>
                  <div className="contact-field-group">
                    <label htmlFor="service" className="contact-field-label">Equipment Category</label>
                    <select id="service" className="contact-field-input">
                      <option value="" className="bg-surface">Select category</option>
                      {equipmentCategories.map((s) => (
                        <option key={s} className="bg-surface" value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div className="contact-field-group">
                    <label htmlFor="message" className="contact-field-label">Project Scope & Specifications *</label>
                    <textarea
                      id="message"
                      rows={6}
                      required
                      placeholder="Detail lift capacities, machinery weights, mobilization schedules, and project locations (Muscat, Duqm, Sohar, Salalah)..."
                      className="contact-field-input resize-none"
                    />
                  </div>
                  <div className="pt-2">
                    <button type="submit" className="magnetic-btn magnetic-btn-primary text-white w-full sm:w-auto px-10 min-h-[56px] text-base">
                      Request Fleet Quote
                      <svg className="ml-2 w-5 h-5 inline" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>

            {/* ── Sidebar (right) ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Direct contact */}
              <div className="contact-sidebar-card">
                <h3 className="text-xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-6 pb-4 border-b border-white/5">
                  Direct Contact
                </h3>
                <div className="space-y-5">
                  {[
                    { icon: Mail, label: 'Leasing Desk', value: 'info@highcloudoman.com', color: 'text-primary' },
                    { icon: Phone, label: 'Hotline', value: '+968 9696 8436', color: 'text-primary' },
                    { icon: Clock, label: 'Operating Hours', value: 'Sun–Thu, 8AM–5PM (GST)', color: 'text-primary' },
                  ].map((item) => {
                    const Icon = item.icon;
                    return (
                      <div key={item.label} className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-[11px] font-bold uppercase tracking-widest text-muted/60 mb-0.5">{item.label}</div>
                          <div className="text-sm font-semibold text-foreground">{item.value}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* WhatsApp CTA */}
                <div className="mt-10 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
                    </span>
                    <span className="text-xs font-bold text-green-400 tracking-wide">WhatsApp Online</span>
                  </div>
                  <a
                    href="https://wa.me/96896968436?text=Hi%20HighCloud%2C%20I%20need%20a%20quote%20for%20equipment%20rental."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-sm transition-all duration-300 shadow-lg shadow-green-900/25"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Office locations */}
              {offices.map((office, i) => (
                <motion.div
                  key={office.city}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="contact-sidebar-card"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <h4 className="font-bold font-[family-name:var(--font-heading)] text-foreground">{office.city}</h4>
                  </div>
                  <p className="text-muted text-sm leading-relaxed mb-2">{office.address}</p>
                  <p className="text-muted/80 text-sm">{office.phone}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Divider ── */}
      <div className="section-divider max-w-[1400px] w-[90%] mx-auto" />

      {/* ── FAQ ── */}
      <section className="py-24 md:py-36 px-6 pb-40">
        <div className="max-w-[900px] w-[90%] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary to-accent mx-auto mb-8" />
            <h2 className="text-4xl md:text-5xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-muted text-lg leading-relaxed">
              Common questions about our equipment, operations, and rental process.
            </p>
          </motion.div>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <FaqItem key={faq.q} faq={faq} i={i} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
