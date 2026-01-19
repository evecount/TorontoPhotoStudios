export type ListingType = 'Room' | 'RV' | 'Studio';

export interface Listing {
  id: string;
  title: string;
  type: ListingType;
  description: string;
  pricePerNight: number;
  location: string;
  amenities: string[];
  maxGuests: number;
  imageIds: string[];
  checkInInstructions: string;
}

export interface Package {
  id: string;
  title: string;
  description: string;
  price: number;
  features: string[];
  imageId: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
