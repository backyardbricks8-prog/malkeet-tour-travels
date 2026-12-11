'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, MapPin, Phone } from 'lucide-react';
import fleetSedanImg from '@/src/assets/images/fleet_sedan_studio_1796972222779.jpg';
import SafeImage from '@/components/SafeImage';
import { BUSINESS_INFO } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  onBookClick: () => void;
}

export default function AboutSection({ onBookClick }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) {
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 20,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 90%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="border-b border-[#101820]/10 bg-white py-20 text-[#101820] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <div className="about-reveal flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#7A5E28] uppercase">
                About Us · {BUSINESS_INFO.hindiName}
              </p>
              <h2 className="font-display mt-3 max-w-xl text-3xl leading-tight font-semibold tracking-tight text-[#101820] text-balance sm:text-4xl lg:text-5xl">
                More Than Just a Ride.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#101820]/80">
                Discover convenient and comfortable travel services with {BUSINESS_INFO.name}. Based near Uttam Nagar West Metro Station in New Delhi, we focus on clean vehicles, punctual pickups, and attentive personal service for every local trip, airport transfer, and outstation journey.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#101820]/10 pt-8 sm:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-[0.1em] text-[#101820] uppercase">
                    Direct Personal Dispatch
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#101820]/75">
                    Speak directly with our Delhi booking desk via phone or WhatsApp for clear route coordination without third-party confusion.
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-sm font-semibold tracking-[0.1em] text-[#101820] uppercase">
                    Delhi &amp; North India
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#101820]/75">
                    Seamless coverage across Uttam Nagar, West Delhi, IGI Airport, NCR business districts, and popular outstation highways.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-[#101820]/10 pt-8">
              <button
                type="button"
                onClick={onBookClick}
                className="inline-flex min-h-11 cursor-pointer items-center gap-2 bg-[#101820] px-6 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#1e2c3a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101820]"
              >
                <span>Plan Your Journey</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D6B77A]" />
              </button>

              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 border border-[#101820]/25 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#101820] uppercase transition-colors hover:border-[#101820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#101820]"
              >
                <Phone className="h-3.5 w-3.5 text-[#7A5E28]" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Vehicle Photography Column */}
          <div className="about-reveal lg:col-span-6">
            <div className="relative min-h-[340px] w-full overflow-hidden bg-[#101820] lg:h-full lg:min-h-[500px]">
              <SafeImage
                src={fleetSedanImg}
                alt="Malkeet Tour & Travel executive vehicle in architectural dark studio"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
                fallbackLabel={BUSINESS_INFO.name}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#101820]/90 via-transparent to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                <div className="flex items-start gap-2.5 text-xs text-white/85">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B77A]" />
                  <span>{BUSINESS_INFO.fullAddress}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
