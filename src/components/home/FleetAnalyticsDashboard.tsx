'use client';

import { motion } from 'motion/react';
import { ShieldCheck, Cpu, Navigation2, Activity, Settings, Radio } from 'lucide-react';
import { fleetMetrics } from '@/data/site';

function TelemetryDial({ label, value, color, delay }: { label: string; value: number; color: string; delay: number }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="premium-card p-6 relative overflow-hidden flex items-center gap-6 border-white/5 bg-white/[0.015]"
    >
      {/* Cyberpunk corner brackets */}
      <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/20" />
      <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/20" />
      <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/20" />
      <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/20" />

      {/* SVG Dial */}
      <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
        <svg className="w-full h-full transform -rotate-90">
          {/* Background track */}
          <circle
            cx="40"
            cy="40"
            r={radius}
            className="stroke-white/5"
            strokeWidth="5"
            fill="transparent"
          />
          {/* Active progress */}
          <motion.circle
            cx="40"
            cy="40"
            r={radius}
            stroke={color}
            strokeWidth="5"
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: delay + 0.2, ease: 'easeOut' }}
            strokeLinecap="round"
          />
        </svg>
        <span className="absolute text-base font-bold font-mono text-white">
          {value}%
        </span>
      </div>

      <div>
        <h4 className="text-sm font-semibold tracking-wider text-muted uppercase font-[family-name:var(--font-heading)]">
          {label}
        </h4>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-mono text-green-400">TELEMETRY SECURE</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function FleetAnalyticsDashboard() {
  return (
    <section className="relative section-spacing" id="analytics">
      {/* Background glow and grids */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(244,121,32,0.03)_0%,_transparent_65%)]" />
      <div className="absolute inset-0 bg-grid opacity-10" />

      <div className="max-w-[1400px] w-[90%] mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 font-mono text-xs mb-6 tracking-widest uppercase">
            <Radio className="w-4 h-4 animate-pulse" />
            Live Operations &amp; Telemetry
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-heading)] gradient-text mb-6">
            Fleet Performance Console
          </h2>
          <p className="text-muted text-lg max-w-2xl mx-auto leading-relaxed">
            Real-time diagnostics and PDO-compliant health metrics broadcasting from our heavy machinery across Oman.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Telemetry Dials Grid (Spans 2 columns) */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {fleetMetrics.map((item, i) => (
              <TelemetryDial
                key={item.label}
                label={item.label}
                value={item.value}
                color={item.color}
                delay={i * 0.1}
              />
            ))}

            {/* Custom KPI Card to balance layout */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="premium-card p-6 relative overflow-hidden flex items-center gap-6 border-white/5 bg-white/[0.015]"
            >
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-white/20" />
              <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-white/20" />
              <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-white/20" />
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-white/20" />

              <div className="w-20 h-20 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-10 h-10 text-orange-500" />
              </div>

              <div>
                <h4 className="text-sm font-semibold tracking-wider text-muted uppercase font-[family-name:var(--font-heading)]">
                  PDO Compliance
                </h4>
                <div className="text-2xl font-bold font-mono text-white mt-1">100%</div>
                <div className="text-xs text-muted mt-0.5">Audited HSSE Fleet standards</div>
              </div>
            </motion.div>
          </div>

          {/* Telemetry Control Terminal (Spans 1 column) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="premium-card p-8 relative flex flex-col justify-between border-white/5 bg-white/[0.015] h-full"
          >
            {/* Tech accents */}
            <div className="absolute top-3 left-3 w-3 h-3 border-t-2 border-l-2 border-orange-500/40" />
            <div className="absolute top-3 right-3 w-3 h-3 border-t-2 border-r-2 border-orange-500/40" />
            <div className="absolute bottom-3 left-3 w-3 h-3 border-b-2 border-l-2 border-orange-500/40" />
            <div className="absolute bottom-3 right-3 w-3 h-3 border-b-2 border-r-2 border-orange-500/40" />

            <div>
              <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
                <div className="flex items-center gap-3">
                  <Cpu className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-bold font-mono text-white tracking-widest">SYSTEM MONITOR</span>
                </div>
                <span className="text-[10px] font-mono bg-green-500/10 border border-green-500/30 text-green-400 px-2 py-0.5 rounded uppercase">
                  SECURE
                </span>
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted tracking-wider uppercase">Active Beacons</span>
                  <span className="text-sm font-bold font-mono text-white">198 Units</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted tracking-wider uppercase">Telemetry Frequency</span>
                  <span className="text-sm font-bold font-mono text-white">433.92 MHz</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted tracking-wider uppercase">GPS Status</span>
                  <span className="text-sm font-bold font-mono text-green-400">ONLINE</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted tracking-wider uppercase">Data Uplink</span>
                  <span className="text-sm font-bold font-mono text-white">99.8% Uptime</span>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-3.5 mb-4">
                <span className="relative flex h-3.5 w-3.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500" />
                </span>
                <span className="text-sm font-bold font-mono text-green-400">All Systems Operational</span>
              </div>
              <p className="text-xs text-muted leading-relaxed">
                Diagnostics broadcasting from active project zones: Muscat, Duqm, Fahud, and Sohar. Last connection: Just now.
              </p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
