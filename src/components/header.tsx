'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, User, Menu, X, UtensilsCrossed } from 'lucide-react';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { CartDrawer } from './cart-drawer';
import { AuthModal } from './auth-modal';
import { cn } from '@/lib/utils';
import { Sheet, SheetContent, SheetTrigger } from './ui/sheet';

type HeaderProps = {
  onHoverChange: (isHovered: boolean) => void;
};

const navLinks = [
  { name: 'Home', href: '/#home' },
  { name: 'Menu', href: '/#menu' },
  { name: 'About', href: '/#about' },
  { name: 'Contact', href: '/#contact' },
  { name: 'My Orders', href: '/dashboard' },
  { name: 'AI Dish Tool', href: '/dish-enhancer'},
];

const NavItem = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} className="px-4 py-2 rounded-md transition-all duration-300 glassmorphism hover:scale-105 hover:shadow-lg hover:shadow-black/20">
    {children}
  </a>
);

export default function Header({ onHoverChange }: HeaderProps) {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount } = useCart();
  const { user } = useAuth();

  return (
    <>
      <header
        className="fixed top-4 left-1/2 -translate-x-1/2 z-50"
        onMouseEnter={() => onHoverChange(true)}
        onMouseLeave={() => onHoverChange(false)}
      >
        {/* Desktop Header */}
        <nav className="hidden md:flex items-center gap-2 p-2 rounded-xl glassmorphism text-white font-medium">
          <Link href="/#home" passHref legacyBehavior>
            <a className="p-2 mr-2">
              <UtensilsCrossed className="h-6 w-6 text-secondary" />
            </a>
          </Link>
          {navLinks.map(link => <NavItem key={link.name} href={link.href}>{link.name}</NavItem>)}

          <div className="flex items-center gap-2 pl-4">
            <Button variant="ghost" size="icon" className="relative glassmorphism hover:scale-105" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart />
              {cartCount > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center rounded-full p-0">{cartCount}</Badge>
              )}
            </Button>
            {user ? (
               <Link href="/dashboard" passHref legacyBehavior>
                <Button asChild variant="ghost" size="icon" className="glassmorphism hover:scale-105">
                  <a><User/></a>
                </Button>
               </Link>
            ) : (
                <Button variant="ghost" size="icon" className="glassmorphism hover:scale-105" onClick={() => setIsAuthOpen(true)}>
                  <User />
                </Button>
            )}
          </div>
        </nav>

        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between w-[calc(100vw-2rem)] p-2 rounded-xl glassmorphism text-white">
          <Link href="/#home" className="p-2">
            <UtensilsCrossed className="h-6 w-6 text-secondary" />
          </Link>
          <div className="flex items-center gap-2">
             <Button variant="ghost" size="icon" className="relative glassmorphism hover:scale-105" onClick={() => setIsCartOpen(true)}>
              <ShoppingCart />
              {cartCount > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 h-6 w-6 flex items-center justify-center rounded-full p-0">{cartCount}</Badge>
              )}
            </Button>
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="glassmorphism">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/80 backdrop-blur-lg border-l-0">
                <nav className="flex flex-col items-center justify-center h-full gap-8 text-2xl font-headline">
                  {navLinks.map(link => (
                    <a key={link.name} href={link.href} onClick={() => setIsMobileMenuOpen(false)}>{link.name}</a>
                  ))}
                  <div className="mt-8">
                     {user ? (
                        <Link href="/dashboard" passHref legacyBehavior>
                          <Button asChild size="lg" onClick={() => setIsMobileMenuOpen(false)}>
                            <a>My Account</a>
                          </Button>
                        </Link>
                      ) : (
                          <Button size="lg" onClick={() => { setIsMobileMenuOpen(false); setIsAuthOpen(true);}}>
                            Sign In
                          </Button>
                      )}
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onOpenChange={setIsCartOpen} />
      <AuthModal isOpen={isAuthOpen} onOpenChange={setIsAuthOpen} />
    </>
  );
}
