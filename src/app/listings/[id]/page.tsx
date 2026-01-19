
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { listings } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Separator } from '@/components/ui/separator';
import { Check, Mail, Globe, Bot, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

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
          <p className="mt-4 text-foreground/80 whitespace-pre-line">{listing.description}</p>
          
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
        </div>
        
        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-8">
            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="font-headline text-2xl">Contact & Booking</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                 <p className="text-2xl font-bold">
                  ${listing.pricePerDay} <span className="text-base font-normal text-muted-foreground">/ day</span>
                </p>
                <p className="text-muted-foreground">
                  Contact the studio directly to book or inquire. Their website is front and center.
                </p>
                <div className="space-y-3">
                  {listing.website && (
                    <Button asChild variant="outline" className="w-full">
                        <Link href={listing.website} target="_blank" rel="noopener noreferrer">
                          <Globe className="mr-2 h-4 w-4" /> Visit Website
                        </Link>
                    </Button>
                  )}
                  {listing.contactEmail && (
                    <Button asChild className="w-full">
                       <Link href={`mailto:${listing.contactEmail}`}>
                        <Mail className="mr-2 h-4 w-4" /> Email Studio
                      </Link>
                    </Button>
                  )}
                </div>
              </CardContent>
              <CardFooter>
                 <p className="text-xs text-muted-foreground">
                  Mention Toronto Photo Studios when you get in touch!
                 </p>
              </CardFooter>
            </Card>

            <Card>
                <CardHeader className="flex flex-row items-center gap-4 space-y-0">
                    <Bot className="h-8 w-8 text-accent" />
                    <CardTitle className="font-headline text-2xl">Ask the Studio AI</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground mb-4">
                        Have a question? The studio's AI guestbook can help with instant answers about amenities, availability, or policies.
                    </p>
                    <div className="flex w-full items-center space-x-2">
                        <Input type="text" placeholder="e.g., 'Is there free parking?'" />
                        <Button type="submit" size="icon" aria-label="Send question">
                            <Send className="h-4 w-4" />
                        </Button>
                    </div>
                </CardContent>
                 <CardFooter>
                    <p className="text-xs text-muted-foreground">
                        Feature coming soon! This is part of our vision to automate studio communications.
                    </p>
                 </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
