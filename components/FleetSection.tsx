'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import heroInnovaImg from '@/src/assets/images/hero_innova_front_1796972222915.jpg';
import fleetSedanImg from '@/src/assets/images/fleet_sedan_studio_1796972222779.jpg';
import fleetTempoImg from '@/src/assets/images/fleet_tempo_traveller_1796972222613.jpg';
import SafeImage from '@/components/SafeImage';
import { FLEET_CATEGORIES, type VehicleCategoryName } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

interface FleetSectionProps {
  onSelectVehicle: (vehicle: VehicleCategoryName) => void;
}

const FLEET_IMAGES = {
  sedan: fleetSedanImg,
  innova: heroInnovaImg,
  tempo: fleetTempoImg,
} as const;

export default function FleetSection({ onSelectVehicle }: FleetSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) {
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      gsap.from('.fleet-card', {
        y: 24,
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
      id="fleet"
      ref={sectionRef}
      className="bg-[#101820] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#D6B77A] uppercase">
              Our Fleet
            </p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-white text-balance sm:text-4xl">
              Well-Maintained Vehicles for Every Route.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/75 sm:text-base">
            Select your preferred vehicle category and confirm availability directly with our Delhi dispatch desk.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {FLEET_CATEGORIES.map((item) => (
            <article
              key={item.id}
              className="fleet-card group flex flex-col justify-between border border-white/12 bg-[#111111]"
            >
              <div>
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0E12]">
                  <SafeImage
                    src={FLEET_IMAGES[item.imageKey]}
                    alt={`${item.category} available with Malkeet Tour & Travel Delhi`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    fallbackLabel={item.category}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent opacity-60"
                  />
                </div>

                <div className="p-7 sm:p-8">
                  <p className="text-xs font-medium text-[#D6B77A]">
                    {item.idealFor}
                  </p>
                  <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-white">
                    {item.category}
                  </h3>
                  <p className="mt-1 text-xs tracking-wide text-white/60 uppercase">
                    {item.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">
                    {item.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 px-7 py-5 sm:px-8">
                <button
                  type="button"
                  onClick={() => onSelectVehicle(item.category)}
                  className="inline-flex min-h-11 w-full cursor-pointer items-center justify-between text-xs font-semibold tracking-[0.14em] text-[#D6B77A] uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B77A]"
                >
                  <span>Book {item.category}</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
