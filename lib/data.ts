export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  defaultVehicle: VehicleCategoryName;
}

export type VehicleCategoryName = 'Sedan' | 'SUV / Innova' | 'Tempo Traveller';

export interface FleetCategory {
  id: string;
  category: VehicleCategoryName;
  tagline: string;
  description: string;
  idealFor: string;
  imageKey: 'sedan' | 'innova' | 'tempo';
}

export interface DestinationItem {
  id: string;
  name: string;
  region: string;
  routeLabel: string;
  description: string;
  visualType: 'photo' | 'editorial';
  imageKey?: 'himalayas' | 'amritsar' | 'rajasthan';
  motif?: 'mountain' | 'lake' | 'desert';
}

export const BUSINESS_INFO = {
  name: 'Malkeet Tour & Travel',
  wordmark: 'MALKEET',
  subtitle: 'TOUR & TRAVEL',
  hindiName: 'मलकीत टूर & ट्रैवल',
  tagline: 'Every Journey, A Premium Experience.',
  phoneDisplay: '09312528383',
  phoneHref: 'tel:+919312528383',
  whatsappNumber: '919312528383',
  defaultWhatsappMessage:
    'Hello Malkeet Tour & Travel, I want to enquire about a taxi booking.',
  shortAddress: 'Uttam Nagar West, Delhi 110059',
  fullAddress:
    'Metro Pillar No. 683, Dall Mill Road, Near Uttam Nagar West Metro Station, Delhi 110059',
  plusCode: 'J3C4+RG Delhi',
  instagramUrl: 'https://www.instagram.com/malkeettour_travel81/',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=J3C4%2BRG+Delhi+Metro+Pillar+No.+683+Dall+Mill+Road+Uttam+Nagar+West',
} as const;

export const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'SERVICES', href: '#services' },
  { label: 'DESTINATIONS', href: '#destinations' },
  { label: 'ABOUT US', href: '#about' },
  { label: 'CONTACT', href: '#contact' },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'delhi-local',
    index: '01',
    title: 'Delhi Local Taxi',
    subtitle: 'City & NCR Travel',
    description:
      'Punctual point-to-point pickups, full-day city itineraries, and executive errands across Delhi NCR with courteous drivers.',
    defaultVehicle: 'Sedan',
  },
  {
    id: 'outstation-taxi',
    index: '02',
    title: 'Outstation Taxi',
    subtitle: 'Intercity & Hill Routes',
    description:
      'Comfortable highway and mountain journeys from Delhi to Himachal, Punjab, Uttarakhand, and Rajasthan.',
    defaultVehicle: 'SUV / Innova',
  },
  {
    id: 'innova-booking',
    index: '03',
    title: 'Innova Booking',
    subtitle: 'Signature Family Comfort',
    description:
      'Spacious, well-maintained Innova travel tailored for relaxed long-distance drives, business visits, and family holidays.',
    defaultVehicle: 'SUV / Innova',
  },
  {
    id: 'tempo-traveller',
    index: '04',
    title: 'Tempo Traveller',
    subtitle: 'Group Touring',
    description:
      'Dedicated Tempo Traveller bookings designed so extended families, wedding guests, and tour groups travel together comfortably.',
    defaultVehicle: 'Tempo Traveller',
  },
  {
    id: 'airport-transfers',
    index: '05',
    title: 'Airport Transfers',
    subtitle: 'IGI Terminal Pickups & Drops',
    description:
      'Timely door-to-terminal and arrival pickups across Delhi Airport and railway stations with seamless luggage assistance.',
    defaultVehicle: 'Sedan',
  },
  {
    id: 'family-group',
    index: '06',
    title: 'Family & Group Travel',
    subtitle: 'Custom Multi-Day Tours',
    description:
      'Flexible multi-day itinerary support for pilgrimages, weekend retreats, and holiday circuits planned around your schedule.',
    defaultVehicle: 'Tempo Traveller',
  },
];

// Editable vehicle fleet categories without invented specs or fares
export const FLEET_CATEGORIES: FleetCategory[] = [
  {
    id: 'sedan',
    category: 'Sedan',
    tagline: 'Executive City & Highway Touring',
    description:
      'Clean, comfortable sedans suited for Delhi local rides, airport transfers, and smooth intercity journeys for solo travellers or small families.',
    idealFor: 'Airport Transfers · Delhi NCR · Short Outstation',
    imageKey: 'sedan',
  },
  {
    id: 'suv-innova',
    category: 'SUV / Innova',
    tagline: 'Flagship Outstation & Family Travel',
    description:
      'Spacious suspension and refined cabin comfort built for long North Indian highways, hill station climbs, and effortless family road trips.',
    idealFor: 'Hill Stations · Family Holidays · Corporate Travel',
    imageKey: 'innova',
  },
  {
    id: 'tempo-traveller',
    category: 'Tempo Traveller',
    tagline: 'Coordinated Group Expeditions',
    description:
      'Dependable group transport keeping everyone together across multi-day tours, wedding movements, and pilgrimage circuits.',
    idealFor: 'Group Tours · Pilgrimages · Wedding Guests',
    imageKey: 'tempo',
  },
];

export const DESTINATIONS: DestinationItem[] = [
  {
    id: 'shimla',
    name: 'Shimla',
    region: 'Himachal Pradesh',
    routeLabel: 'Delhi to Shimla',
    description:
      'Crisp cedar air, heritage ridge walks, and scenic mountain highways driven safely by experienced hill drivers.',
    visualType: 'photo',
    imageKey: 'himalayas',
  },
  {
    id: 'manali',
    name: 'Manali',
    region: 'Himachal Pradesh',
    routeLabel: 'Delhi to Manali',
    description:
      'Snow-lined valleys, pine corridors, and high-altitude passes tailored for relaxed multi-day family escapes.',
    visualType: 'editorial',
    motif: 'mountain',
  },
  {
    id: 'amritsar',
    name: 'Amritsar',
    region: 'Punjab',
    routeLabel: 'Delhi to Amritsar',
    description:
      'Smooth Grand Trunk highway travel for serene spiritual visits, heritage quarters, and family weekend journeys.',
    visualType: 'photo',
    imageKey: 'amritsar',
  },
  {
    id: 'udaipur',
    name: 'Udaipur',
    region: 'Rajasthan',
    routeLabel: 'Delhi to Udaipur',
    description:
      'Lakefront palaces, tranquil evening courtyards, and unhurried chauffeured touring across southern Rajasthan.',
    visualType: 'editorial',
    motif: 'lake',
  },
  {
    id: 'jaipur',
    name: 'Jaipur',
    region: 'Rajasthan',
    routeLabel: 'Delhi to Jaipur',
    description:
      'Expressway convenience to the Pink City for royal forts, curated sightseeing, and comfortable same-day or weekend returns.',
    visualType: 'photo',
    imageKey: 'rajasthan',
  },
  {
    id: 'jaisalmer',
    name: 'Jaisalmer',
    region: 'Rajasthan',
    routeLabel: 'Delhi to Jaisalmer',
    description:
      'Long-distance desert circuit comfort across golden sandstone forts and sweeping dunes of western Rajasthan.',
    visualType: 'editorial',
    motif: 'desert',
  },
];

export function buildWhatsAppUrl(customMessage?: string): string {
  const text = encodeURIComponent(
    customMessage && customMessage.trim().length > 0
      ? customMessage
      : BUSINESS_INFO.defaultWhatsappMessage
  );
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${text}`;
}
