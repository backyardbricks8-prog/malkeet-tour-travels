'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { AlertCircle, ArrowUpRight, CheckCircle2, Phone } from 'lucide-react';
import heroInnovaImg from '@/src/assets/images/hero_innova_front_1796972222915.jpg';
import SafeImage from '@/components/SafeImage';
import { useClientToday } from '@/hooks/use-client-date';
import {
  BUSINESS_INFO,
  type VehicleCategoryName,
  buildWhatsAppUrl,
} from '@/lib/data';

interface HeroSectionProps {
  onPrefillBooking: (data: {
    pickup?: string;
    destination?: string;
    travelDate?: string;
    vehicle?: VehicleCategoryName;
  }) => void;
}

export default function HeroSection({ onPrefillBooking }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const [pickup, setPickup] = useState('');
  const [dropoff, setDropoff] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [vehicleType, setVehicleType] = useState<VehicleCategoryName>('SUV / Innova');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [whatsappHref, setWhatsappHref] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submitTimeoutRef = useRef<number | null>(null);
  const todayStr = useClientToday();

  useEffect(() => {
    return () => {
      if (submitTimeoutRef.current !== null) {
        window.clearTimeout(submitTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !heroRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleAvailabilitySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg(null);

    if (!pickup.trim()) {
      setErrorMsg('Please enter a pickup location in Delhi or NCR.');
      return;
    }
    if (!dropoff.trim()) {
      setErrorMsg('Please enter your drop-off location or destination.');
      return;
    }
    if (!travelDate) {
      setErrorMsg('Please select your travel date.');
      return;
    }

    setIsSubmitting(true);

    const message = [
      'Hello Malkeet Tour & Travel, I want to check taxi availability:',
      `• Pickup Location: ${pickup.trim()}`,
      `• Drop-off Location: ${dropoff.trim()}`,
      `• Travel Date: ${travelDate}`,
      `• Vehicle Type: ${vehicleType}`,
    ].join('\n');

    const url = buildWhatsAppUrl(message);
    setWhatsappHref(url);

    onPrefillBooking({
      pickup: pickup.trim(),
      destination: dropoff.trim(),
      travelDate,
      vehicle: vehicleType,
    });

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    submitTimeoutRef.current = window.setTimeout(() => {
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-0 flex-col justify-between overflow-hidden bg-[#0A0E12] pt-20 pb-8 text-white sm:pt-24 lg:min-h-[88vh] lg:pt-28 lg:pb-10"
    >
      {/* Desktop Studio Backdrop / Mobile Dedicated Framed Studio Stage */}
      <div className="pointer-events-none relative order-2 my-4 aspect-[16/10] w-full overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:z-0 lg:my-0 lg:aspect-auto lg:h-full">
        <SafeImage
          src={heroInnovaImg}
          alt="Silver Toyota Innova Crysta front view in dark studio for Malkeet Tour and Travel Delhi"
          fill
          priority
          quality={85}
          sizes="100vw"
          className="object-cover object-center opacity-95 lg:object-[50%_58%] lg:opacity-90"
          fallbackLabel="Malkeet Tour & Travel Fleet"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0A0E12] via-transparent to-[#0A0E12] lg:hidden"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-r lg:from-[#090D11]/92 lg:via-[#090D11]/35 lg:to-[#090D11]/88"
        />
        <div
          aria-hidden="true"
          className="hidden lg:block lg:absolute lg:inset-0 lg:bg-gradient-to-b lg:from-[#090D11]/75 lg:via-transparent lg:to-[#090D11]/95"
        />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 order-1 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-6 px-4 sm:px-6 lg:order-none lg:gap-10 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-6 pt-4 lg:grid-cols-12 lg:items-center lg:gap-8 lg:pt-12">
          {/* Left Flank: Brand Eyebrow + Oversized Display Heading */}
          <div className="hero-reveal lg:col-span-5">
            <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-[#D6B77A] uppercase sm:mb-4">
              {BUSINESS_INFO.name}
            </p>
            <h1 className="font-display max-w-lg text-[clamp(2rem,5vw,3.75rem)] leading-[1.06] font-semibold tracking-[-0.02em] text-white text-balance">
              Travel in Comfort. Arrive in Style.
            </h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base">
              Premium taxi services for Delhi, outstation journeys and unforgettable holidays.
            </p>
          </div>

          {/* Center Spacer keeping the studio Innova unobstructed on desktop */}
          <div className="hidden min-h-[260px] lg:col-span-3 lg:block" aria-hidden="true" />

          {/* Right Flank: Supporting Description & Direct Call */}
          <div className="hero-reveal hidden flex-col items-start lg:col-span-4 lg:flex lg:items-end lg:text-right">
            <h2 className="font-display text-lg font-medium tracking-[0.06em] text-[#D6B77A] uppercase">
              Your Journey Starts Here.
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/85">
              Reliable journeys, comfortable rides and convenient bookings.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-4 lg:justify-end">
              <a
                href={BUSINESS_INFO.phoneHref}
                className="inline-flex min-h-11 items-center gap-2 border border-white/25 bg-black/50 px-4 py-2 text-xs font-medium tracking-[0.14em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#D6B77A] hover:text-[#D6B77A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B77A]"
              >
                <Phone className="h-3.5 w-3.5 text-[#D6B77A]" />
                <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Right-Flank (Mobile) + Horizontal Dark Glass Booking Panel */}
      <div className="relative z-10 order-3 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:order-none lg:px-12">
        <div className="hero-reveal mb-5 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center lg:hidden">
          <div>
            <p className="font-display text-sm font-medium tracking-[0.08em] text-[#D6B77A] uppercase">
              Your Journey Starts Here.
            </p>
            <p className="mt-1 text-xs text-white/80">
              Reliable journeys, comfortable rides and convenient bookings.
            </p>
          </div>
          <a
            href={BUSINESS_INFO.phoneHref}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 border border-white/25 bg-black/50 px-4 py-2 text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:border-[#D6B77A] hover:text-[#D6B77A]"
          >
            <Phone className="h-3.5 w-3.5 text-[#D6B77A]" />
            <span className="tabular-nums">{BUSINESS_INFO.phoneDisplay}</span>
          </a>
        </div>

        <div className="hero-reveal lg:mt-14">
          <form
            onSubmit={handleAvailabilitySubmit}
            noValidate
            aria-label="Quick Taxi Availability Enquiry"
            className="border border-white/15 bg-[#101820]/90 p-4 backdrop-blur-md sm:p-5"
          >
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-3">
                <label
                  htmlFor="hero-pickup"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.16em] text-[#D6B77A] uppercase"
                >
                  Pickup Location
                </label>
                <input
                  id="hero-pickup"
                  type="text"
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  placeholder="Uttam Nagar / IGI Airport / Delhi"
                  className="h-11 w-full min-w-0 border border-white/20 bg-black/50 px-3.5 text-sm text-white placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                />
              </div>

              <div className="min-w-0 lg:col-span-3">
                <label
                  htmlFor="hero-dropoff"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.16em] text-[#D6B77A] uppercase"
                >
                  Drop-off Location
                </label>
                <input
                  id="hero-dropoff"
                  type="text"
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  placeholder="Shimla / Manali / Jaipur"
                  className="h-11 w-full min-w-0 border border-white/20 bg-black/50 px-3.5 text-sm text-white placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                />
              </div>

              <div className="min-w-0 lg:col-span-2">
                <label
                  htmlFor="hero-date"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.16em] text-[#D6B77A] uppercase"
                >
                  Travel Date
                </label>
                <input
                  id="hero-date"
                  type="date"
                  min={todayStr || undefined}
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                  className="h-11 w-full min-w-0 max-w-full appearance-none border border-white/20 bg-black/50 px-3.5 text-sm text-white tabular-nums [color-scheme:dark] focus:border-[#D6B77A] focus:outline-none"
                />
              </div>

              <div className="min-w-0 lg:col-span-2">
                <label
                  htmlFor="hero-vehicle"
                  className="mb-1.5 block text-[11px] font-medium tracking-[0.16em] text-[#D6B77A] uppercase"
                >
                  Vehicle Type
                </label>
                <select
                  id="hero-vehicle"
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value as VehicleCategoryName)}
                  className="h-11 w-full min-w-0 border border-white/20 bg-black/70 px-3.5 text-sm text-white focus:border-[#D6B77A] focus:outline-none"
                >
                  <option value="Sedan">Sedan</option>
                  <option value="SUV / Innova">SUV / Innova</option>
                  <option value="Tempo Traveller">Tempo Traveller</option>
                </select>
              </div>

              <div className="min-w-0 md:col-span-2 lg:col-span-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex h-11 w-full cursor-pointer items-center justify-center whitespace-nowrap bg-[#D6B77A] px-4 text-xs font-semibold tracking-[0.14em] text-[#101820] uppercase transition-colors duration-200 hover:bg-[#e2c68e] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isSubmitting ? 'OPENING WHATSAPP...' : 'CHECK AVAILABILITY'}
                </button>
              </div>
            </div>

            {errorMsg ? (
              <div
                role="alert"
                className="mt-3 flex items-center gap-2 border border-red-400/40 bg-red-950/50 px-3.5 py-2 text-xs text-red-200"
              >
                <AlertCircle className="h-4 w-4 shrink-0 text-red-300" />
                <span>{errorMsg}</span>
              </div>
            ) : null}

            {whatsappHref ? (
              <div
                role="status"
                className="mt-3 flex flex-wrap items-center justify-between gap-3 border border-[#D6B77A]/40 bg-[#101820] px-3.5 py-2.5 text-xs text-white"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D6B77A]" />
                  <span>
                    Enquiry prepared for WhatsApp. If WhatsApp did not open automatically, use the direct link.
                  </span>
                </div>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#D6B77A] underline-offset-4 hover:underline"
                >
                  Open WhatsApp Enquiry
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
