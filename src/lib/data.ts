import type { Listing, Package, FAQItem } from './types';

export const listings: Listing[] = [
  {
    id: 'mint-room-studios',
    title: 'Mint Room Studios',
    type: 'Studio',
    description: 'A popular choice in the Junction area, Mint Room Studios offers multiple themed rooms with ample natural light and curated furniture, ideal for wedding, fashion, or family photography.',
    pricePerDay: 650,
    location: 'The Junction, Toronto',
    amenities: ['Multiple Themed Rooms', 'Natural Light', 'Curated Furniture', 'Passenger Elevator', 'Wi-Fi', 'Makeup Station'],
    capacity: 12,
    imageIds: ['mint-room-1', 'mint-room-2'],
    website: '#',
    contactEmail: 'contact@mintroom.com',
  },
  {
    id: 'that-toronto-studio',
    title: 'THAT Toronto Studio',
    type: 'Studio',
    description: 'Located in the East End, this studio offers natural light and optional pro lighting gear rental 24/7. It is known for its versatility and accessibility.',
    pricePerDay: 480,
    location: 'Leslieville, Toronto',
    amenities: ['Natural Light', '24/7 Access', 'Pro Lighting Rental', 'Parking', 'Sound System', 'Clothing Rack'],
    capacity: 10,
    imageIds: ['that-studio-1', 'that-studio-2'],
    website: '#',
    contactEmail: 'contact@thatstudio.com',
  },
  {
    id: 'wade-studio',
    title: 'Wade Studio',
    type: 'Studio',
    description: 'This industrial-chic space offers a large cyclorama wall, professional Profoto lighting equipment, and various backdrops, making it perfect for fashion or editorial shoots.',
    pricePerDay: 800,
    location: 'Queen West, Toronto',
    amenities: ['Cyclorama Wall', 'Profoto Lighting', 'Backdrops', 'Industrial Style', 'Grip Equipment', 'High Ceilings'],
    capacity: 15,
    imageIds: ['wade-studio-1', 'wade-studio-2'],
    website: '#',
    contactEmail: 'contact@wadestudio.com',
  },
  {
    id: 'icon-studio-space',
    title: 'ICON STUDIO SPACE',
    type: 'Studio',
    description: 'This studio offers five distinct rooms designed for various needs, from family photos to commercial campaigns, and also hosts workshops and events.',
    pricePerDay: 720,
    location: 'Bloordale Village, Toronto',
    amenities: ['Five Unique Rooms', 'Workshop Space', 'Natural Light', 'Makeup Stations', 'Client Lounge', 'Parking'],
    capacity: 20,
    imageIds: ['icon-studio-1', 'icon-studio-2'],
    website: '#',
    contactEmail: 'contact@iconspace.com',
  },
  {
    id: 'nosso-studio',
    title: 'Nosso Studio',
    type: 'Studio',
    description: 'A light-filled downtown loft known for its sophisticated and minimalist aesthetic, perfect for clean, modern portrait and branding sessions.',
    pricePerDay: 550,
    location: 'Downtown, Toronto',
    amenities: ['Minimalist Loft', 'Natural Light', 'Polished Concrete Floors', 'Curated Furniture', 'Freight Elevator', 'Wi-Fi'],
    capacity: 8,
    imageIds: ['nosso-studio-1', 'nosso-studio-2'],
    website: '#',
    contactEmail: 'contact@nossostudio.com',
  },
  {
    id: 'sorry-studio',
    title: 'Sorry Studio',
    type: 'Studio',
    description: 'A highly sought-after space in Liberty Village known for large productions, featuring a seamless cyclorama and 15 ft ceilings.',
    pricePerDay: 1100,
    location: 'Liberty Village, Toronto',
    amenities: ['Seamless Cyclorama', '15 ft Ceilings', 'Ground Floor Access', 'Full Kitchen', 'Parking', 'Power Distribution'],
    capacity: 25,
    imageIds: ['sorry-studio-1', 'sorry-studio-2'],
    website: '#',
    contactEmail: 'contact@sorrystudio.com',
  },
  {
    id: 'district-28-studios',
    title: 'District 28 Studios',
    type: 'Studio',
    description: 'Features three open spaces including options with a cyclorama and loft-style windows, suitable for photography, video, and events.',
    pricePerDay: 950,
    location: 'Studio District, Toronto',
    amenities: ['Three Large Spaces', 'Cyclorama Option', 'Loft-style Windows', 'Event-ready', 'Loading Dock', 'Client Lounge'],
    capacity: 30,
    imageIds: ['district-28-1', 'district-28-2'],
    website: '#',
    contactEmail: 'contact@district28.com',
  },
  {
    id: 'studio-bon-soleil',
    title: 'Studio Bon Soleil',
    type: 'Studio',
    description: 'A pioneering boutique rental studio in heritage buildings, offering hard lofts with high ceilings and ground-level entry.',
    pricePerDay: 600,
    location: 'The Stockyards, Toronto',
    amenities: ['Heritage Building', 'Hard Loft', 'High Ceilings', 'Ground-Level Entry', 'Exposed Brick', 'Natural Light'],
    capacity: 10,
    imageIds: ['bon-soleil-1', 'bon-soleil-2'],
    website: '#',
    contactEmail: 'contact@bonsoleil.com',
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
