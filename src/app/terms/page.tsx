'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';

export default function TermsPage() {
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
            className="inline-block px-5 py-2.5 rounded-full text-sm font-semibold glass text-accent border border-accent/20 mb-8"
          >
            Legal
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }} 
            className="text-5xl md:text-7xl font-bold font-[family-name:var(--font-heading)] mb-8 leading-snug"
          >
            Terms of <span className="gradient-text">Service</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2 }} 
            className="text-muted text-lg max-w-2xl mx-auto"
          >
            Operational frameworks, lease conditions, mobilization timelines, and insurance policies for heavy equipment rental.
          </motion.p>
        </div>
      </section>

      <section className="py-12 px-6 pb-24 relative z-10">
        <div className="max-w-[1200px] w-[90%] mx-auto">
          <GlassCard className="p-8 md:p-12 space-y-8 text-muted leading-relaxed">
            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">1. Rental Framework &amp; Lease Schedules</h2>
              <p>
                All heavy equipment hires, mobile crane mobilizations, and logistics operations managed by HighCloud Trading LLC are subject to signed lease agreements. Digital and physical quotation approvals constitute a binding request for mobilization under our standard terms.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">2. Mobilization &amp; Site Preparations</h2>
              <p>
                The client is solely responsible for ensuring that the site is fully accessible, ground bearing capacity is verified for heavy lifts, and that standard security clearances (including PDO boundary passes where applicable) are obtained. HighCloud is not liable for delay charges incurred due to improper site preparation or invalid site gate access permits.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">3. Operator Certifications &amp; Safety compliance</h2>
              <p>
                All cranes, loaders, and haulage trucks are mobilized with certified operator crews. Under no circumstances should client personnel operate HighCloud heavy machinery unless explicitly authorized in writing by our dispatch directors. All site operations must comply with HSE zero-harm guidelines.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">4. Breakdown &amp; Scheduled Maintenance</h2>
              <p>
                We provide 24/7 maintenance response. In case of mechanical fault on site, our field team will be dispatched immediately. Scheduled lubrication and checkups must be allowed by the client, as detailed in the contract lease terms, to guarantee fleet longevity and safety.
              </p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-foreground font-[family-name:var(--font-heading)] mb-4">5. Governing Law</h2>
              <p>
                These terms are governed by and construed in accordance with the federal laws of the Sultanate of Oman. Any disputes arising from lease coordinates, mobilization damages, or payment schedules shall be settled under Omani commercial arbitration frameworks in Muscat.
              </p>
            </div>
          </GlassCard>
        </div>
      </section>

      <Footer />
    </main>
  );
}
