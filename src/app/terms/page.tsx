
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function TermsPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'about-hero');

  return (
    <div>
      <section className="relative h-[40vh] w-full bg-primary">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt="Community collaborating"
                fill
                className="object-cover opacity-20"
                data-ai-hint="creative collaboration"
            />
        )}
        <div className="absolute inset-0" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Terms of Service</h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl text-primary-foreground/90">
            Building a respectful and professional creative community.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg prose-invert mx-auto">
                 <h2 className="font-headline text-3xl font-bold">Our Commitment to a Safe Platform</h2>
                <p>
                    This platform was created from firsthand experience of the challenges and frustrations within the creative industry. We are deeply committed to fostering a community built on respect, professionalism, and trust. These terms are designed to protect all members of our community—creators, clients, and studio owners—and ensure that this remains a safe and productive space.
                </p>
                <h3>1. User Conduct</h3>
                <p>
                    All users are expected to communicate and behave in a respectful and professional manner. Harassment, abuse, spam, or any form of disrespectful conduct towards other users will not be tolerated. We are a platform for professionals to connect and create, not a place for conflict.
                </p>
                <h3>2. Profile and Listing Accuracy</h3>
                <p>
                    You agree to provide accurate and truthful information in your profile and any listings you create. Misrepresenting your skills, services, studio amenities, or identity is strictly prohibited. The integrity of our platform depends on the honesty of our users.
                </p>
                <h3>3. Respect for Privacy</h3>
                <p>
                    You must respect the privacy controls built into the platform. Clients have the right to remain private and reveal their identity only when they choose. Any attempt to circumvent these privacy features or harass users who have not initiated contact is a serious violation of our terms.
                </p>
                <h3>4. No Abuse of Property or Services</h3>
                <p>
                    For any projects booked through connections made on this platform, users are expected to treat studio spaces, equipment, and property with the utmost respect. Any reports of theft, damage, or abuse of a studio's resources (such as Wi-Fi or personal belongings) will be investigated and may result in a permanent ban from the platform.
                </p>
                 <h3>5. Enforcement</h3>
                <p>
                    We reserve the right to investigate any reported violations of these terms. Violations may result in a warning, temporary suspension, or permanent removal of your account from Toronto Photo Studios, at our sole discretion. We are building a high-trust network, and we will act to protect it.
                </p>
                 <p className="text-sm text-muted-foreground">
                    Last Updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
            </div>
        </div>
      </section>
    </div>
  );
}
