'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { PlusCircle } from 'lucide-react';
import type { MenuItem } from '@/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { cn } from '@/lib/utils';

type MenuItemCardProps = {
  item: MenuItem;
  index: number;
  onAddToCart: () => void;
};

export function MenuItemCard({ item, index, onAddToCart }: MenuItemCardProps) {
  const image = PlaceHolderImages.find(p => p.id === item.imageId);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.unobserve(entry.target);
        }
      },
      {
        rootMargin: '0px',
        threshold: 0.1
      }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, []);

  const animationDelay = `${index * 100}ms`;

  return (
    <Card
      ref={cardRef}
      className={cn(
        'group flex flex-col overflow-hidden glassmorphism transition-all duration-500 opacity-0',
        isInView ? 'animate-reveal-in' : ''
      )}
      style={{ animationDelay }}
    >
      <CardHeader className="p-0">
        <div className="w-full h-48 relative overflow-hidden">
          {image && (
            <Image
              src={image.imageUrl}
              alt={item.name}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-110"
              data-ai-hint={image.imageHint}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-4 left-4">
            {item.dietary && item.dietary.map(tag => (
              <Badge key={tag} variant="secondary" className="mr-1">{tag}</Badge>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="font-headline text-xl mb-2">{item.name}</CardTitle>
        <p className="text-sm text-muted-foreground">{item.description}</p>
      </CardContent>
      <CardFooter className="p-4 flex justify-between items-center">
        <p className="text-xl font-bold font-headline text-secondary">{new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.price)}</p>
        <Button onClick={onAddToCart} className="opacity-0 group-hover:opacity-100 transition-opacity translate-y-2 group-hover:translate-y-0 duration-300 bg-secondary text-secondary-foreground hover:bg-secondary/90">
          <PlusCircle className="mr-2 h-5 w-5" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
