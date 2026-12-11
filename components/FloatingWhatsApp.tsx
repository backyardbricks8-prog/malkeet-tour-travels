'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '@/lib/data';

export default function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Malkeet Tour & Travel"
      title="WhatsApp Enquiry"
      className="fixed right-5 bottom-5 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#D6B77A]/60 bg-[#101820] text-[#D6B77A] shadow-lg transition-transform duration-200 hover:scale-105 hover:bg-[#D6B77A] hover:text-[#101820] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D6B77A] sm:h-13 sm:w-13"
    >
      <MessageCircle className="h-5 w-5" strokeWidth={2} />
    </a>
  );
}
