'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, MessageCircle, Clock, Send, CheckCircle, Shield, Zap, Globe } from 'lucide-react';
import { services } from '@/data/site';
import Link from 'next/link';
import FloatingLabelField from '@/components/ui/FloatingLabelField';

const contactInfo = [
  { icon: Phone, label: 'Call Us', value: '+968 9696 8436', href: 'tel:+96896968436', sub: '24/7 Emergency Line' },
  { icon: Mail, label: 'Email', value: 'info@highcloudoman.com', href: 'mailto:info@highcloudoman.com', sub: 'Reply within 2 hours' },
  { icon: MapPin, label: 'Office', value: 'Muscat, Sultanate of Oman', href: 'https://maps.google.com/?q=Muscat,Oman', sub: 'HQ — Muscat Industrial Area' },
];

const trustBadges = [
  { icon: Shield, label: 'PDO Approved', sub: 'Fully Compliant' },
  { icon: Clock, label: '24/7 Support', sub: 'Always Available' },
  { icon: Zap, label: 'Fast Response', sub: 'Under 2 Hours' },
  { icon: Globe, label: 'Oman Wide', sub: 'Full Coverage' },
];

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
 await fetch(
  'https://script.google.com/macros/s/AKfycbz-elhH5ghtE2k2ILA3p5rM2Ino9EMictJeGZYFppIS0mED2lK4QxK_ThvKMahcGV13/exec',
  {
    method: 'POST',
      mode: "no-cors",
    body: JSON.stringify({
      formType: "quote",

      name: (document.getElementById('name') as HTMLInputElement).value,
      company: (document.getElementById('company') as HTMLInputElement).value,
      email: (document.getElementById('email') as HTMLInputElement).value,
      phone: (document.getElementById('phone') as HTMLInputElement).value,
      service: (document.getElementById('service') as HTMLSelectElement).value,
      location: (document.getElementById('location') as HTMLInputElement).value,
      projectDetails:
        (document.getElementById('message') as HTMLTextAreaElement).value
    })
  }
);
setIsSubmitted(true);

  
    } catch {
      alert('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-24 md:py-32 lg:py-40" id="contact">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(244,121,32,0.05)_0%,_transparent_65%)]" />
      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: 80 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="h-1 rounded-full bg-gradient-to-r from-primary to-accent mx-auto mb-8"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-6">
            Get a Quote Today
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Tell us about your project. Our dispatch team responds within 2 hours — 24/7.
          </p>
        </motion.div>

        {/* ── Trust Badges ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5"
        >
          {trustBadges.map((badge, i) => {
            const Icon = badge.icon;
            return (
              <motion.div
                key={badge.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="contact-trust-badge group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:bg-primary/20 group-hover:border-primary/40 transition-all duration-300">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex flex-col items-center text-center">
                  <span className="text-sm font-bold text-foreground/90 leading-tight">{badge.label}</span>
                  <span className="text-[11px] text-muted/70 mt-0.5">{badge.sub}</span>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── 60px vertical spacer between badges and form ── */}
 
        {/* ── Form + Contact Info grid ── */}
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left: contact info */}
          <div className="lg:col-span-2 space-y-6">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              return (
                <motion.a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-5 premium-card p-6 border-white/5 bg-white/[0.015] hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted font-bold tracking-wider uppercase mb-1">{info.label}</div>
                    <div className="font-bold text-foreground text-base">{info.value}</div>
                    <div className="text-xs text-muted/70 mt-1">{info.sub}</div>
                  </div>
                </motion.a>
              );
            })}
 
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="premium-card p-8 border-green-500/20 bg-green-500/[0.02] flex flex-col justify-between"
            >
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500" />
                  </span>
                  <span className="text-sm font-bold text-green-400 tracking-wide">WhatsApp Support Online</span>
                </div>
                <p className="text-sm text-muted leading-relaxed">
                  Connect with our rental advisors instantly. Average response under 15 minutes.
                </p>
              </div>
              <a
                href="https://wa.me/96896968436?text=Hi%20HighCloud%2C%20I%20need%20a%20quote%20for%20equipment%20rental."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-full bg-green-600 hover:bg-green-500 text-white font-bold text-base transition-all duration-300 shadow-lg shadow-green-900/25"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>
 
          {/* Right: form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="premium-card p-8 md:p-12 border-white/5 bg-white/[0.015]">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-16 text-center"
                  >
                    <div className="relative mb-8">
                      <div className="w-24 h-24 rounded-full border-2 border-green-500 flex items-center justify-center animate-success-ring">
                        <CheckCircle className="w-12 h-12 text-green-500 animate-success-check" />
                      </div>
                      <div className="absolute inset-0 rounded-full bg-green-500/10 blur-2xl" />
                    </div>
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-foreground mb-3">
                      Request Sent Successfully!
                    </h3>
                    <p className="text-muted text-base max-w-md">
                      Our dispatch team will contact you within 2 hours. For urgent requests, call us at +968 9696 8436.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="mt-8 text-primary font-semibold text-sm hover:underline cursor-pointer"
                    >
                      Send Another Request
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <h3 className="text-2xl font-bold font-[family-name:var(--font-heading)] text-white mb-2">
                      Request a Quotation
                    </h3>
                    <p className="text-sm text-muted mb-8 pb-6 border-b border-white/8 leading-relaxed">
                      Fill in your project details and we&apos;ll prepare a tailored equipment quote within 2 hours.
                    </p>
                    <form
                      className="grid grid-cols-1 sm:grid-cols-2 gap-y-8 gap-x-6"
                      onSubmit={handleSubmit}
                    >
                      <FloatingLabelField
                        id="name"
                        label="Full Name"
                        required
                        inputProps={{ type: 'text' }}
                      />
                      <FloatingLabelField
                        id="company"
                        label="Company Name"
                        inputProps={{ type: 'text' }}
                      />
                      <FloatingLabelField
                        id="email"
                        label="Email Address"
                        required
                        inputProps={{ type: 'email' }}
                      />
                      <FloatingLabelField
                        id="phone"
                        label="Phone / WhatsApp"
                        required
                        inputProps={{ type: 'tel' }}
                      />
                      <FloatingLabelField id="service" label="Service Required" as="select">
                        <option value="">Select a service</option>
                        {services.map((s) => (
                          <option key={s.title} value={s.title} className="bg-surface">
                            {s.title}
                          </option>
                        ))}
                      </FloatingLabelField>
                      <FloatingLabelField
                        id="location"
                        label="Project Location"
                        inputProps={{ type: 'text' }}
                      />
                      <div className="sm:col-span-2">
                        <FloatingLabelField
                          id="message"
                          label="Project Details"
                          as="textarea"
                          textareaProps={{ rows: 5 }}
                        />
                      </div>

                      {/* Form actions */}
                      <div className="sm:col-span-2 mt-4">
                        <div className="flex flex-col sm:flex-row gap-4">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="fleet-action-btn fleet-action-btn-primary flex-1 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                          >
                            {isSubmitting ? (
                              <>
                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                <span>Sending Request...</span>
                              </>
                            ) : (
                              <>
                                <Send className="w-4 h-4" />
                                Send Request
                              </>
                            )}
                          </button>
                          <Link
                            href="https://wa.me/96896968436?text=Hi%20HighCloud%2C%20I%20need%20a%20quote."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="fleet-action-btn fleet-action-btn-whatsapp flex-1 flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <MessageCircle className="w-5 h-5" />
                            WhatsApp
                          </Link>
                        </div>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
