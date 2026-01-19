import { Camera, Twitter, Instagram, Facebook } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Footer() {
  return (
    <footer className="bg-card border-t">
      <div className="container py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Camera className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold font-headline">Toronto Photo Studios</span>
            </Link>
            <p className="text-muted-foreground">The AI-powered platform connecting Toronto's top creators, brands, and studios.</p>
          </div>

          <div>
            <h4 className="font-headline font-semibold">Explore</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/studios" className="text-muted-foreground hover:text-primary">Studios</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary">About</Link></li>
              <li><Link href="/planner" className="text-muted-foreground hover:text-primary">AI Planner</Link></li>
              <li><Link href="/pitch-deck" className="text-muted-foreground hover:text-primary">Pitch Deck</Link></li>
              <li><Link href="/faq" className="text-muted-foreground hover:text-primary">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-headline font-semibold">Community</h4>
            <ul className="mt-4 space-y-2">
              <li><Link href="/login" className="text-muted-foreground hover:text-primary">Add Your Studio</Link></li>
              <li><Link href="/terms" className="text-muted-foreground hover:text-primary">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="text-muted-foreground hover:text-primary">Privacy Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-headline font-semibold">Newsletter</h4>
            <p className="mt-4 text-muted-foreground">Get updates on new studios and community events.</p>
            <form className="mt-4 flex gap-2">
              <Input type="email" placeholder="Enter your email" className="bg-background" />
              <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90">Subscribe</Button>
            </form>
          </div>
        </div>

        <div className="mt-8 border-t pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} Toronto Photo Studios. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0">
            <a href="#" className="text-muted-foreground hover:text-primary"><Twitter className="h-5 w-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
