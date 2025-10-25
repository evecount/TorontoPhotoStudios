import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Check } from 'lucide-react';

export default function HostingPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hosting-hero');

  const benefits = [
    { title: 'Earn Extra Income', description: 'Turn your property or RV into a source of passive income.' },
    { title: 'Share Your Passion', description: 'Introduce travelers to the wilderness you love.' },
    { title: 'Flexible Schedule', description: 'You control your availability and when you host.' },
    { title: 'Simple Tools', description: 'Our platform makes it easy to manage your listings and bookings.' },
  ];

  return (
    <div>
      <section className="relative h-[60vh] w-full bg-primary">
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
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Become a Wilderness Host</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Join our community of hosts and guides. Share your space, your skills, and earn money on your terms.
          </p>
          <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
              <Link href="/login">Get Started</Link>
          </Button>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">Why Host with Us?</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            We provide the platform for you to connect with travelers looking for unique Canadian wilderness experiences.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {benefits.map((benefit, index) => (
              <div key={index} className="p-6">
                <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-primary/10 text-primary mb-4">
                    <Check className="h-6 w-6"/>
                </div>
                <h3 className="font-headline text-xl font-semibold">{benefit.title}</h3>
                <p className="mt-2 text-muted-foreground">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
       <section className="py-16 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Ready to Join?</h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            It's free to list your space or service. Get started in minutes and begin your hosting journey today.
          </p>
           <Button asChild size="lg" className="mt-8">
              <Link href="/login">Create Your Listing</Link>
           </Button>
        </div>
      </section>
    </div>
  );
}
