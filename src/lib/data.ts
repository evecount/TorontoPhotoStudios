import type { Listing, Package, FAQItem } from './types';

export const listings: Listing[] = [
  {
    id: '1',
    title: 'The Junction Creative Loft',
    type: 'Studio',
    description: 'A beautiful, open-concept loft studio in the heart of The Junction. Featuring exposed brick, 14-foot ceilings, and massive south-facing windows that provide amazing natural light all day.',
    pricePerNight: 550,
    location: 'The Junction, Toronto',
    amenities: ['Natural Light', 'Exposed Brick', 'Wi-Fi', 'Makeup Station', 'Clothing Rack', 'Kitchenette'],
    maxGuests: 10,
    imageIds: ['room-1-1', 'room-1-2'],
    checkInInstructions: 'Access via the red door on the laneway. Code for the lockbox is 5842. Studio is on the second floor.'
  },
  {
    id: '2',
    title: 'East End Cyclorama Studio',
    type: 'Studio',
    description: 'A fully-equipped professional photo studio in Leslieville. Features a large, pre-lit two-wall cyclorama, a full lighting grid, and a wide selection of backdrops and gear available for rent.',
    pricePerNight: 750,
    location: 'Leslieville, Toronto',
    amenities: ['Cyclorama Wall', 'Lighting Grid', 'Grip Equipment', 'Sound System', 'Loading Dock', 'Parking'],
    maxGuests: 15,
    imageIds: ['room-2-1', 'room-2-2'],
    checkInInstructions: 'Please buzz at the main entrance. The studio manager will let you in and provide you with your access fob.'
  },
  {
    id: '3',
    title: 'Queen West Natural Light Studio',
    type: 'Studio',
    description: 'A bright and airy studio on Queen Street West with wall-to-wall windows. Perfect for fashion, portrait, and lifestyle photography. Includes a curated selection of props and furniture.',
    pricePerNight: 450,
    location: 'Queen West, Toronto',
    amenities: ['Natural Light', 'Curated Props', 'Passenger Elevator', 'Hardwood Floors', 'Sonos Speaker'],
    maxGuests: 8,
    imageIds: ['rv-1-1', 'rv-1-2'],
    checkInInstructions: 'The studio is located on the 3rd floor. The elevator is down the main hall to your left. Use code 1989 for entry.'
  },
  {
    id: '4',
    title: 'Liberty Village Production Hub',
    type: 'Studio',
    description: 'A versatile production space in Liberty Village suitable for both photo and video shoots. This ground-floor studio offers easy loading, high ceilings, and a green screen setup.',
    pricePerNight: 680,
    location: 'Liberty Village, Toronto',
    amenities: ['Green Screen', 'High Ceilings', 'Ground Floor Access', 'Video Lighting', 'Client Lounge'],
    maxGuests: 12,
    imageIds: ['rv-2-1', 'rv-2-2'],
    checkInInstructions: 'Studio access is directly from the street. The door will be unlocked for your booking time. The studio manager will be on-site to greet you.'
  },
  {
    id: '5',
    title: 'The Minimalist Downtown Spot',
    type: 'Studio',
    description: 'A clean, minimalist studio located in the downtown core. Perfect for product photography and clean, simple portraits. Features polished concrete floors and ample white space.',
    pricePerNight: 400,
    location: 'Downtown Core, Toronto',
    amenities: ['Concrete Floors', 'White Walls', 'Wi-Fi', 'Styling Area', 'Freight Elevator'],
    maxGuests: 6,
    imageIds: ['studio-5-1', 'studio-5-2'],
    checkInInstructions: 'Located on the 5th floor, suite 502. The building manager will provide access.'
  },
  {
    id: '6',
    title: 'Port Lands Industrial Space',
    type: 'Studio',
    description: 'A massive 3000 sq/ft industrial warehouse in the Port Lands, ideal for large-scale productions, music videos, and car photography. Features large bay doors for vehicle access.',
    pricePerNight: 1200,
    location: 'Port Lands, Toronto',
    amenities: ['Vehicle Access', '3000 sq/ft', 'High Ceilings', 'Power Distribution', 'Parking'],
    maxGuests: 25,
    imageIds: ['studio-6-1', 'studio-6-2'],
    checkInInstructions: 'Contact studio manager upon arrival for access to the compound. On-site parking is available.'
  },
  {
    id: '7',
    title: 'Parkdale Lifestyle & Daylight Studio',
    type: 'Studio',
    description: 'A beautifully decorated lifestyle studio in Parkdale, filled with trendy furniture, plants, and props. Ideal for content creators, lookbooks, and influencer campaigns.',
    pricePerNight: 520,
    location: 'Parkdale, Toronto',
    amenities: ['Lifestyle Props', 'Natural Light', 'Vintage Furniture', 'Kitchen', 'Wi-Fi'],
    maxGuests: 10,
    imageIds: ['studio-7-1', 'studio-7-2'],
    checkInInstructions: 'The studio is a ground floor unit. A lockbox with the key is located on the front door handle. Code is 7275.'
  },
  {
    id: '8',
    title: 'The Skyline Rooftop Studio',
    type: 'Studio',
    description: 'A unique rooftop studio offering unobstructed views of the Toronto skyline. Best for golden hour shoots, interviews, and capturing stunning cityscapes. Access is weather-dependent.',
    pricePerNight: 950,
    location: 'King West, Toronto',
    amenities: ['Skyline View', 'Outdoor Space', 'Rooftop Access', 'Client Area', 'Wi-Fi'],
    maxGuests: 12,
    imageIds: ['studio-8-1', 'studio-8-2'],
    checkInInstructions: 'Access through the main building lobby. Take the elevator to the penthouse level and follow signs for rooftop access. Host will meet you there.'
  }
];

export const featuredListings = listings.slice(0, 4);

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

    