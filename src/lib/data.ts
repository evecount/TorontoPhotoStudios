import type { Listing, Package, FAQItem } from './types';

export const listings: Listing[] = [
  {
    id: '1',
    title: 'Cozy Forest Cabin Room',
    type: 'Room',
    description: 'A charming room in a rustic log cabin, nestled deep in the woods. Perfect for solo adventurers or couples seeking tranquility. Enjoy the warmth of the wood stove and the stunning forest views from your window.',
    pricePerNight: 120,
    location: 'Banff, AB',
    amenities: ['Queen Bed', 'Wi-Fi', 'Wood Stove', 'Shared Kitchen', 'Forest View'],
    maxGuests: 2,
    imageIds: ['room-1-1', 'room-1-2'],
    checkInInstructions: 'Check-in is after 3 PM. The key will be in the lockbox by the front door. The code is 1234. Please remove your shoes upon entry.'
  },
  {
    id: '2',
    title: 'Lakeside View Suite',
    type: 'Room',
    description: 'A spacious and modern suite with panoramic windows overlooking Lake Louise. Wake up to the serene beauty of the turquoise water and surrounding mountains. Features a private balcony and a luxurious king-sized bed.',
    pricePerNight: 250,
    location: 'Lake Louise, AB',
    amenities: ['King Bed', 'Private Balcony', 'Lake View', 'Ensuite Bathroom', 'Mini-fridge'],
    maxGuests: 2,
    imageIds: ['room-2-1', 'room-2-2'],
    checkInInstructions: 'Proceed to the main lodge front desk for check-in between 4 PM and 9 PM. A valid ID is required. Our host, John, will welcome you.'
  },
  {
    id: '3',
    title: 'Modern Adventure RV',
    type: 'RV',
    description: 'Explore the Rockies in style with our 2023 Geo Pro RV. It\'s lightweight, easy to tow, and packed with all the modern conveniences you need for a comfortable trip. Ideal for couples or small families.',
    pricePerNight: 180,
    location: 'Calgary, AB',
    amenities: ['Sleeps 3', 'Full Kitchen', 'Bathroom with Shower', 'Solar Panels', 'Bike Rack'],
    maxGuests: 3,
    imageIds: ['rv-1-1', 'rv-1-2'],
    checkInInstructions: 'Pickup is at our Calgary location. Please bring your driver\'s license and proof of insurance. A full walkthrough will be provided. Pickup time is 2 PM.'
  },
  {
    id: '4',
    title: 'The Family Explorer RV',
    type: 'RV',
    description: 'A spacious and reliable RV perfect for family vacations. With bunk beds for the kids and a comfortable master bed for parents, everyone will have their own space. The large awning provides a great outdoor living area.',
    pricePerNight: 220,
    location: 'Calgary, AB',
    amenities: ['Sleeps 6', 'Bunk Beds', 'Outdoor Awning', 'Full Kitchen', 'Generator'],
    maxGuests: 6,
    imageIds: ['rv-2-1', 'rv-2-2'],
    checkInInstructions: 'Pickup is at our Calgary location. Please schedule your pickup time at least 24 hours in advance. A 1-hour orientation is required for all first-time renters.'
  }
];

export const featuredListings = listings.slice(0, 4);

export const roomListings = listings.filter(l => l.type === 'Room');
export const rvListings = listings.filter(l => l.type === 'RV');

export const packages: Package[] = [
  {
    id: 'pkg1',
    title: 'Couples Getaway',
    description: 'A romantic 5-day package for two. Includes a stay in our Lakeside View Suite, a guided canoe trip, and a gourmet dinner.',
    price: 1800,
    features: ['5 Nights in Lakeside Suite', 'Guided Canoe Trip', 'Airport Pickup & Dropoff', 'One Supply Trip', 'Romantic Dinner for Two'],
    imageId: 'package-1'
  },
  {
    id: 'pkg2',
    title: 'Family RV Adventure',
    description: 'A 7-day family-friendly RV trip. We provide the RV, a planned route through the Kananaskis, and pre-booked campsites.',
    price: 2500,
    features: ['7-Day Family Explorer RV Rental', 'Pre-booked Campsites', 'Calgary-based Itinerary', 'Airport Pickup & Dropoff', 'Supply Trip Included'],
    imageId: 'package-2'
  },
  {
    id: 'pkg3',
    title: 'Solo Wilderness Explorer',
    description: 'A 3-day solo trip to disconnect and recharge. Includes a cozy cabin room and a map of the best local hiking trails.',
    price: 650,
    features: ['3 Nights in Forest Cabin', 'Solo Hiker Trail Maps', 'Airport Pickup & Dropoff', 'Peace and Quiet'],
    imageId: 'package-3'
  }
];

export const localRecommendations = [
    {
        title: 'Icefields Parkway',
        description: 'A scenic 232km drive through the heart of the Canadian Rockies, connecting Lake Louise and Jasper. A must-do for any RV trip.'
    },
    {
        title: 'Tunnel Mountain Campground',
        description: 'A great RV park located just minutes from the town of Banff, offering stunning views and full hookups.'
    },
    {
        title: 'Johnston Canyon',
        description: 'An easy-to-moderate hike through a stunning canyon with waterfalls. Accessible year-round.'
    },
    {
        title: 'Calgary Stampede',
        description: 'If you\'re visiting in July, don\'t miss "The Greatest Outdoor Show on Earth". A world-famous rodeo and festival.'
    }
];


export const faqs: FAQItem[] = [
  {
    question: 'What is your cancellation policy?',
    answer: 'We offer a full refund for cancellations made within 48 hours of booking, if the check-in date is at least 14 days away. 50% refund for cancellations made at least 7 days before check-in. No refunds for cancellations made within 7 days of check-in.'
  },
  {
    question: 'Are pets allowed?',
    answer: 'Pets are allowed in some of our designated RVs for an additional fee. Unfortunately, our rooms are not pet-friendly at this time to accommodate guests with allergies. Please check the listing details for pet information.'
  },
  {
    question: 'What do I need to rent an RV?',
    answer: 'You need to be at least 25 years old, have a valid driver\'s license, and provide proof of insurance that covers rental vehicles. For larger RVs, some experience in driving large vehicles is recommended.'
  },
  {
    question: 'Is there Wi-Fi?',
    answer: 'Our room accommodations include complimentary Wi-Fi. Our RVs are not equipped with Wi-Fi, as they are intended for exploring remote areas. Many campsites offer Wi-Fi for a fee.'
  },
  {
    question: 'What are the check-in and check-out times?',
    answer: 'For rooms, check-in is typically after 3 PM and check-out is before 11 AM. For RVs, pickup is usually at 2 PM and drop-off is at 11 AM. Please refer to your booking confirmation for specific times.'
  },
  {
    question: 'What is included in the airport pickup service?',
    answer: 'Our airport pickup service, included in our packages, transports you from Calgary International Airport (YYC) to your accommodation or RV pickup point. It also includes a stop at a local supermarket for you to stock up on supplies for your trip.'
  }
];
