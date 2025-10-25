import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { featuredListings } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ListingCard from '@/components/listings/listing-card';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-1');

  return (
    <div className="flex flex-col">
      <section className="relative h-[60vh] md:h-[80vh] w-full">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold">
            Escape to the Wilderness
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Discover breathtaking landscapes and serene retreats. Your Canadian adventure starts here.
          </p>
          <div className="mt-8 flex gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/stays">Explore Stays</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/rvs">Discover RVs</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Featured Stays</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            Hand-picked selection of our finest rooms and RVs for an unforgettable experience in nature.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="link" className="text-lg text-accent">
              <Link href="/stays">
                View All Stays <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Your Adventure Awaits</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            From curated travel packages to essential packing lists, we've got everything you need for a seamless journey into the wild.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="flex flex-col items-center p-6 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-primary"><path d="M15.5 22l-3-3-3 3"/><path d="M12.5 19H12v-2.5l-2.5-2.5V10H12v4.5l2.5 2.5V19Z"/><path d="M20 22V8.5L12.5 1 5 8.5V22h15Z"/><path d="M12.5 1L5 8.5V10h15v-1.5L12.5 1Z"/><path d="M5.5 10v12"/><path d="M19.5 10v12"/></svg>
                <h3 className="font-headline mt-4 text-2xl font-semibold">Travel Packages</h3>
                <p className="mt-2 text-muted-foreground">Explore our all-inclusive packages, including airport transfers and guided tours.</p>
                <Button asChild variant="outline" className="mt-4">
                    <Link href="/packages">See Packages</Link>
                </Button>
            </div>
            <div className="flex flex-col items-center p-6 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-12 w-12 text-primary"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
                <h3 className="font-headline mt-4 text-2xl font-semibold">AI Packing Assistant</h3>
                <p className="mt-2 text-muted-foreground">Get a personalized packing list for your trip with our smart generator.</p>
                <Button asChild variant="outline" className="mt-4">
                    <Link href="/packing-list">Get Started</Link>
                </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
