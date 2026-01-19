import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Listing } from '@/lib/types';
import { Users, MapPin, Camera } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  const image = PlaceHolderImages.find((img) => img.id === listing.imageIds[0]);

  return (
    <Card className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <Link href={`/listings/${listing.id}`} className="block">
        <div className="relative h-56 w-full">
          {image && (
            <Image
              src={image.imageUrl}
              alt={listing.title}
              fill
              className="object-cover"
              data-ai-hint={image.imageHint}
            />
          )}
           <div className="absolute top-2 right-2 bg-background/80 text-foreground px-3 py-1 rounded-full text-sm font-semibold">${listing.pricePerNight}/day</div>
        </div>
      </Link>
      <CardHeader>
        <CardTitle className="font-headline text-xl h-14">
            <Link href={`/listings/${listing.id}`}>{listing.title}</Link>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center text-muted-foreground text-sm">
            <MapPin className="h-4 w-4 mr-2" />
            <span>{listing.location}</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
          {listing.description}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t pt-4">
        <div className="flex items-center gap-1">
          <Users className="h-4 w-4" />
          <span>{listing.maxGuests} Capacity</span>
        </div>
        <div className="flex items-center gap-1">
          <Camera className="h-4 w-4" />
          <span>{listing.type}</span>
        </div>
      </CardFooter>
    </Card>
  );
}
