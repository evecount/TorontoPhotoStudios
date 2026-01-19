
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Check, Film, Users, Bot } from 'lucide-react';

export default function ServicesPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'services-hero');

  const services = [
    { 
      icon: Bot, 
      title: 'AI-Powered Content Planning', 
      description: 'Define your campaign goals and let our AI generate a full content strategy, suggest creators, and schedule shoots.' 
    },
    { 
      icon: Users, 
      title: 'Creator & Talent Matching', 
      description: 'Access a curated network of Toronto\'s best photographers, models, stylists, and makeup artists for your projects.' 
    },
    { 
      icon: Film, 
      title: 'Full-Service Production', 
      description: 'From location scouting and gear rental to catering and logistics, we handle every detail to ensure a flawless production.' 
    },
  ];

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
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Production & AI Services</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Leverage our expertise and AI tools to streamline your content creation from start to finish.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-center">What We Offer</h2>
          <p className="mt-2 text-center text-muted-foreground max-w-xl mx-auto">
            A suite of services designed to support brands and creators at every stage of the production process.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="p-6 text-center">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 text-primary mb-6">
                    <service.icon className="h-8 w-8"/>
                </div>
                <h3 className="font-headline text-xl font-semibold">{service.title}</h3>
                <p className="mt-2 text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
       <section className="py-20 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">Have a Project in Mind?</h2>
          <p className="mt-2 text-muted-foreground max-w-xl mx-auto">
            Let's discuss how our services can bring your creative vision to life.
          </p>
           <Button asChild size="lg" className="mt-8">
              <Link href="/login">Get in Touch</Link>
           </Button>
        </div>
      </section>
    </div>
  );
}
