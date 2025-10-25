import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import GeneratorForm from "@/components/packing-list/generator-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function PackingListPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'packing-hero');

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
          <h1 className="font-headline text-4xl md:text-6xl font-bold">AI Packing List Generator</h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl text-primary-foreground/90">
            Pack smarter, not harder. Get a personalized packing list for your Canadian adventure.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="container mx-auto px-4">
            <Card className="max-w-4xl mx-auto shadow-xl">
                <CardHeader>
                    <CardTitle className="font-headline text-2xl text-center">Create Your Custom Packing List</CardTitle>
                </CardHeader>
                <CardContent>
                    <GeneratorForm />
                </CardContent>
            </Card>
        </div>
      </section>
    </div>
  );
}
