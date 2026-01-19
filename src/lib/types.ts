export type ListingType = 'Room' | 'RV' | 'Studio';

export interface Listing {
  id: string;
  title: string;
  type: ListingType;
  description: string;
  pricePerDay: number;
  location: string;
  amenities: string[];
  capacity: number;
  imageIds: string[];
  website?: string;
  contactEmail?: string;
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
