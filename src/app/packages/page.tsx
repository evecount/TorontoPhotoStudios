import Image from 'next/image';
import { packages, localRecommendations } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, MapPin } from 'lucide-react';

export default function PackagesPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'packages-hero');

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
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Curated Packages & Trips</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            All-in-one adventures designed for an unforgettable experience.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Our Travel Packages</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            We've taken care of the details, so you can focus on the adventure.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {packages.map((pkg) => {
              const image = PlaceHolderImages.find((img) => img.id === pkg.imageId);
              return (
                <Card key={pkg.id} className="flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                  {image && (
                    <div className="relative h-56 w-full">
                      <Image
                        src={image.imageUrl}
                        alt={pkg.title}
                        fill
                        className="object-cover"
                        data-ai-hint={image.imageHint}
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="font-headline text-2xl">{pkg.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{pkg.description}</p>
                    <ul className="mt-4 space-y-2 text-sm">
                      {pkg.features.map((feature, index) => (
                        <li key={index} className="flex items-center">
                          <Check className="h-4 w-4 mr-2 text-primary" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                  <CardFooter className="flex justify-between items-center border-t pt-4">
                    <p className="text-xl font-bold font-headline">${pkg.price}</p>
                    <Button>Book Package</Button>
                  </CardFooter>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
           <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Local Recommendations</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            Insider tips for your drive from Calgary and beyond.
          </p>
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {localRecommendations.map((rec, index) => (
                <div key={index} className="p-4 rounded-lg">
                    <MapPin className="h-8 w-8 text-accent mb-2" />
                    <h3 className="font-headline text-lg font-semibold">{rec.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{rec.description}</p>
                </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
