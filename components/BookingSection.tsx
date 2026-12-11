'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useClientToday } from '@/hooks/use-client-date';
import {
  BUSINESS_INFO,
  type VehicleCategoryName,
  buildWhatsAppUrl,
} from '@/lib/data';

export interface BookingFormValues {
  fullName: string;
  phone: string;
  pickup: string;
  destination: string;
  travelDate: string;
  vehiclePreference: VehicleCategoryName;
  passengers: string;
  additionalMessage: string;
}

interface BookingSectionProps {
  values: BookingFormValues;
  onChange: (updater: (prev: BookingFormValues) => BookingFormValues) => void;
  onReset: () => void;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  pickup?: string;
  destination?: string;
  travelDate?: string;
  passengers?: string;
}

export default function BookingSection({
  values,
  onChange,
  onReset,
}: BookingSectionProps) {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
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

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setSubmittedUrl(null);
    onChange((prev) => ({ ...prev, [field]: value }));
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const digitsOnly = values.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!values.pickup.trim()) {
      nextErrors.pickup = 'Please enter your pickup location.';
    }

    if (!values.destination.trim()) {
      nextErrors.destination = 'Please enter your destination.';
    }

    if (!values.travelDate) {
      nextErrors.travelDate = 'Please select your travel date.';
    }

    const passengerCount = Number(values.passengers);
    if (
      !values.passengers.trim() ||
      Number.isNaN(passengerCount) ||
      passengerCount < 1 ||
      passengerCount > 50
    ) {
      nextErrors.passengers = 'Please enter a valid number of passengers (1–50).';
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedUrl(null);
      return;
    }

    setIsSubmitting(true);

    const lines = [
      'Hello Malkeet Tour & Travel, I would like to request a taxi booking:',
      `• Name: ${values.fullName.trim()}`,
      `• Phone: ${values.phone.trim()}`,
      `• Pickup Location: ${values.pickup.trim()}`,
      `• Destination: ${values.destination.trim()}`,
      `• Travel Date: ${values.travelDate}`,
      `• Vehicle Preference: ${values.vehiclePreference}`,
      `• Passengers: ${values.passengers.trim()}`,
    ];

    if (values.additionalMessage.trim()) {
      lines.push(`• Additional Notes: ${values.additionalMessage.trim()}`);
    }

    const formattedMessage = lines.join('\n');
    const url = buildWhatsAppUrl(formattedMessage);

    setSubmittedUrl(url);
    setSubmittedSummary(
      `${values.fullName.trim()} · ${values.pickup.trim()} to ${values.destination.trim()} (${values.travelDate}, ${values.vehiclePreference})`
    );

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

  const handleReset = () => {
    onReset();
    setErrors({});
    setSubmittedUrl(null);
    setSubmittedSummary(null);
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <section
      id="booking"
      className="bg-[#101820] py-20 text-white lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Guidance Column */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.22em] text-[#D6B77A] uppercase">
                Direct Booking Enquiry
              </p>
              <h2 className="font-display mt-3 max-w-md text-3xl leading-tight font-semibold tracking-tight text-white text-balance sm:text-4xl lg:text-5xl">
                Plan Your Next Journey
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/80 sm:text-base">
                Share your route details below to send an instant booking enquiry directly to Malkeet Tour &amp; Travel on WhatsApp, or call our Delhi desk for immediate assistance.
              </p>
            </div>

            <div className="mt-10 border-t border-white/12 pt-8">
              <p className="text-xs font-medium tracking-[0.16em] text-white/70 uppercase">
                Prefer Immediate Confirmation?
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex min-h-11 items-center gap-2.5 border border-[#D6B77A]/50 bg-[#D6B77A]/10 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-[#D6B77A] uppercase transition-colors hover:bg-[#D6B77A] hover:text-[#101820] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B77A]"
                >
                  <Phone className="h-4 w-4" />
                  <span className="tabular-nums">Call {BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 border border-white/25 px-5 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:border-[#D6B77A] hover:text-[#D6B77A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <MessageCircle className="h-4 w-4 text-[#D6B77A]" />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="min-w-0 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-label="Booking Enquiry Form"
              className="border border-white/12 bg-[#111111] p-5 sm:p-10"
            >
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div className="min-w-0">
                  <label
                    htmlFor="booking-name"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Full Name <span className="text-white/60">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.fullName)}
                    className="h-11 w-full min-w-0 border border-white/20 bg-[#101820] px-4 text-sm text-white placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                  />
                  {errors.fullName ? (
                    <p className="mt-1.5 text-xs text-red-300">{errors.fullName}</p>
                  ) : null}
                </div>

                {/* Phone Number */}
                <div className="min-w-0">
                  <label
                    htmlFor="booking-phone"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Phone Number <span className="text-white/60">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={values.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    placeholder="e.g. 98110XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                    className="h-11 w-full min-w-0 border border-white/20 bg-[#101820] px-4 text-sm text-white tabular-nums placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                  />
                  {errors.phone ? (
                    <p className="mt-1.5 text-xs text-red-300">{errors.phone}</p>
                  ) : null}
                </div>

                {/* Pickup Location */}
                <div className="min-w-0">
                  <label
                    htmlFor="booking-pickup"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Pickup Location <span className="text-white/60">*</span>
                  </label>
                  <input
                    id="booking-pickup"
                    type="text"
                    required
                    value={values.pickup}
                    onChange={(e) => updateField('pickup', e.target.value)}
                    placeholder="Uttam Nagar / Delhi Airport / NCR"
                    aria-invalid={Boolean(errors.pickup)}
                    className="h-11 w-full min-w-0 border border-white/20 bg-[#101820] px-4 text-sm text-white placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                  />
                  {errors.pickup ? (
                    <p className="mt-1.5 text-xs text-red-300">{errors.pickup}</p>
                  ) : null}
                </div>

                {/* Destination */}
                <div className="min-w-0">
                  <label
                    htmlFor="booking-destination"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Destination <span className="text-white/60">*</span>
                  </label>
                  <input
                    id="booking-destination"
                    type="text"
                    required
                    value={values.destination}
                    onChange={(e) => updateField('destination', e.target.value)}
                    placeholder="Shimla / Manali / Jaipur / Local"
                    aria-invalid={Boolean(errors.destination)}
                    className="h-11 w-full min-w-0 border border-white/20 bg-[#101820] px-4 text-sm text-white placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                  />
                  {errors.destination ? (
                    <p className="mt-1.5 text-xs text-red-300">{errors.destination}</p>
                  ) : null}
                </div>

                {/* Travel Date */}
                <div className="min-w-0">
                  <label
                    htmlFor="booking-date"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Travel Date <span className="text-white/60">*</span>
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayStr || undefined}
                    required
                    value={values.travelDate}
                    onChange={(e) => updateField('travelDate', e.target.value)}
                    aria-invalid={Boolean(errors.travelDate)}
                    className="h-11 w-full min-w-0 max-w-full appearance-none border border-white/20 bg-[#101820] px-4 text-sm text-white tabular-nums [color-scheme:dark] focus:border-[#D6B77A] focus:outline-none"
                  />
                  {errors.travelDate ? (
                    <p className="mt-1.5 text-xs text-red-300">{errors.travelDate}</p>
                  ) : null}
                </div>

                {/* Vehicle Preference */}
                <div className="min-w-0">
                  <label
                    htmlFor="booking-vehicle"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Vehicle Preference
                  </label>
                  <select
                    id="booking-vehicle"
                    value={values.vehiclePreference}
                    onChange={(e) =>
                      updateField(
                        'vehiclePreference',
                        e.target.value as VehicleCategoryName
                      )
                    }
                    className="h-11 w-full min-w-0 border border-white/20 bg-[#101820] px-4 text-sm text-white focus:border-[#D6B77A] focus:outline-none"
                  >
                    <option value="Sedan">Sedan</option>
                    <option value="SUV / Innova">SUV / Innova</option>
                    <option value="Tempo Traveller">Tempo Traveller</option>
                  </select>
                </div>

                {/* Number of Passengers */}
                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="booking-passengers"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Number of Passengers <span className="text-white/60">*</span>
                  </label>
                  <input
                    id="booking-passengers"
                    type="number"
                    min={1}
                    max={50}
                    required
                    value={values.passengers}
                    onChange={(e) => updateField('passengers', e.target.value)}
                    placeholder="e.g. 4"
                    aria-invalid={Boolean(errors.passengers)}
                    className="h-11 w-full min-w-0 border border-white/20 bg-[#101820] px-4 text-sm text-white tabular-nums placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                  />
                  {errors.passengers ? (
                    <p className="mt-1.5 text-xs text-red-300">{errors.passengers}</p>
                  ) : null}
                </div>

                {/* Additional Message */}
                <div className="min-w-0 sm:col-span-2">
                  <label
                    htmlFor="booking-message"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[#D6B77A] uppercase"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="booking-message"
                    rows={3}
                    value={values.additionalMessage}
                    onChange={(e) =>
                      updateField('additionalMessage', e.target.value)
                    }
                    placeholder="Pickup time, return date, multi-day stops, or flight details (optional)"
                    className="w-full min-w-0 border border-white/20 bg-[#101820] p-4 text-sm text-white placeholder:text-white/45 focus:border-[#D6B77A] focus:outline-none"
                  />
                </div>
              </div>

              <AnimatePresence mode="wait">
                {hasErrors ? (
                  <motion.div
                    key="form-error"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="alert"
                    className="mt-6 flex items-center gap-2.5 border border-red-400/40 bg-red-950/40 px-4 py-3 text-xs text-red-200"
                  >
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-300" />
                    <span>
                      Please complete all highlighted required fields before sending your enquiry.
                    </span>
                  </motion.div>
                ) : null}

                {submittedUrl ? (
                  <motion.div
                    key="form-success"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    role="status"
                    className="mt-6 border border-[#D6B77A]/50 bg-[#101820] p-4 text-xs text-white"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B77A]" />
                      <div className="flex-1">
                        <p className="font-semibold text-[#D6B77A]">
                          Booking Enquiry Ready on WhatsApp
                        </p>
                        {submittedSummary ? (
                          <p className="mt-1 text-white/85">{submittedSummary}</p>
                        ) : null}
                        <div className="mt-3 flex flex-wrap items-center gap-4">
                          <a
                            href={submittedUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-semibold text-[#D6B77A] underline-offset-4 hover:underline"
                          >
                            <span>Open WhatsApp Enquiry</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={handleReset}
                            className="cursor-pointer text-white/75 underline-offset-4 hover:text-white hover:underline"
                          >
                            Reset Form
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-[#D6B77A] px-7 py-3 text-xs font-semibold tracking-[0.16em] text-[#101820] uppercase transition-colors hover:bg-[#e2c68e] disabled:cursor-not-allowed disabled:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
                >
                  <span>
                    {isSubmitting ? 'Opening WhatsApp...' : 'Send Booking Enquiry'}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <p className="text-xs text-white/70">
                  Opens WhatsApp with your prefilled booking request.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
