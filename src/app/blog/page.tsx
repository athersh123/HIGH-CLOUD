'use client';

import { motion } from 'motion/react';
import PageShell from '@/components/layout/PageShell';
import PageHero from '@/components/layout/PageHero';
import Image from 'next/image';
import { ArrowRight, Clock } from 'lucide-react';

const posts = [
  {
    title: 'Rigging & Lifting Safety Protocols in Muscat Construction',
    category: 'Construction',
    date: 'Dec 15, 2026',
    readTime: '8 min',
    excerpt: 'Essential safety parameters, AutoCAD rigging designs, and supervisor frameworks for heavy lifting in civic infrastructure.',
    image: '/images/fleet/crane_project.png',
  },
  {
    title: 'Diesel Genset Load Banking: Guaranteeing Power Continuity',
    category: 'Oil & Gas',
    date: 'Dec 10, 2026',
    readTime: '6 min',
    excerpt: 'Load testing protocols for temporary generator spreads to prevent cylinder glazing and ensure uninterrupted site operations.',
    image: '/images/fleet/generator.png',
  },
  {
    title: 'Duqm Port Logistics: Sourcing Over-Dimensional Heavy Spreads',
    category: 'Logistics',
    date: 'Dec 5, 2026',
    readTime: '10 min',
    excerpt: 'Organizing lowbed trailers, police escorts, and route surveys for mobilizing heavy industrial refinery cargo.',
    image: '/images/fleet/wheel_loader.png',
  },
  {
    title: 'Why Preventive OEM Maintenance Beats Corrective Downtime',
    category: 'Heavy Equipment',
    date: 'Nov 28, 2026',
    readTime: '12 min',
    excerpt: 'The cost-to-benefit ratio of certified preventive maintenance checks compared to on-site mechanical failure in desert locations.',
    image: '/images/fleet/excavator.jpg',
  },
  {
    title: 'Crawler Cranes vs Mobile Cranes: Selecting the Right Lift',
    category: 'Cranes',
    date: 'Nov 20, 2026',
    readTime: '9 min',
    excerpt: 'Load curves, terrain pressure capacities, and assembly overheads to determine optimal lifting machinery for your project.',
    image: '/images/fleet/crane.jpg',
  },
  {
    title: 'PDO Safety Compliance: Equipment Standards in Oman Oil Fields',
    category: 'Oil & Gas',
    date: 'Nov 15, 2026',
    readTime: '7 min',
    excerpt: 'Petroleum Development Oman criteria, IVMS vehicle telemetry, spark-arrestor setups, and operator certifications.',
    image: '/images/fleet/bulldozer.png',
  },
  {
    title: 'Maritime Cargo Loading: Flat-top Barge Lease Frameworks',
    category: 'Logistics',
    date: 'Nov 10, 2026',
    readTime: '8 min',
    excerpt: 'Tugboat configurations, mooring stability, and deck loading calculations for transporting cargo at marine jetties.',
    image: '/images/fleet/crane_project.png',
  },
  {
    title: 'Navigating GCC Highway Regulations for Heavy Haulage',
    category: 'Construction',
    date: 'Nov 5, 2026',
    readTime: '11 min',
    excerpt: 'Permit rules, peak-hour travel bans, and axle load limits across Oman and neighboring border points.',
    image: '/images/fleet/jcb.jpg',
  },
  {
    title: 'Telehandler Safety Guidelines for Warehousing Zones',
    category: 'Warehousing',
    date: 'Oct 30, 2026',
    readTime: '9 min',
    excerpt: 'Load distribution, stability indicators, and pedestrian control in high-speed terminal warehousing logistics.',
    image: '/images/fleet/forklift.jpg',
  },
];

const categoryColors: Record<string, string> = {
  Cranes: '#F47920',
  Logistics: '#FF9F43',
  Construction: '#10B981',
  'Oil & Gas': '#FFB300',
  Warehousing: '#FFC048',
  'Heavy Equipment': '#E15A00',
};

export default function BlogPage() {
  return (
    <PageShell theme="blog" bgImage="/images/fleet/jcb.jpg">
      <PageHero
        tag="Blog"
        title={<>Fleet &amp; <span className="gradient-text">Operations</span> Insights</>}
        description="Practical rigging guides, heavy logistics reviews, and safety updates from our engineering and maintenance planners."
      />

      <section className="section-spacing">
        <div className="max-w-[1800px] w-[90%] md:w-[92%] lg:w-[95%] mx-auto">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="blog-article-card group cursor-pointer mb-12 overflow-hidden"
          >
            <div className="flex flex-col lg:flex-row">
              <div className="relative lg:w-[45%] h-[280px] lg:h-auto min-h-[280px] overflow-hidden">
                <Image
                  src={posts[0].image}
                  alt={posts[0].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              </div>
              <div className="flex-1 px-10 md:px-14 lg:px-16 py-10 md:py-14 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-4 mb-8">
                  <span
                    className="text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider"
                    style={{ backgroundColor: `${categoryColors[posts[0].category]}18`, color: categoryColors[posts[0].category] }}
                  >
                    {posts[0].category}
                  </span>
                  <span className="text-xs text-muted">{posts[0].date}</span>
                  <span className="text-xs text-muted flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {posts[0].readTime}
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold font-[family-name:var(--font-heading)] mb-7 group-hover:text-primary transition-colors leading-snug">
                  {posts[0].title}
                </h2>
                <p className="text-muted leading-relaxed mb-12">{posts[0].excerpt}</p>
                <span className="text-primary font-semibold text-sm flex items-center gap-2 uppercase tracking-wider">
                  Read Article
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
              </div>
            </div>
          </motion.article>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-12 items-stretch">
            {posts.slice(1).map((post, i) => (
              <motion.article
                key={post.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="blog-article-card group cursor-pointer"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#090B0E] via-[#090B0E]/40 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-md border border-white/10"
                      style={{ backgroundColor: `${categoryColors[post.category]}20`, color: categoryColors[post.category] }}
                    >
                      {post.category}
                    </span>
                  </div>
                </div>

                <div className="px-8 md:px-10 pt-8 md:pt-10 pb-8 md:pb-10 flex flex-col flex-1">
                  <div className="flex items-center gap-3 mb-7 text-xs text-muted">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold font-[family-name:var(--font-heading)] text-white mb-6 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed mb-9 flex-1 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <div className="pt-7 border-t border-white/5 flex items-center justify-between text-primary font-semibold text-xs uppercase tracking-widest">
                    <span>Read Article</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
