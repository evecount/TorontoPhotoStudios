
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
            The AI-powered platform where clients and creators connect, plan, and produce incredible content.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg prose-invert mx-auto text-center">
                 <h2 className="font-headline text-3xl md:text-4xl font-bold">I've Been There.</h2>
                <p className="lead">
                    This platform wasn't dreamed up in a boardroom. It was born from the front lines of Toronto's creative scene. As a former photo studio manager, I lived the daily frustrations that many of you know all too well. I know these pains because I've lived them.
                </p>
                <p>
                    I saw talented creators scrambling for their next gig. I saw incredible studios sitting empty, their potential untapped. And I saw clients—agencies, brands, producers—spending countless hours just trying to connect the dots. The burnout was real. The abuse of trust, the privacy violations... it all became too much.
                </p>
                 <p>
                    I had to exit the industry I loved. But I was determined to return—not as a participant in a broken system, but as an architect of a new one. I went back to school, armed myself with technology, and began designing the permanent solution to these problems.
                </p>
                <p>
                    Toronto Photo Studios is my answer. It’s an invitation to join a grand experiment, and it's completely free. At its core, it’s an open directory where clients can find your studio and contact you directly—no sign-ups required just to browse. It’s a low-risk way to get more visibility. Our bigger vision is to build a model that automates the administrative grind entirely, so you can get back to what you love.
                </p>
                 <Button asChild size="lg" className="mt-6">
                    <Link href="/planner">Plan with AI</Link>
                </Button>
            </div>
        </div>
      </section>

       <section className="py-16 bg-card">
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
