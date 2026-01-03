'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { enhanceDishPresentation, DishPresentationOutput } from '@/ai/flows/dish-presentation-enhancement';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  dishName: z.string().min(2, { message: 'Dish name must be at least 2 characters.' }),
  dishDescription: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  currentPresentation: z.string().min(10, { message: 'Presentation details must be at least 10 characters.' }),
});

export function EnhancerForm() {
  const [result, setResult] = useState<DishPresentationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      dishName: '',
      dishDescription: '',
      currentPresentation: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await enhanceDishPresentation(values);
      setResult(output);
    } catch (error) {
      console.error('AI call failed:', error);
      toast({
        title: 'Error',
        description: 'Failed to get suggestions from AI. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
      <Card className="glassmorphism">
        <CardHeader>
          <CardTitle>Describe Your Dish</CardTitle>
          <CardDescription>Provide details about your dish for the AI to work its magic.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="dishName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dish Name</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Sunrise Avocado Toast" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="dishDescription"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Dish Description</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Toasted sourdough with smashed avocado, feta, and a poached egg." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currentPresentation"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Current Presentation</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., Served on a round white plate with a side of greens." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Enhance Presentation
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <Card className="glassmorphism flex flex-col">
        <CardHeader>
          <CardTitle>AI-Powered Suggestion</CardTitle>
          <CardDescription>Here's how you can elevate your dish.</CardDescription>
        </CardHeader>
        <CardContent className="flex-grow flex items-center justify-center">
          {isLoading && <Loader2 className="h-12 w-12 animate-spin text-muted-foreground" />}
          {!isLoading && !result && <p className="text-muted-foreground text-center">Your enhanced presentation suggestion will appear here.</p>}
          {result && (
            <div className="space-y-4">
                <p className="text-foreground">{result.enhancedPresentation}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
