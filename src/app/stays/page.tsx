'use client';

import { useState } from 'react';
import { roomListings } from '@/lib/data';
import ListingCard from '@/components/listings/listing-card';
import FilterBar from '@/components/listings/filter-bar';
import type { DateRange } from 'react-day-picker';

export default function StaysPage() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [guests, setGuests] = useState(2);

  const filteredListings = roomListings.filter(listing => {
    // For now, we only filter by guests since we don't have availability data
    return listing.maxGuests >= guests;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-center">Our Stays</h1>
      <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
        Find your perfect retreat. Cozy rooms and private suites nestled in the heart of nature.
      </p>

      <div className="my-8">
        <FilterBar 
          dateRange={dateRange}
          onDateChange={setDateRange}
          guests={guests}
          onGuestsChange={setGuests}
        />
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredListings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))}
      </div>
    </div>
  );
}
