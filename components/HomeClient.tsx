'use client';

import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import FleetSection from '@/components/FleetSection';
import DestinationsSection from '@/components/DestinationsSection';
import AboutSection from '@/components/AboutSection';
import BookingSection, {
  type BookingFormValues,
} from '@/components/BookingSection';
import ContactSection from '@/components/ContactSection';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';
import { type ServiceItem, type VehicleCategoryName } from '@/lib/data';

const INITIAL_BOOKING_VALUES: BookingFormValues = {
  fullName: '',
  phone: '',
  pickup: '',
  destination: '',
  travelDate: '',
  vehiclePreference: 'SUV / Innova',
  passengers: '',
  additionalMessage: '',
};

export default function HomeClient() {
  const [bookingValues, setBookingValues] = useState<BookingFormValues>(
    INITIAL_BOOKING_VALUES
  );

  const scrollToBooking = useCallback(() => {
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleHeroPrefill = useCallback(
    (data: {
      pickup?: string;
      destination?: string;
      travelDate?: string;
      vehicle?: VehicleCategoryName;
    }) => {
      setBookingValues((prev) => ({
        ...prev,
        pickup: data.pickup ?? prev.pickup,
        destination: data.destination ?? prev.destination,
        travelDate: data.travelDate ?? prev.travelDate,
        vehiclePreference: data.vehicle ?? prev.vehiclePreference,
      }));
    },
    []
  );

  const handleSelectService = useCallback(
    (service: ServiceItem, defaultVehicle: VehicleCategoryName) => {
      setBookingValues((prev) => ({
        ...prev,
        vehiclePreference: defaultVehicle,
        additionalMessage: `Enquiry for: ${service.title}`,
      }));
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectVehicle = useCallback(
    (vehicle: VehicleCategoryName) => {
      setBookingValues((prev) => ({
        ...prev,
        vehiclePreference: vehicle,
      }));
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleSelectDestination = useCallback(
    (destinationName: string) => {
      setBookingValues((prev) => ({
        ...prev,
        pickup: prev.pickup || 'Delhi',
        destination: destinationName,
      }));
      scrollToBooking();
    },
    [scrollToBooking]
  );

  const handleResetBooking = useCallback(() => {
    setBookingValues(INITIAL_BOOKING_VALUES);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#F5F5F2] text-[#101820]">
        <Navbar onBookClick={scrollToBooking} />

        <main id="main-content">
          <HeroSection onPrefillBooking={handleHeroPrefill} />
          <ServicesSection onSelectService={handleSelectService} />
          <FleetSection onSelectVehicle={handleSelectVehicle} />
          <DestinationsSection onSelectDestination={handleSelectDestination} />
          <AboutSection onBookClick={scrollToBooking} />
          <BookingSection
            values={bookingValues}
            onChange={setBookingValues}
            onReset={handleResetBooking}
          />
          <ContactSection />
        </main>

        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}
