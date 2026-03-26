import { Booking, BookingStatus, Venue, AvailabilityBlock, FAQItem } from './types';
import { VENUE_ID } from './constants';

const STORAGE_KEY_BOOKINGS = 'eif_bookings';
const STORAGE_KEY_BLOCKS = 'eif_blocks';

// Mock initial data
const INITIAL_VENUE: Venue = {
  id: VENUE_ID,
  name: 'HALLEN',
  description: 'Espergærde Idrætsforenings primære sportshal. Velegnet til alt fra badminton og håndbold til store private fester og firmaevents.',
  capacity: 500,
  basePrice: 500, // DKK per hour
  amenities: [
    'Gratis Wi-Fi',
    'Professionelt lydanlæg',
    'Projektor & lærred',
    'Stort industrikøkken',
    'Omklædningsrum med bad',
    'Gratis parkering',
    'Handicapvenlig adgang',
    'Borde & stole til 200 personer',
  ],
  images: [
    'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=1000',
    'https://images.unsplash.com/photo-1545224931-ed562535024c?auto=format&fit=crop&q=80&w=1000',
  ],
};

const INITIAL_FAQ: FAQItem[] = [
  { id: '1', question: 'Hvordan booker jeg?', answer: 'Du vælger dine ønskede datoer i kalenderen og udfylder formularen. Herefter vil en administrator gennemgå din forespørgsel.', order: 1 },
  { id: '2', question: 'Hvad koster det?', answer: 'Prisen afhænger af arrangementets type og varighed. Se vores prisside for detaljer.', order: 2 },
  { id: '3', question: 'Er der køkken?', answer: 'Ja, der er adgang til et fuldt udstyret industrikøkken.', order: 3 },
];

export const storageService = {
  getBookings(): Booking[] {
    const data = localStorage.getItem(STORAGE_KEY_BOOKINGS);
    return data ? JSON.parse(data) : [];
  },

  saveBooking(booking: Omit<Booking, 'id' | 'createdAt'>): Booking {
    const bookings = this.getBookings();
    const newBooking: Booking = {
      ...booking,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
    };
    bookings.push(newBooking);
    localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
    return newBooking;
  },

  updateBookingStatus(id: string, status: BookingStatus): void {
    const bookings = this.getBookings();
    const index = bookings.findIndex(b => b.id === id);
    if (index !== -1) {
      bookings[index].status = status;
      localStorage.setItem(STORAGE_KEY_BOOKINGS, JSON.stringify(bookings));
    }
  },

  getBlocks(): AvailabilityBlock[] {
    const data = localStorage.getItem(STORAGE_KEY_BLOCKS);
    return data ? JSON.parse(data) : [];
  },

  saveBlock(block: Omit<AvailabilityBlock, 'id'>): AvailabilityBlock {
    const blocks = this.getBlocks();
    const newBlock: AvailabilityBlock = {
      ...block,
      id: Math.random().toString(36).substr(2, 9),
    };
    blocks.push(newBlock);
    localStorage.setItem(STORAGE_KEY_BLOCKS, JSON.stringify(blocks));
    return newBlock;
  },

  getVenue(): Venue {
    return INITIAL_VENUE;
  },

  getFAQ(): FAQItem[] {
    return INITIAL_FAQ;
  }
};
