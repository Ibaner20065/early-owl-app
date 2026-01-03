'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useCart } from '@/hooks/use-cart';
import { useAuth } from '@/hooks/use-auth';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { Truck, Package, CreditCard, ShoppingCart, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

const formatCurrency = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);

export default function CheckoutPage() {
  const [isNavHovered, setIsNavHovered] = useState(false);
  const { cartItems, subtotal, tax, total, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();
  
  const [step, setStep] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState('pickup');
  const [isProcessing, setIsProcessing] = useState(false);
  
  if (cartItems.length === 0 && step !== 3) {
      return (
          <div className="bg-background min-h-screen flex flex-col">
            <Header onHoverChange={setIsNavHovered} />
            <main className={`flex-grow flex items-center justify-center text-center transition-all duration-300 ${isNavHovered ? 'blur-md' : ''}`}>
                <div className="flex flex-col items-center gap-4">
                    <ShoppingCart className="h-24 w-24 text-muted-foreground" />
                    <h1 className="text-3xl font-headline">Your Cart is Empty</h1>
                    <p className="text-muted-foreground">Add some items to your cart before you can checkout.</p>
                    <Button onClick={() => router.push('/#menu')}>Back to Menu</Button>
                </div>
            </main>
            <Footer/>
          </div>
      )
  }

  const handlePlaceOrder = async () => {
      setIsProcessing(true);
      // Simulate payment processing
      await new Promise(res => setTimeout(res, 2000));
      setIsProcessing(false);
      clearCart();
      setStep(3);
  }

  return (
    <div className="bg-background min-h-screen flex flex-col">
      <Header onHoverChange={setIsNavHovered} />
      <main className={`flex-grow pt-32 pb-16 transition-all duration-300 ${isNavHovered ? 'blur-md' : ''}`}>
        <div className="container mx-auto">
          {step !== 3 && <h1 className="text-4xl font-headline text-center mb-12">Checkout</h1>}
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
                {step === 1 && (
                    <Card className="glassmorphism">
                        <CardHeader><CardTitle className="font-headline text-2xl">1. Delivery or Pickup</CardTitle></CardHeader>
                        <CardContent>
                            <RadioGroup defaultValue="pickup" className="space-y-4" onValueChange={setDeliveryMethod}>
                                <Label htmlFor="pickup" className="flex items-start gap-4 p-4 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary cursor-pointer">
                                    <RadioGroupItem value="pickup" id="pickup" className="mt-1"/>
                                    <div className="grid gap-1.5 leading-none">
                                        <span className="font-semibold flex items-center gap-2"><Package className="h-5 w-5"/> Pickup</span>
                                        <span className="text-sm text-muted-foreground">Pick up from our location at 155 E 900 S, Salt Lake City.</span>
                                    </div>
                                </Label>
                                <Label htmlFor="delivery" className="flex items-start gap-4 p-4 border rounded-lg has-[:checked]:bg-primary/10 has-[:checked]:border-primary cursor-pointer">
                                    <RadioGroupItem value="delivery" id="delivery" className="mt-1"/>
                                    <div className="grid gap-1.5 leading-none">
                                        <span className="font-semibold flex items-center gap-2"><Truck className="h-5 w-5"/> Delivery</span>
                                        <span className="text-sm text-muted-foreground">Get your order delivered to your door.</span>
                                    </div>
                                </Label>
                            </RadioGroup>
                            {deliveryMethod === 'delivery' && (
                                <div className="mt-6 space-y-4">
                                    <h3 className="font-semibold">Delivery Address</h3>
                                    <Input placeholder="Street Address" />
                                    <div className="grid sm:grid-cols-3 gap-4">
                                        <Input placeholder="City" />
                                        <Input placeholder="State" />
                                        <Input placeholder="ZIP Code" />
                                    </div>
                                </div>
                            )}
                            <Button className="mt-6 w-full" onClick={() => setStep(2)}>Next: Payment</Button>
                        </CardContent>
                    </Card>
                )}
                {step === 2 && (
                     <Card className="glassmorphism">
                        <CardHeader><CardTitle className="font-headline text-2xl">2. Payment</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                             {!user && (
                                <Alert>
                                    <AlertTitle>You are not signed in</AlertTitle>
                                    <AlertDescription>Sign in or create an account to save your order history and addresses.</AlertDescription>
                                </Alert>
                            )}
                            <div>
                                <h3 className="font-semibold mb-2">Payment Details</h3>
                                <div className="p-4 border rounded-lg space-y-4">
                                    <Input placeholder="Card Number" />
                                    <div className="grid grid-cols-2 gap-4">
                                        <Input placeholder="MM / YY" />
                                        <Input placeholder="CVC" />
                                    </div>
                                    <Input placeholder="Name on Card" />
                                </div>
                            </div>
                            <div className="flex justify-between items-center">
                                <Button variant="outline" onClick={() => setStep(1)}>Back</Button>
                                <Button className="w-1/2" onClick={handlePlaceOrder} disabled={isProcessing}>
                                    {isProcessing && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                                    {isProcessing ? "Processing..." : `Place Order - ${formatCurrency(total)}`}
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                )}
                {step === 3 && (
                    <div className="text-center flex flex-col items-center justify-center h-full gap-4">
                        <div className="bg-green-500/20 text-green-400 p-4 rounded-full">
                            <CreditCard className="h-16 w-16" />
                        </div>
                        <h1 className="text-4xl font-headline">Order Confirmed!</h1>
                        <p className="text-muted-foreground max-w-md">Thank you for your order. We're preparing it now and will notify you when it's ready. Your order number is #EO12345.</p>
                        <div className="flex gap-4">
                            <Button variant="outline" onClick={() => router.push('/dashboard')}>View My Orders</Button>
                            <Button onClick={() => router.push('/#menu')}>Order Again</Button>
                        </div>
                    </div>
                )}
            </div>
            <div className="lg:col-span-1">
              <Card className="glassmorphism sticky top-32">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ScrollArea className="h-64">
                    <div className="space-y-4 pr-4">
                        {cartItems.map(item => {
                            const image = PlaceHolderImages.find(p => p.id === item.imageId);
                            return (
                                <div key={item.id} className="flex gap-4 items-center">
                                    <div className="relative w-16 h-16 rounded-md overflow-hidden shrink-0">
                                        {image && <Image src={image.imageUrl} alt={item.name} fill className="object-cover" />}
                                    </div>
                                    <div className="flex-grow">
                                        <p className="font-semibold leading-tight">{item.name}</p>
                                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                    </div>
                                    <p className="font-medium">{formatCurrency(item.price * item.quantity)}</p>
                                </div>
                            )
                        })}
                    </div>
                  </ScrollArea>
                  <Separator />
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Tax</span><span>{formatCurrency(tax)}</span></div>
                    <div className="flex justify-between"><span className="text-muted-foreground">Delivery Fee</span><span>{deliveryMethod === 'delivery' ? formatCurrency(3.99) : 'Free'}</span></div>
                  </div>
                  <Separator />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>{formatCurrency(total + (deliveryMethod === 'delivery' ? 3.99 : 0))}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
