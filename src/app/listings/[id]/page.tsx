import { notFound } from 'next/navigation';
import Image from 'next/image';
import { listings } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Separator } from '@/components/ui/separator';
import { Check } from 'lucide-react';
import BookingWidget from '@/components/listings/booking-widget';

export function generateStaticParams() {
  return listings.map((listing) => ({
    id: listing.id,
  }));
}

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const listing = listings.find((l) => l.id === params.id);

  if (!listing) {
    notFound();
  }

  const images = listing.imageIds.map(id => PlaceHolderImages.find(img => img.id === id)).filter(Boolean);

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h1 className="font-headline text-4xl font-bold">{listing.title}</h1>
          <p className="text-lg text-muted-foreground mt-1">{listing.location}</p>

          <Carousel className="w-full mt-6 shadow-lg rounded-lg overflow-hidden">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="relative h-96 w-full">
                    <Image
                      src={image!.imageUrl}
                      alt={`${listing.title} - image ${index + 1}`}
                      fill
                      className="object-cover"
                      data-ai-hint={image!.imageHint}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="ml-16" />
            <CarouselNext className="mr-16" />
          </Carousel>

          <Separator className="my-8" />

          <h2 className="font-headline text-2xl font-semibold">About this {listing.type}</h2>
          <p className="mt-4 text-foreground/80">{listing.description}</p>
          
          <Separator className="my-8" />
          
          <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">What this place offers</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="grid grid-cols-2 gap-4">
                    {listing.amenities.map((amenity) => (
                        <li key={amenity} className="flex items-center">
                            <Check className="h-5 w-5 mr-2 text-primary" />
                            <span>{amenity}</span>
                        </li>
                    ))}
                </ul>
            </CardContent>
          </Card>

          <Separator className="my-8" />

          <Card>
            <CardHeader>
                <CardTitle className="font-headline text-2xl">Check-in Instructions</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-foreground/80">{listing.checkInInstructions}</p>
            </CardContent>
          </Card>
        </div>
        
        <div className="lg:col-span-1">
          <div className="sticky top-24">
            <BookingWidget listing={listing} />
          </div>
        </div>
      </div>
    </div>
  );
}
