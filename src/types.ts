export type BookingStatus = 'pending' | 'approved' | 'confirmed' | 'rejected' | 'cancelled' | 'completed';

export interface Venue {
  id: string;
  name: string;
  description: string;
  capacity: number;
  basePrice: number;
  amenities: string[];
  images: string[];
}

export interface Booking {
  id: string;
  venueId: string;
  userId?: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  organization?: string;
  eventType: string;
  attendees: number;
  startDate: string; // ISO string
  endDate: string; // ISO string
  setupTimeMinutes: number;
  cleanupTimeMinutes: number;
  status: BookingStatus;
  notes?: string;
  totalPrice: number;
  createdAt: string; // ISO string
}

export interface AvailabilityBlock {
  id: string;
  venueId: string;
  startDate: string;
  endDate: string;
  reason: string;
  type: 'maintenance' | 'holiday' | 'reserved';
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  order: number;
}
