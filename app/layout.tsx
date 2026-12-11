import type { Metadata } from 'next';
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

const appUrl = (process.env.APP_URL || 'https://malkeettourandtravel.com').replace(/\/$/, '');

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: 'Malkeet Tour & Travel | Delhi Taxi & Outstation Services',
  description:
    'Book reliable Delhi taxi service, Innova Crysta, Sedan, and Tempo Traveller rentals with Malkeet Tour & Travel in Uttam Nagar West for local, airport, and outstation journeys.',
  keywords: [
    'Delhi Taxi Service',
    'Uttam Nagar Taxi Service',
    'Delhi Outstation Taxi',
    'Innova Booking Delhi',
    'Tempo Traveller Delhi',
    'Shimla Manali Taxi Service',
    'Malkeet Tour & Travel',
  ],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'Malkeet Tour & Travel | Delhi Taxi & Outstation Services',
    description:
      'Premium taxi services for Delhi, airport transfers, outstation journeys, and group travel to Shimla, Manali, Amritsar, Jaipur, Udaipur, and Jaisalmer.',
    type: 'website',
    locale: 'en_IN',
    siteName: 'Malkeet Tour & Travel',
    url: '/',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Malkeet Tour & Travel | Delhi Taxi & Outstation Services',
    description:
      'Premium Delhi taxi, Innova booking, and Tempo Traveller chauffeur services for local and outstation journeys.',
  },
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Malkeet Tour & Travel',
  alternateName: 'मलकीत टूर & ट्रैवल',
  url: appUrl,
  description:
    'Premium taxi services for Delhi local travel, airport transfers, Innova bookings, Tempo Traveller rentals, and outstation journeys across North India.',
  telephone: '+91-9312528383',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Metro Pillar No. 683, Dall Mill Road, Near Uttam Nagar West Metro Station',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110059',
    addressCountry: 'IN',
  },
  areaServed: [
    'Delhi NCR',
    'Uttam Nagar',
    'Shimla',
    'Manali',
    'Amritsar',
    'Jaipur',
    'Udaipur',
    'Jaisalmer',
  ],
  sameAs: ['https://www.instagram.com/malkeettour_travel81/'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${jakarta.variable}`}>
      <body suppressHydrationWarning className="min-h-screen bg-[#F5F5F2] text-[#101820] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
