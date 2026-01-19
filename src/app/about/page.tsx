
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Camera, Clapperboard, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';


export default function AboutPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');

  return (
    <div>
      <section className="relative h-[50vh] w-full bg-primary">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover opacity-20"
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Our Manifesto</h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl text-primary-foreground/90">
            Connecting Toronto's creative ecosystem. No barriers, no fees, just pure collaboration.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg prose-invert mx-auto text-center">
                 <h2 className="font-headline text-3xl md:text-4xl font-bold">A Project for the Community, by the Community</h2>
                <p className="lead">
                    Toronto Photo Studios was born from a simple idea: what if we could break down the barriers between creators, brands, and the spaces they need to bring their visions to life? What if we could build a tool for the community that was open, transparent, and powerful?
                </p>
                <p>
                    We're not a middleman. We're a catalyst. Our platform is a directory, a discovery engine, and a planning tool all in one. We list studios with their direct contact information and websites because we believe in empowering direct relationships. No sign-up walls to see information, no booking fees.
                </p>
                <p>
                    Our mission is to provide the infrastructure for creation. For brands to find the perfect space and talent. For creators to find their next gig. For studios to get discovered. And with AI-powered tools on the horizon, we'll soon help everyone understand what's trending in the Toronto creative scene, making it easier than ever to create relevant, impactful content.
                </p>
                 <Button asChild size="lg" className="mt-6">
                    <Link href="/studios">Explore the Studios</Link>
                </Button>
            </div>
        </div>
      </section>

       <section className="py-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">An Ecosystem for Creation</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            We connect brands with talented creators and provide the tools to bring content plans to life, from scheduling to production.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 rounded-lg">
                <ShoppingBag className="h-12 w-12 text-primary"/>
                <h3 className="font-headline mt-4 text-2xl font-semibold">For Brands</h3>
                <p className="mt-2 text-muted-foreground">Use AI to build content plans and discover the perfect creators for your vision.</p>
            </div>
             <div className="flex flex-col items-center p-6 rounded-lg">
                <Camera className="h-12 w-12 text-primary"/>
                <h3 className="font-headline mt-4 text-2xl font-semibold">For Creators</h3>
                <p className="mt-2 text-muted-foreground">Find exciting gigs, manage your schedule, and collaborate with amazing brands.</p>
            </div>
            <div className="flex flex-col items-center p-6 rounded-lg">
                <Clapperboard className="h-12 w-12 text-primary"/>
                <h3 className="font-headline mt-4 text-2xl font-semibold">For Studios</h3>
                <p className="mt-2 text-muted-foreground">Get discovered by a city-wide network of creators and brands looking for spaces like yours.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
