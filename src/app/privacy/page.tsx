'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';

export default function PrivacyPage() {
  return (
    <main className="relative bg-background min-h-screen text-foreground">
      {/* Background Image with overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-[0.06] pointer-events-none"
        style={{ 
          backgroundImage: "url('/images/fleet/generator.png')",
          filter: "grayscale(100%) brightness(0.3)"
        }}
      />
      {/* Ambient glow backgrounds */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(244,121,32,0.06)_0%,_transparent_55%)] pointer-events-none" />
      <Navbar />

      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-[1400px] w-[90%] mx-auto relative z-10 text-center">
          <motion.span 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            className="inline-block px-5 py-2.5 rounded-full text-sm font-semibold glass text-primary border border-primary/20 mb-8"
          >
            Compliance
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }} 
            className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-heading)] mb-8 leading-snug"
          >
            Privacy <span className="gradient-text">Policy</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }} 
            className="text-muted text-lg max-w-2xl mx-auto"
          >
            How HighCloud Trading LLC processes, stores, and protects customer telemetry, quote data, and operational credentials.
          </motion.p>
        </div>
      </section>

      <section className="py-12 px-6 pb-24 relative z-10">
        <div className="max-w-[1200px] w-[90%] mx-auto">
          <GlassCard className="p-8 md:p-12 space-y-8 text-muted leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">1. Information We Collect</h2>
              <p>
                We collect business and operational information necessary to generate lease quotes, coordinate equipment mobilization, and comply with safety rules (such as Petroleum Development Oman security clearance requirements). This includes:
              </p>
              <ul className="list-disc pl-6 mt-3 space-y-2">
                <li>Contact details: Name, business email, telephone number, company name.</li>
                <li>Project scopes: Work locations, lifting weights, crane sizing, lease durations.</li>
                <li>Compliance telemetry: Operator certifications, site permit copies, and IVMS vehicle diagnostics tracking.</li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">2. How We Use Your Data</h2>
              <p>
                Your information is used strictly to conduct logistics scheduling, ensure high safety margins during heavy lifts, verify Operator credentials, and communicate quote packages. We do not sell or lease corporate client information to external third-party agencies.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">3. Security and Telematics Data</h2>
              <p>
                All heavy equipment units in our fleet are equipped with GPS tracking and IVMS telematics to monitor mechanical diagnostics, load weights, and speed compliance. Telematics data is transmitted securely to our central operations dashboard to support preventative maintenance and site safety audits.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">4. Compliance and Disclosures</h2>
              <p>
                We may disclose operational coordinates and operator licenses to Omani government entities, port controllers (such as Duqm or Sohar Port Authority), or corporate safety divisions (such as PDO) solely to secure highway permits or terminal access.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">5. Contact Information</h2>
              <p>
                For questions regarding data compliance, operator credential records, or site telemetry, contact our Compliance Office:
              </p>
              <p className="mt-3 font-semibold text-foreground">
                HighCloud Trading LLC<br />
                Ghala Industrial Area, Muscat, Oman<br />
                Email: compliance@highcloud.com.om<br />
                Hotline: +968 9696 8436
              </p>
            </div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </main>
  );
}
