'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/industries', label: 'Industries' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/careers', label: 'Careers' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

function isActiveLink(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 h-[72px] lg:h-[96px] flex items-center ${
          isScrolled
            ? 'bg-background/85 backdrop-blur-2xl border-b border-primary/25 shadow-[0_4px_40px_rgba(0,0,0,0.5)]'
            : 'bg-transparent backdrop-blur-sm border-b border-white/[0.04]'
        }`}
      >
        <div className="max-w-[1400px] w-[90%] mx-auto flex items-center justify-between lg:justify-start h-full">

          <div className="flex-1 flex justify-start items-center">
            <Link href="/" className="hc-brand-link flex items-center flex-shrink-0" aria-label="HighCloud Trading LLC – Home">
              <div className="hc-icon-wrap">
                <Image
                  src="/images/highcloud-logo-transparent.png"
                  alt="HighCloud Trading LLC"
                  width={230}
                  height={230}
                  className="hc-icon"
                  priority
                  unoptimized
                />
              </div>
            </Link>
          </div>

          <div className="hidden lg:flex justify-center items-center flex-shrink-0">
            <nav className="flex items-center gap-8 xl:gap-10" aria-label="Primary navigation">
              {navLinks.map((link) => {
                const active = isActiveLink(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-2 py-2 text-[16px] font-semibold tracking-wide transition-all duration-300 rounded-lg group whitespace-nowrap uppercase ${
                      active ? 'nav-link-active text-white' : 'text-white/65 hover:text-white'
                    }`}
                  >
                    {link.label}
                    <span className="absolute inset-0 -z-10 rounded-lg bg-primary/0 group-hover:bg-primary/6 transition-colors duration-300" />
                    <span
                      className={`nav-underline ${active ? 'nav-underline-active' : ''}`}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="flex-1 flex justify-end items-center gap-4">
            <div className="hidden lg:block flex-shrink-0">
              <Link
                href="/contact"
                className="magnetic-btn magnetic-btn-primary text-white text-sm px-8 py-3.5 tracking-wide"
              >
                Request Quote
              </Link>
            </div>

            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center z-50"
              aria-label="Toggle menu"
              aria-expanded={isMobileOpen}
            >
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <motion.span
                  animate={isMobileOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                  className="block w-full h-0.5 bg-foreground origin-center"
                />
                <motion.span
                  animate={isMobileOpen ? { opacity: 0, x: 20 } : { opacity: 1, x: 0 }}
                  className="block w-full h-0.5 bg-foreground"
                />
                <motion.span
                  animate={isMobileOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                  className="block w-full h-0.5 bg-foreground origin-center"
                />
              </div>
            </button>
          </div>

        </div>
      </motion.nav>

      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl lg:hidden flex flex-col justify-center"
          >
            <div className="absolute top-0 left-0 right-0 h-[72px] flex items-center px-[5%] border-b border-primary/20 bg-background/50 backdrop-blur-md">
              <Link href="/" onClick={() => setIsMobileOpen(false)} className="flex items-center">
                <div className="hc-icon-wrap-sm">
                  <Image
                    src="/images/highcloud-logo-transparent.png"
                    alt="HighCloud Trading LLC"
                    width={184}
                    height={184}
                    className="hc-icon-sm"
                    unoptimized
                  />
                </div>
              </Link>
            </div>

            <div className="flex flex-col items-center justify-center gap-7 mt-[72px] px-6">
              {navLinks.map((link, i) => {
                const active = isActiveLink(pathname, link.href);
                return (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 20 }}
                    transition={{ delay: i * 0.05, duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileOpen(false)}
                      className={`text-2xl font-semibold font-[family-name:var(--font-heading)] transition-colors uppercase tracking-wider ${
                        active ? 'text-primary' : 'text-foreground hover:text-primary'
                      }`}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                );
              })}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ delay: 0.4, duration: 0.3 }}
                className="mt-4"
              >
                <Link
                  href="/contact"
                  onClick={() => setIsMobileOpen(false)}
                  className="magnetic-btn magnetic-btn-primary text-white text-base px-8 py-3"
                >
                  Request Quote
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx global>{`
        .hc-brand-link {
          text-decoration: none;
          display: flex;
          align-items: center;
        }
        .hc-icon-wrap {
          position: relative;
          width: 92px;
          height: 92px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.35s ease;
        }
        .hc-icon {
          width: 92px;
          height: 92px;
          object-fit: contain;
          background: transparent !important;
          border: none !important;
          outline: none !important;
          box-shadow: none !important;
          display: block;
          filter: drop-shadow(0 0 8px rgba(244, 121, 32, 0.35)) drop-shadow(0 0 2px rgba(255, 255, 255, 0.4));
          transition:
            filter 0.35s ease,
            transform 0.35s cubic-bezier(0.25, 1, 0.5, 1);
          will-change: filter, transform;
        }
        .hc-brand-link:hover .hc-icon {
          filter: drop-shadow(0 0 14px rgba(244, 121, 32, 0.55)) drop-shadow(0 0 3px rgba(255, 255, 255, 0.6));
          transform: scale(1.03);
        }
        .hc-icon-wrap-sm {
          width: 69px;
          height: 69px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hc-icon-sm {
          width: 69px;
          height: 69px;
          object-fit: contain;
          display: block;
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          filter: drop-shadow(0 0 8px rgba(244, 121, 32, 0.35));
        }
        @media (max-width: 1023px) {
          .hc-icon-wrap {
            width: 69px;
            height: 69px;
          }
          .hc-icon {
            width: 69px;
            height: 69px;
          }
        }
      `}</style>
    </>
  );
}
