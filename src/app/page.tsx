'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Button
} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@/components/ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { MapPin, Phone, Clock, Star, ArrowDown } from 'lucide-react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { menuItems, reviews, galleryImages } from '@/lib/data';
import { MenuItemCard } from '@/components/menu-item-card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';
import { useCart } from '@/hooks/use-cart';

const HeroSection = () => {
  const heroImage = PlaceHolderImages.find(p => p.id === 'brunch-spread');
  const [showScroll, setShowScroll] = useState(true);
  const [particles, setParticles] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setShowScroll(false);
      } else {
        setShowScroll(true);
      }
    };
    window.addEventListener('scroll', handleScroll);

    // Generate particles on client side to avoid hydration errors
    const generatedParticles = Array.from({ length: 50 }).map((_, i) => (
      <div
        key={i}
        className="absolute bg-white/10 rounded-full animate-pulse"
        style={{
          width: `${Math.random() * 3 + 1}px`,
          height: `${Math.random() * 3 + 1}px`,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
          animationDelay: `${Math.random() * -20}s`,
        }}
      />
    ));
    setParticles(generatedParticles);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  return (
    <section id="home" className="relative h-screen min-h-[600px] w-full flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          priority
          className="object-cover"
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />

      {/* Particle Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {particles}
      </div>
      <style jsx>{`
        @keyframes float {
          0% { transform: translate(0, 0); }
          50% { transform: translate(${Math.random() * 40 - 20}px, ${Math.random() * 40 - 20}px); }
          100% { transform: translate(0, 0); }
        }
      `}</style>

      <div className="relative z-10 flex flex-col items-center p-4">
        <h1 className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter">
          Early Owl Cafe
        </h1>
        <p className="mt-4 text-lg md:text-xl text-neutral-200">
          Where Night Owls Meet Morning Fresh
        </p>
        <p className="mt-2 text-base md:text-lg text-neutral-300 font-light">
          Australian-Inspired Brunch in Salt Lake City
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <Button size="lg" asChild className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-bold text-base shadow-lg shadow-secondary/30 transition-all duration-300 hover:scale-105">
            <a href="#menu">Order Now</a>
          </Button>
          <Button size="lg" variant="outline" asChild className="glassmorphism text-white border-white/50 hover:bg-white/20 font-bold text-base transition-all duration-300 hover:scale-105">
            <a href="#menu">View Menu</a>
          </Button>
        </div>

        <div className="mt-8 glassmorphism p-3 px-6 rounded-lg text-sm">
          Open Daily 8:00 AM – 3:00 PM
        </div>
      </div>
       {showScroll && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 transition-opacity duration-500">
          <span className="text-xs">SCROLL</span>
          <ArrowDown className="animate-bounce h-5 w-5" />
        </div>
      )}
    </section>
  );
};

const AboutSection = () => {
  const interiorImage = PlaceHolderImages.find(p => p.id === 'restaurant-interior');

  return (
    <section id="about" className="py-20 bg-background/80 backdrop-blur-sm text-foreground">
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="w-full h-80 md:h-full relative rounded-lg overflow-hidden shadow-2xl">
          {interiorImage && (
            <Image
              src={interiorImage.imageUrl}
              alt={interiorImage.description}
              fill
              className="object-cover"
              data-ai-hint={interiorImage.imageHint}
            />
          )}
        </div>
        <div className="flex flex-col gap-4 text-center md:text-left items-center md:items-start">
          <h2 className="font-headline text-4xl font-bold">Our Story</h2>
          <p className="text-muted-foreground max-w-prose">
            Opened in May 2024 by Maneerut & Apinan, Early Owl Cafe brings the vibrant, fresh flavors of Australian breakfast culture to the heart of Salt Lake City. Our mission is to provide a welcoming space where early birds and night owls alike can gather for a delicious, beautifully crafted meal.
          </p>
          <div className="flex gap-8 mt-4">
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-secondary">500+</p>
              <p className="text-sm text-muted-foreground">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-secondary">50+</p>
              <p className="text-sm text-muted-foreground">Menu Items</p>
            </div>
            <div className="text-center">
              <p className="font-headline text-3xl font-bold text-secondary">4.5★</p>
              <p className="text-sm text-muted-foreground">Yelp Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const MenuSection = () => {
  const categories = ['All', ...new Set(menuItems.map(item => item.category))];
  const { addToCart } = useCart();

  return (
    <section id="menu" className="py-20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold">Our Menu</h2>
          <p className="text-muted-foreground mt-2">Crafted with love, inspired by Australia.</p>
        </div>
        <Tabs defaultValue="All" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="glassmorphism p-2 h-auto">
              {categories.map(category => (
                <TabsTrigger key={category} value={category} className="capitalize data-[state=active]:bg-secondary data-[state=active]:text-secondary-foreground data-[state=active]:shadow-lg">
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {categories.map(category => (
            <TabsContent key={category} value={category}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {(category === 'All' ? menuItems : menuItems.filter(item => item.category === category)).map((item, index) => (
                  <MenuItemCard 
                    key={item.id} 
                    item={item} 
                    index={index} 
                    onAddToCart={() => addToCart(item)}
                  />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-4xl font-bold">A Feast for the Eyes</h2>
        <p className="text-muted-foreground mt-2 mb-8">Follow us on Instagram <a href="https://www.instagram.com/early_owl_cafe/?hl=en" target="_blank" rel="noopener noreferrer" className="text-secondary hover:underline">@early_owl_cafe</a></p>
        <ScrollArea className="w-full whitespace-nowrap rounded-lg">
          <div className="flex w-max space-x-4 p-4">
            {galleryImages.map((imageInfo, index) => {
              const image = PlaceHolderImages.find(p => p.id === imageInfo.id);
              if (!image) return null;
              return (
                <figure key={index} className="shrink-0">
                  <div className="overflow-hidden rounded-md w-80 h-96 relative group">
                    <Image
                      src={image.imageUrl}
                      alt={image.description}
                      className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110"
                      width={320}
                      height={384}
                      data-ai-hint={image.imageHint}
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                  </div>
                </figure>
              )
            })}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
    </section>
  )
}

const ReviewsSection = () => {
  return (
    <section id="reviews" className="py-20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-4xl font-bold">What Our Guests Say</h2>
        <p className="text-muted-foreground mt-2 mb-12">We're blushing!</p>
        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1 h-full">
                  <Card className="h-full flex flex-col justify-between glassmorphism">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage src={`https://i.pravatar.cc/40?u=${review.name}`} />
                          <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                          <CardTitle className="text-base text-left">{review.name}</CardTitle>
                          <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : ''}`} />)}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-left">"{review.text}"</p>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  );
};

const LocationSection = () => {
  const mapImage = "https://images.unsplash.com/photo-1575979377469-9520a134a9a0?q=80&w=1200&h=800&auto=format&fit=crop";

  return (
    <section id="contact" className="py-20 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-headline text-4xl font-bold">Find Us</h2>
          <p className="text-muted-foreground mt-2">Come say G'day!</p>
        </div>
        <Card className="overflow-hidden glassmorphism">
          <div className="grid md:grid-cols-2">
            <div className="p-8 flex flex-col justify-center gap-6">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-secondary mt-1 shrink-0" />
                <div>
                  <h3 className="font-bold">Address</h3>
                  <a href="https://maps.app.goo.gl/gQzW1E1dZqV2nZJDA" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-secondary">
                    155 E 900 S, Salt Lake City, UT 84111
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-secondary mt-1 shrink-0" />
                <div>
                  <h3 className="font-bold">Phone</h3>
                  <a href="tel:385-295-4371" className="text-muted-foreground hover:text-secondary">(385) 295-4371</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="h-6 w-6 text-secondary mt-1 shrink-0" />
                <div>
                  <h3 className="font-bold">Hours</h3>
                  <p className="text-muted-foreground">Daily 8:00 AM – 3:00 PM</p>
                </div>
              </div>
              <Button asChild className="mt-4 w-full md:w-auto bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                <a href="https://maps.app.goo.gl/gQzW1E1dZqV2nZJDA" target="_blank" rel="noopener noreferrer">
                  Get Directions
                </a>
              </Button>
            </div>
            <div className="w-full h-80 md:h-full relative">
                <Image
                    src={mapImage}
                    alt="Map showing Early Owl Cafe location"
                    fill
                    className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent md:bg-gradient-to-r"></div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default function Home() {
  const [isNavHovered, setIsNavHovered] = useState(false);

  return (
    <div className="bg-background min-h-screen">
      <Header onHoverChange={setIsNavHovered} />
      <main className={`transition-all duration-300 ${isNavHovered ? 'blur-md scale-[0.98]' : 'blur-none scale-100'}`}>
        <HeroSection />
        <AboutSection />
        <MenuSection />
        <GallerySection />
        <ReviewsSection />
        <LocationSection />
      </main>
      <Footer />
    </div>
  );
}
