'use client';

import { useState } from 'react';
import { listings } from '@/lib/data';
import ListingCard from '@/components/listings/listing-card';
import FilterBar from '@/components/listings/filter-bar';
import type { DateRange } from 'react-day-picker';

export default function StudiosPage() {
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [capacity, setCapacity] = useState(2);

  const filteredListings = listings.filter(listing => {
    // For now, we only filter by capacity since we don't have availability data
    return listing.maxGuests >= capacity;
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="font-headline text-4xl md:text-5xl font-bold text-center">Explore Our Studios</h1>
      <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
        Find the perfect space for your next creative project.
      </p>

      <div className="my-8">
        <FilterBar 
          dateRange={dateRange}
          onDateChange={setDateRange}
          capacity={capacity}
          onCapacityChange={setCapacity}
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

    