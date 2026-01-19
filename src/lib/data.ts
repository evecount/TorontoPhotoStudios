import type { Listing, Package, FAQItem } from './types';

export const listings: Listing[] = [
  {
    id: '1',
    title: 'The Junction Creative Loft',
    type: 'Studio',
    description: 'A beautiful, open-concept loft studio in the heart of The Junction. Featuring exposed brick, 14-foot ceilings, and massive south-facing windows that provide amazing natural light all day.',
    pricePerDay: 550,
    location: 'The Junction, Toronto',
    amenities: ['Natural Light', 'Exposed Brick', 'Wi-Fi', 'Makeup Station', 'Clothing Rack', 'Kitchenette'],
    capacity: 10,
    imageIds: ['room-1-1', 'room-1-2'],
    website: 'https://example.com',
    contactEmail: 'contact@junctioncreative.com',
  },
  {
    id: '2',
    title: 'East End Cyclorama Studio',
    type: 'Studio',
    description: 'A fully-equipped professional photo studio in Leslieville. Features a large, pre-lit two-wall cyclorama, a full lighting grid, and a wide selection of backdrops and gear available for rent.',
    pricePerDay: 750,
    location: 'Leslieville, Toronto',
    amenities: ['Cyclorama Wall', 'Lighting Grid', 'Grip Equipment', 'Sound System', 'Loading Dock', 'Parking'],
    capacity: 15,
    imageIds: ['room-2-1', 'room-2-2'],
    website: 'https://example.com',
    contactEmail: 'booking@eastendcyc.com',
  },
  {
    id: '3',
    title: 'Queen West Natural Light Studio',
    type: 'Studio',
    description: 'A bright and airy studio on Queen Street West with wall-to-wall windows. Perfect for fashion, portrait, and lifestyle photography. Includes a curated selection of props and furniture.',
    pricePerDay: 450,
    location: 'Queen West, Toronto',
    amenities: ['Natural Light', 'Curated Props', 'Passenger Elevator', 'Hardwood Floors', 'Sonos Speaker'],
    capacity: 8,
    imageIds: ['rv-1-1', 'rv-1-2'],
    website: 'https://example.com',
    contactEmail: 'info@queenweststudio.com',
  },
  {
    id: '4',
    title: 'Liberty Village Production Hub',
    type: 'Studio',
    description: 'A versatile production space in Liberty Village suitable for both photo and video shoots. This ground-floor studio offers easy loading, high ceilings, and a green screen setup.',
    pricePerDay: 680,
    location: 'Liberty Village, Toronto',
    amenities: ['Green Screen', 'High Ceilings', 'Ground Floor Access', 'Video Lighting', 'Client Lounge'],
    capacity: 12,
    imageIds: ['rv-2-1', 'rv-2-2'],
    website: 'https://example.com',
    contactEmail: 'productions@libertyhub.com',
  },
  {
    id: '5',
    title: 'The Minimalist Downtown Spot',
    type: 'Studio',
    description: 'A clean, minimalist studio located in the downtown core. Perfect for product photography and clean, simple portraits. Features polished concrete floors and ample white space.',
    pricePerDay: 400,
    location: 'Downtown Core, Toronto',
    amenities: ['Concrete Floors', 'White Walls', 'Wi-Fi', 'Styling Area', 'Freight Elevator'],
    capacity: 6,
    imageIds: ['studio-5-1', 'studio-5-2'],
    website: 'https://example.com',
    contactEmail: 'hello@minimalistspot.com',
  },
  {
    id: '6',
    title: 'Port Lands Industrial Space',
    type: 'Studio',
    description: 'A massive 3000 sq/ft industrial warehouse in the Port Lands, ideal for large-scale productions, music videos, and car photography. Features large bay doors for vehicle access.',
    pricePerDay: 1200,
    location: 'Port Lands, Toronto',
    amenities: ['Vehicle Access', '3000 sq/ft', 'High Ceilings', 'Power Distribution', 'Parking'],
    capacity: 25,
    imageIds: ['studio-6-1', 'studio-6-2'],
    website: 'https://example.com',
    contactEmail: 'contact@portlandsindustrial.com',
  },
  {
    id: '7',
    title: 'Parkdale Lifestyle & Daylight Studio',
    type: 'Studio',
    description: 'A beautifully decorated lifestyle studio in Parkdale, filled with trendy furniture, plants, and props. Ideal for content creators, lookbooks, and influencer campaigns.',
    pricePerDay: 520,
    location: 'Parkdale, Toronto',
    amenities: ['Lifestyle Props', 'Natural Light', 'Vintage Furniture', 'Kitchen', 'Wi-Fi'],
    capacity: 10,
    imageIds: ['studio-7-1', 'studio-7-2'],
    website: 'https://example.com',
    contactEmail: 'bookings@parkdalelifestyle.com',
  },
  {
    id: '8',
    title: 'The Skyline Rooftop Studio',
    type: 'Studio',
    description: 'A unique rooftop studio offering unobstructed views of the Toronto skyline. Best for golden hour shoots, interviews, and capturing stunning cityscapes. Access is weather-dependent.',
    pricePerDay: 950,
    location: 'King West, Toronto',
    amenities: ['Skyline View', 'Outdoor Space', 'Rooftop Access', 'Client Area', 'Wi-Fi'],
    capacity: 12,
    imageIds: ['studio-8-1', 'studio-8-2'],
    website: 'https://example.com',
    contactEmail: 'events@skylinestudio.com',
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
    question: 'What is Toronto Photo Studios?',
    answer: 'We are an open directory and community hub for photo studios in Toronto. Our mission is to connect creators, brands, and studios to make content creation seamless.'
  },
  {
    question: 'How do I book a studio?',
    answer: 'You can contact the studio directly using the website or email links on their respective pages. We do not handle bookings or charge any fees. We believe in direct communication!'
  },
  {
    question: 'How do I list my studio?',
    answer: 'Click the "Add Your Studio" button in the header to create an account and submit your studio for review. Our team will verify your submission before it goes live.'
  },
  {
    question: 'Is it free to list my studio?',
    answer: 'Yes, it is completely free to list your studio on our platform.'
  },
  {
    question: 'What is the AI Planner?',
    answer: 'The AI Planner is a tool we\'re developing to help brands and creators generate content plans and discover trends within the Toronto creative scene. Stay tuned for updates!'
  }
];
