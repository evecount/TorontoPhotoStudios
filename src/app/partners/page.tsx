import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Handshake, Mountain, Sprout } from 'lucide-react';

export default function PartnersPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'partners-hero');
  const communityImage = PlaceHolderImages.find((img) => img.id === 'partners-community');

  const partners = [
    { name: 'Rocky Mountain Conservancy', logo: Mountain, description: 'Protecting the wild heart of the Rockies through conservation and education.' },
    { name: 'Canoe & Paddle Outfitters', logo: Handshake, description: 'Your local source for canoe, kayak, and paddleboard rentals.' },
    { name: 'The Trailhead Cafe', logo: Sprout, description: 'Serving ethically sourced coffee and wholesome food to fuel your adventures.' },
  ];

  return (
    <div>
      <section className="relative h-[40vh] w-full bg-primary">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover opacity-30"
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Our Partners & Sponsors</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Building a stronger community by supporting local businesses and conservation efforts.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Community & Conservation</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            We believe in responsible tourism and giving back to the communities that make these wild places so special.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary mb-4 mx-auto">
                      <partner.logo className="h-8 w-8"/>
                  </div>
                  <CardTitle className="font-headline text-xl font-semibold">{partner.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{partner.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
       <section className="py-16 bg-card">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div>
                    <h2 className="font-headline text-3xl md:text-4xl font-bold">Join Our Partner Network</h2>
                    <p className="mt-4 text-muted-foreground text-lg">
                        Are you a local business, outfitter, or non-profit organization that shares our passion for the Canadian wilderness? We'd love to hear from you.
                    </p>
                    <p className="mt-4 text-muted-foreground">
                        We're always looking for new partners to feature on our platform, collaborate on packages, and help us promote sustainable tourism in the region.
                    </p>
                    <Button asChild size="lg" className="mt-8">
                        <Link href="/contact">Get in Touch</Link>
                    </Button>
                </div>
                <div className="relative h-80 w-full rounded-lg overflow-hidden shadow-lg">
                    {communityImage && (
                         <Image
                            src={communityImage.imageUrl}
                            alt={communityImage.description}
                            fill
                            className="object-cover"
                            data-ai-hint={communityImage.imageHint}
                        />
                    )}
                </div>
            </div>
         </div>
      </section>
    </div>
  );
}
