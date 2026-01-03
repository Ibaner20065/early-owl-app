import Link from 'next/link';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { UtensilsCrossed, Twitter, Instagram, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background/80 backdrop-blur-sm text-foreground py-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <UtensilsCrossed className="h-8 w-8 text-secondary" />
            <span className="font-headline text-xl font-bold">Early Owl Cafe</span>
          </Link>
          <p className="text-muted-foreground text-sm">Australian-inspired brunch in Salt Lake City. Where night owls meet morning fresh.</p>
          <div className="flex gap-4 mt-2">
            <Button variant="ghost" size="icon" asChild>
              <a href="https://www.instagram.com/early_owl_cafe/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="Facebook"><Facebook /></a>
            </Button>
            <Button variant="ghost" size="icon" asChild>
              <a href="#" aria-label="Twitter"><Twitter /></a>
            </Button>
          </div>
        </div>
        <div>
          <h4 className="font-headline font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="/#menu" className="text-muted-foreground hover:text-secondary">Menu</a></li>
            <li><a href="/#about" className="text-muted-foreground hover:text-secondary">About Us</a></li>
            <li><a href="/#gallery" className="text-muted-foreground hover:text-secondary">Gallery</a></li>
            <li><Link href="/dashboard" className="text-muted-foreground hover:text-secondary">My Orders</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>155 E 900 S, SLC, UT 84111</li>
            <li>(385) 295-4371</li>
            <li>contact@earlyowl.cafe</li>
          </ul>
        </div>
        <div>
          <h4 className="font-headline font-semibold mb-4">Newsletter</h4>
          <p className="text-muted-foreground text-sm mb-2">Get updates on new dishes and special offers.</p>
          <div className="flex gap-2">
            <Input type="email" placeholder="Enter your email" className="bg-background/50" />
            <Button type="submit" className="bg-secondary text-secondary-foreground hover:bg-secondary/90">Subscribe</Button>
          </div>
        </div>
      </div>
      <div className="container mx-auto mt-12 pt-8 border-t border-border/50 text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} Early Owl Cafe. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
