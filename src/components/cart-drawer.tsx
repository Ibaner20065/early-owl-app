'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCart } from '@/hooks/use-cart';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Trash2, Minus, Plus, ShoppingCart } from 'lucide-react';
import { Separator } from './ui/separator';

type CartDrawerProps = {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
};

export function CartDrawer({ isOpen, onOpenChange }: CartDrawerProps) {
  const { cartItems, updateQuantity, removeFromCart, subtotal, tax, total, cartCount } = useCart();

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-md bg-background/80 backdrop-blur-lg border-l-0 flex flex-col">
        <SheetHeader>
          <SheetTitle className="font-headline text-2xl">Your Cart ({cartCount})</SheetTitle>
        </SheetHeader>
        {cartItems.length > 0 ? (
          <>
            <ScrollArea className="flex-grow my-4 -mx-6 px-6">
              <div className="flex flex-col gap-4">
                {cartItems.map(item => {
                  const image = PlaceHolderImages.find(p => p.id === item.imageId);
                  return (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-24 h-24 relative rounded-md overflow-hidden shrink-0">
                        {image && <Image src={image.imageUrl} alt={item.name} fill className="object-cover" data-ai-hint={image.imageHint}/>}
                      </div>
                      <div className="flex flex-col flex-grow">
                        <h4 className="font-semibold">{item.name}</h4>
                        <p className="text-muted-foreground text-sm">{formatCurrency(item.price)}</p>
                        <div className="flex items-center gap-2 mt-auto">
                          <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus className="h-4 w-4" /></Button>
                          <span className="w-8 text-center">{item.quantity}</span>
                          <Button variant="outline" size="icon" className="h-7 w-7" onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus className="h-4 w-4" /></Button>
                        </div>
                      </div>
                      <div className="flex flex-col justify-between items-end">
                        <p className="font-semibold">{formatCurrency(item.price * item.quantity)}</p>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => removeFromCart(item.id)}><Trash2 className="h-4 w-4" /></Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>
            <SheetFooter className="flex flex-col gap-4 mt-auto">
                <Separator />
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Tax (8.35%)</span>
                    <span>{formatCurrency(tax)}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(total)}</span>
                </div>
                <SheetClose asChild>
                  <Button asChild size="lg" className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    <Link href="/checkout">Proceed to Checkout</Link>
                  </Button>
                </SheetClose>
            </SheetFooter>
          </>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center gap-4 text-center">
            <ShoppingCart className="h-16 w-16 text-muted-foreground" />
            <h3 className="font-headline text-xl">Your cart is empty</h3>
            <p className="text-muted-foreground">Looks like you haven't added anything yet.</p>
            <SheetClose asChild>
                <Button asChild className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
                    <a href="/#menu">Start Ordering</a>
                </Button>
            </SheetClose>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
