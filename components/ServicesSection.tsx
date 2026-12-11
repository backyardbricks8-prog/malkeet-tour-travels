'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { SERVICES, type ServiceItem, type VehicleCategoryName } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem, defaultVehicle: VehicleCategoryName) => void;
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) {
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      gsap.from('.service-card', {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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
      id="services"
      ref={sectionRef}
      className="border-b border-[#101820]/10 bg-[#F5F5F2] py-20 text-[#101820] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#101820]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#7A5E28] uppercase">
              Our Services
            </p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-[#101820] text-balance sm:text-4xl">
              Tailored Taxi &amp; Chauffeur Services from Delhi.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#101820]/75 sm:text-base">
            From early-morning airport pickups to multi-day mountain and heritage tours, every booking is handled directly for dependable comfort.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-px bg-[#101820]/10 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="service-card group flex flex-col justify-between bg-[#F5F5F2] p-6 transition-colors duration-200 hover:bg-white sm:p-8 lg:p-10"
            >
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#101820]/10 pb-5">
                  <span className="font-display text-sm font-semibold tracking-[0.12em] text-[#7A5E28] tabular-nums">
                    {service.index}.
                  </span>
                  <span className="text-xs font-medium text-[#101820]/70">
                    {service.subtitle}
                  </span>
                </div>

                <h3 className="font-display mt-6 text-xl font-semibold tracking-tight text-[#101820]">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#101820]/75">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-2">
                <button
                  type="button"
                  onClick={() => onSelectService(service, service.defaultVehicle)}
                  className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#101820] uppercase transition-colors duration-200 group-hover:text-[#7A5E28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#101820]"
                >
                  <span>Enquire Service</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
