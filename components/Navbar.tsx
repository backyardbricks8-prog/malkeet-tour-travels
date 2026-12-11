'use client';

import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BUSINESS_INFO, NAV_LINKS } from '@/lib/data';

interface NavbarProps {
  onBookClick: () => void;
}

export default function Navbar({ onBookClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-[#D6B77A] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:tracking-wider focus:text-[#101820] focus:uppercase"
      >
        Skip to main content
      </a>

      <header className="absolute inset-x-0 top-0 z-40 border-b border-white/10 bg-black/55 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3.5 sm:gap-8 sm:px-6 sm:py-4 lg:px-12">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#home');
            }}
            className="font-display shrink-0 whitespace-nowrap text-base font-semibold tracking-[0.22em] text-white uppercase transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B77A] sm:text-lg"
          >
            {BUSINESS_INFO.wordmark}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className="group relative shrink-0 whitespace-nowrap py-1 text-xs font-medium tracking-[0.16em] text-white/85 uppercase transition-colors duration-200 hover:text-[#D6B77A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B77A]"
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[#D6B77A] transition-transform duration-200 group-hover:scale-x-100"
                />
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary CTA + mobile menu trigger */}
          <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onBookClick();
              }}
              className="hidden shrink-0 cursor-pointer whitespace-nowrap bg-[#D6B77A] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#101820] uppercase transition-colors duration-200 hover:bg-[#e2c68e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:inline-flex"
            >
              BOOK YOUR RIDE
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/15 bg-white/5 text-white transition-colors hover:border-[#D6B77A] hover:text-[#D6B77A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B77A] lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="border-t border-white/10 bg-[#101820]/98 px-4 py-5 backdrop-blur-lg sm:px-6 lg:hidden"
            >
              <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="flex min-h-11 items-center border-b border-white/10 py-3 text-xs font-medium tracking-[0.18em] text-white/90 uppercase transition-colors hover:text-[#D6B77A]"
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-4">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onBookClick();
                    }}
                    className="flex min-h-11 w-full cursor-pointer items-center justify-center bg-[#D6B77A] px-5 py-3 text-xs font-semibold tracking-[0.16em] text-[#101820] uppercase transition-colors hover:bg-[#e2c68e]"
                  >
                    BOOK YOUR RIDE
                  </button>
                </div>
              </nav>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>
    </>
  );
}
