import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { featuredListings } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ListingCard from '@/components/listings/listing-card';
import { ArrowRight, Camera, Clapperboard, ShoppingBag } from 'lucide-react';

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
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold">
            Create. Collaborate. Captivate.
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            The AI-powered platform for creators and clients to produce stunning content, seamlessly.
          </p>
          <div className="mt-8 flex gap-4">
            <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/gigs">Find Gigs</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/studios">Explore Studios</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Featured Studios</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            Hand-picked selection of our finest studios for your next creative project.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredListings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="link" className="text-lg text-accent">
              <Link href="/studios">
                View All Studios <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">An Ecosystem for Creation</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            We connect clients with talented creators and provide the tools to bring content plans to life, from scheduling to production.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 rounded-lg">
                <ShoppingBag className="h-12 w-12 text-primary"/>
                <h3 className="font-headline mt-4 text-2xl font-semibold">For Clients</h3>
                <p className="mt-2 text-muted-foreground">Use AI to build content plans and discover the perfect creators for your vision.</p>
                <Button asChild variant="outline" className="mt-4">
                    <Link href="/login">Post a Gig</Link>
                </Button>
            </div>
             <div className="flex flex-col items-center p-6 rounded-lg">
                <Camera className="h-12 w-12 text-primary"/>
                <h3 className="font-headline mt-4 text-2xl font-semibold">For Creators</h3>
                <p className="mt-2 text-muted-foreground">Find exciting gigs, manage your schedule, and collaborate with amazing clients.</p>
                <Button asChild variant="outline" className="mt-4">
                    <Link href="/login">Find Gigs</Link>
                </Button>
            </div>
            <div className="flex flex-col items-center p-6 rounded-lg">
                <Clapperboard className="h-12 w-12 text-primary"/>
                <h3 className="font-headline mt-4 text-2xl font-semibold">Production Services</h3>
                <p className="mt-2 text-muted-foreground">Let us handle the logistics. We provide full-service production for a flawless shoot.</p>
                <Button asChild variant="outline" className="mt-4">
                    <Link href="/services">Learn More</Link>
                </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
