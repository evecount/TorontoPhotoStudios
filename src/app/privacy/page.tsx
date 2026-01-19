
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function PrivacyPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'partners-hero');

  return (
    <div>
      <section className="relative h-[40vh] w-full bg-primary">
        {heroImage && (
            <Image
                src={heroImage.imageUrl}
                alt="Handshake agreement"
                fill
                className="object-cover opacity-20"
                data-ai-hint="business agreement"
            />
        )}
        <div className="absolute inset-0" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-white p-4">
          <h1 className="font-headline text-4xl md:text-6xl font-bold">Privacy Policy</h1>
          <p className="mt-4 max-w-3xl text-lg md:text-xl text-primary-foreground/90">
            Your trust is our priority. Here's how we protect your data.
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 max-w-4xl">
            <div className="prose prose-lg prose-invert mx-auto">
                 <h2 className="font-headline text-3xl font-bold">Protecting Your Privacy</h2>
                <p>
                    We understand that privacy is paramount in a professional network. This policy outlines how we collect, use, and protect your information. Our goal is to be transparent and give you control over your data.
                </p>
                <h3>1. Information We Collect</h3>
                <p>
                    We collect information you provide when you sign up, such as your name, email, and chosen role (Creator or Client). We also store the content you create on the platform, including your profile details, studio listings, and gig postings.
                </p>
                <h3>2. How We Use Your Information</h3>
                <p>
                   Your information is used to operate the platform. For Creators and Studios, this means making your profile and listings visible to potential clients. For Clients, your profile is private by default and only shared with creators you explicitly grant access to. We will never sell your personal data to third parties.
                </p>
                <h3>3. Client Privacy ("Ghost Mode")</h3>
                <p>
                    We have specifically designed the platform to protect client privacy. Client profiles are not publicly searchable or listable. You control who sees your profile by granting or revoking access to specific creators. This allows you to browse and post gigs without receiving unsolicited messages.
                </p>
                <h3>4. Data Security</h3>
                <p>
                    We use industry-standard security measures, including Firebase Authentication and Firestore Security Rules, to protect your data from unauthorized access. All communication between your browser and our servers is encrypted.
                </p>
                 <h3>5. Your Control</h3>
                <p>
                    You have control over the information you share. You can update your profile and listing information at any time. Clients can manage who has access to their profile through their dashboard (feature forthcoming).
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
