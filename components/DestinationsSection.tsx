'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass, Landmark, Mountain, Sun } from 'lucide-react';
import destHimalayasImg from '@/src/assets/images/dest_himalayas_road_1796972222697.jpg';
import destAmritsarImg from '@/src/assets/images/dest_amritsar_dusk_1796972222709.jpg';
import destRajasthanImg from '@/src/assets/images/dest_rajasthan_palace_1796972222068.jpg';
import SafeImage from '@/components/SafeImage';
import { DESTINATIONS, type DestinationItem } from '@/lib/data';

gsap.registerPlugin(ScrollTrigger);

interface DestinationsSectionProps {
  onSelectDestination: (destinationName: string) => void;
}

const DESTINATION_IMAGES = {
  himalayas: destHimalayasImg,
  amritsar: destAmritsarImg,
  rajasthan: destRajasthanImg,
} as const;

function MotifIcon({ motif }: { motif?: DestinationItem['motif'] }) {
  switch (motif) {
    case 'mountain':
      return <Mountain className="h-7 w-7 text-[#D6B77A]" strokeWidth={1.5} />;
    case 'lake':
      return <Landmark className="h-7 w-7 text-[#D6B77A]" strokeWidth={1.5} />;
    case 'desert':
      return <Sun className="h-7 w-7 text-[#D6B77A]" strokeWidth={1.5} />;
    default:
      return <Compass className="h-7 w-7 text-[#D6B77A]" strokeWidth={1.5} />;
  }
}

export default function DestinationsSection({
  onSelectDestination,
}: DestinationsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !sectionRef.current) {
      return;
    }

    ScrollTrigger.config({ ignoreMobileResize: true });

    const ctx = gsap.context(() => {
      gsap.from('.destination-card', {
        y: 24,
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
      id="destinations"
      ref={sectionRef}
      className="border-b border-[#101820]/10 bg-[#F5F5F2] py-20 text-[#101820] lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#101820]/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.22em] text-[#7A5E28] uppercase">
              Popular Destinations
            </p>
            <h2 className="font-display mt-3 max-w-2xl text-3xl leading-tight font-semibold tracking-tight text-[#101820] text-balance sm:text-4xl">
              Curated Outstation Journeys Across North India.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#101820]/75 sm:text-base">
            Direct Delhi departures to Himalayan hill stations, heritage capitals, and desert fortresses with experienced outstation chauffeurs.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DESTINATIONS.map((dest) => {
            if (dest.visualType === 'photo' && dest.imageKey) {
              return (
                <article
                  key={dest.id}
                  className="destination-card group relative flex aspect-[4/5] flex-col justify-end overflow-hidden bg-[#101820] text-white sm:aspect-[4/4]"
                >
                  <SafeImage
                    src={DESTINATION_IMAGES[dest.imageKey]}
                    alt={`${dest.name}, ${dest.region} outstation taxi from Delhi`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    fallbackLabel={dest.name}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15"
                  />

                  <div className="relative z-10 p-6 sm:p-8">
                    <div className="flex items-center gap-2 text-xs text-[#D6B77A]">
                      <span>{dest.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dest.routeLabel}</span>
                    </div>
                    <h3 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white">
                      {dest.name}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-white/80">
                      {dest.description}
                    </p>
                    <button
                      type="button"
                      onClick={() => onSelectDestination(dest.name)}
                      className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D6B77A] uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B77A]"
                    >
                      <span>Plan {dest.name} Trip</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </button>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={dest.id}
                className="destination-card group relative flex aspect-[4/5] flex-col justify-between overflow-hidden border border-[#101820]/15 bg-[#101820] p-6 text-white sm:aspect-[4/4] sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(214,183,122,0.14),transparent_55%)]"
                />
                <div className="relative z-10 flex items-start justify-between border-b border-white/10 pb-6">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#D6B77A]">
                      <span>{dest.region}</span>
                      <span aria-hidden="true">·</span>
                      <span>{dest.routeLabel}</span>
                    </div>
                    <h3 className="font-display mt-3 text-3xl font-semibold tracking-tight text-white">
                      {dest.name}
                    </h3>
                  </div>
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#D6B77A]/30 bg-white/[0.03]">
                    <MotifIcon motif={dest.motif} />
                  </div>
                </div>

                <div className="relative z-10">
                  <p className="text-sm leading-relaxed text-white/80">
                    {dest.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => onSelectDestination(dest.name)}
                    className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#D6B77A] uppercase transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B77A]"
                  >
                    <span>Plan {dest.name} Trip</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
