'use client';

import {
  ArrowUpRight,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import { useClientYear } from '@/hooks/use-client-date';
import { BUSINESS_INFO, NAV_LINKS, buildWhatsAppUrl } from '@/lib/data';

export default function ContactSection() {
  const year = useClientYear();

  const handleScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <section
        id="contact"
        className="border-b border-[#101820]/10 bg-[#F5F5F2] py-20 text-[#101820] lg:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#101820]/15 pb-10 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#7A5E28] uppercase">
                Contact &amp; Dispatch
              </p>
              <h2 className="font-display mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#101820] text-balance sm:text-4xl">
                Connect with {BUSINESS_INFO.name}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#101820]/75 sm:text-base">
              Visit our Delhi office near Uttam Nagar West Metro Station or reach our booking desk directly by phone or WhatsApp.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Phone Card */}
            <div className="flex flex-col justify-between border border-[#101820]/12 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#7A5E28] uppercase">
                  <Phone className="h-4 w-4" />
                  <span>Direct Phone</span>
                </div>
                <p className="font-display mt-5 text-2xl font-semibold tracking-tight text-[#101820] tabular-nums">
                  {BUSINESS_INFO.phoneDisplay}
                </p>
                <p className="mt-2 text-sm text-[#101820]/75">
                  Call directly for instant local pickup, airport transfer, or outstation quotes.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2 bg-[#101820] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1e2c3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101820]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#D6B77A]" />
                  <span>Click to Call</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-[#101820]/25 px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#101820] uppercase transition-colors hover:border-[#101820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101820]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#7A5E28]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            {/* Office Address & Directions */}
            <div className="flex flex-col justify-between border border-[#101820]/12 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#7A5E28] uppercase">
                  <MapPin className="h-4 w-4" />
                  <span>Office Address</span>
                </div>
                <p className="font-display mt-5 text-lg font-semibold text-[#101820]">
                  {BUSINESS_INFO.shortAddress}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#101820]/75">
                  {BUSINESS_INFO.fullAddress}
                </p>
                <p className="mt-2 text-xs text-[#101820]/70">
                  Plus Code: {BUSINESS_INFO.plusCode}
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={BUSINESS_INFO.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-[#101820]/25 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#101820] uppercase transition-colors hover:border-[#101820] hover:bg-[#101820] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101820]"
                >
                  <Navigation className="h-3.5 w-3.5" />
                  <span>Google Maps Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Instagram & Social */}
            <div className="flex flex-col justify-between border border-[#101820]/12 bg-white p-6 sm:p-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#7A5E28] uppercase">
                  <Instagram className="h-4 w-4" />
                  <span>Instagram</span>
                </div>
                <p className="font-display mt-5 text-xl font-semibold text-[#101820]">
                  @malkeettour_travel81
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#101820]/75">
                  Follow our latest journeys, outstation dispatches, and travel highlights across North India.
                </p>
              </div>
              <div className="mt-8">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-[#101820]/25 px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#101820] uppercase transition-colors hover:border-[#101820] hover:bg-[#101820] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101820]"
                >
                  <Instagram className="h-3.5 w-3.5" />
                  <span>Visit Instagram</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#111111] py-14 text-white">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-10 lg:flex-row lg:items-start">
            <div>
              <p className="font-display text-lg font-semibold tracking-[0.22em] text-white uppercase">
                {BUSINESS_INFO.wordmark}
              </p>
              <p className="mt-1 text-xs tracking-[0.16em] text-[#D6B77A] uppercase">
                {BUSINESS_INFO.subtitle} · {BUSINESS_INFO.hindiName}
              </p>
              <p className="mt-4 max-w-sm text-sm text-white/75">
                {BUSINESS_INFO.tagline}
              </p>
            </div>

            <nav
              aria-label="Footer Navigation"
              className="flex flex-wrap items-center gap-6"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleScroll(link.href);
                  }}
                  className="py-1 text-xs font-medium tracking-[0.16em] text-white/80 uppercase transition-colors hover:text-[#D6B77A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B77A]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="text-sm text-white/80 lg:text-right">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="font-medium text-white tabular-nums transition-colors hover:text-[#D6B77A]"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
              <p className="mt-1 text-xs text-white/70">
                {BUSINESS_INFO.shortAddress}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-white/65 sm:flex-row sm:items-center">
            <p>
              © {year} {BUSINESS_INFO.name}. All rights reserved.
            </p>
            <p>Uttam Nagar West, New Delhi · {BUSINESS_INFO.plusCode}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
